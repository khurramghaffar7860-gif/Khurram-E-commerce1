import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { createServer as createViteServer } from 'vite';
import {
  hashPassword,
  readStore,
  verifyEnvPasscode,
  verifyPassword,
  writeStore,
} from './server/store.ts';
import {
  checkSupabaseTables,
  deleteInquiryInSupabase,
  deleteProjectInSupabase,
  deleteRegistrationInSupabase,
  deleteTestimonialInSupabase,
  deleteTrainingInSupabase,
  fetchInquiriesFromSupabase,
  fetchRegistrationsFromSupabase,
  insertInquiryToSupabase,
  insertNewsletterToSupabase,
  insertRegistrationToSupabase,
  syncProjectToSupabase,
  syncSettingsToSupabase,
  syncTestimonialToSupabase,
  syncTrainingToSupabase,
  updateInquiryInSupabase,
  updateRegistrationInSupabase,
} from './server/supabase.ts';
import type { InquiryStatus, RegistrationStatus } from './src/types/site.ts';

const PORT = Number(process.env.PORT) || 3000;
const SIGNING_KEY = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const UPLOADS_DIR = path.resolve(process.cwd(), 'public', 'uploads');

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const VALID_REG_STATUSES: RegistrationStatus[] = ['New', 'Contacted', 'Confirmed', 'Enrolled', 'Rejected'];
const VALID_INQ_STATUSES: InquiryStatus[] = ['New', 'In Review', 'Proposal Sent', 'Closed'];

// Simple sliding-window in-memory rate limiter per IP + route key
const rateBuckets = new Map<string, number[]>();
function isRateLimited(ip: string, bucket: string, maxRequests: number, windowMs: number): boolean {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const list = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs);
  if (list.length >= maxRequests) {
    rateBuckets.set(key, list);
    return true;
  }
  list.push(now);
  rateBuckets.set(key, list);
  return false;
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function cleanStr(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 18;
}

function sanitizeSafeUrl(raw: unknown, fallback = ''): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/')) {
    return trimmed.slice(0, 500);
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString().slice(0, 500);
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function createSignedToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      iat: Date.now(),
      exp: Date.now() + 12 * 60 * 60 * 1000,
      jti: crypto.randomUUID(),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SIGNING_KEY).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySignedToken(token: string): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SIGNING_KEY).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function extractBearerToken(req: Request): string {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return '';
  return auth.slice(7).trim();
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!verifySignedToken(token)) {
    res.status(401).json({ error: 'Authentication required. Please log in as administrator.' });
    return;
  }
  next();
}

function generateReferenceCode(prefix: string): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomInt(100000, 999999);
  return `${prefix}-${year}-${suffix}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '4mb' }));

  // Serve optimized images, static assets, and uploaded assets with aggressive browser caching
  app.use(
    '/assets/optimized',
    express.static(path.resolve(process.cwd(), 'public', 'assets', 'optimized'), {
      maxAge: '365d',
      immutable: true,
    })
  );
  app.use(
    '/assets/aistudio',
    express.static(path.resolve(process.cwd(), 'public', 'assets', 'aistudio'), {
      maxAge: '7d',
    })
  );
  app.use(
    '/src/assets/images',
    express.static(path.resolve(process.cwd(), 'src', 'assets', 'images'), {
      maxAge: '7d',
    })
  );
  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

  // Public content endpoint (strictly non-PII, cached + gzip-compressed)
  app.get('/api/public/content', (req, res) => {
    const store = readStore();
    const payload = JSON.stringify({
      projects: store.projects,
      testimonials: store.testimonials,
      trainingPrograms: store.trainingPrograms,
      serviceOverrides: store.serviceOverrides,
      settings: store.settings,
    });
    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Vary', 'Accept-Encoding');

    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    if (acceptEncoding.includes('gzip')) {
      res.setHeader('Content-Encoding', 'gzip');
      res.send(zlib.gzipSync(payload));
      return;
    }
    res.send(payload);
  });

  // Public Student Training Registration
  app.post('/api/registrations', async (req, res) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip, 'reg', 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many registration attempts. Please wait a few minutes before retrying.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    // Honeypot anti-spam trap
    if (cleanStr(body.websiteTrap, 100).length > 0) {
      res.status(400).json({ error: 'Invalid submission detected.' });
      return;
    }

    const fullName = cleanStr(body.fullName, 120);
    const fatherName = cleanStr(body.fatherName, 120);
    const phoneNumber = cleanStr(body.phoneNumber, 30);
    const whatsappNumber = cleanStr(body.whatsappNumber, 30);
    const email = cleanStr(body.email, 160).toLowerCase();
    const residentialAddress = cleanStr(body.residentialAddress, 300);
    const city = cleanStr(body.city, 80);
    const country = cleanStr(body.country, 80);
    const gender = cleanStr(body.gender, 40);
    const highestEducation = cleanStr(body.highestEducation, 60);
    const institutionName = cleanStr(body.institutionName, 160);
    const educationField = cleanStr(body.educationField, 120);
    const currentOccupation = cleanStr(body.currentOccupation, 60);
    const interestedCourses = Array.isArray(body.interestedCourses)
      ? body.interestedCourses.map((c) => cleanStr(c, 80)).filter(Boolean).slice(0, 17)
      : [];
    const preferredMode = cleanStr(body.preferredMode, 60);
    const preferredSchedule = cleanStr(body.preferredSchedule, 60);
    const previousExperience = cleanStr(body.previousExperience, 60);
    const hasExistingBusiness = cleanStr(body.hasExistingBusiness, 60);
    const mainObjective = cleanStr(body.mainObjective, 100);
    const whyLearnEcommerce = cleanStr(body.whyLearnEcommerce, 2000);
    const additionalMessage = cleanStr(body.additionalMessage, 1000);
    const consentConfirmed = body.consentConfirmed === true;

    if (
      !fullName ||
      !fatherName ||
      !phoneNumber ||
      !whatsappNumber ||
      !email ||
      !residentialAddress ||
      !city ||
      !country ||
      !highestEducation ||
      !currentOccupation ||
      interestedCourses.length === 0 ||
      !preferredMode ||
      !preferredSchedule ||
      !previousExperience ||
      !hasExistingBusiness ||
      !mainObjective ||
      !whyLearnEcommerce ||
      !consentConfirmed
    ) {
      res.status(400).json({ error: 'Please complete all required fields and confirm the agreement checkbox.' });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (!isValidPhone(phoneNumber) || !isValidPhone(whatsappNumber)) {
      res.status(400).json({ error: 'Please enter valid phone and WhatsApp numbers (7–18 digits).' });
      return;
    }

    const store = readStore();
    const fifteenMinAgo = Date.now() - 15 * 60 * 1000;
    const duplicate = store.registrations.find(
      (r) =>
        r.email === email &&
        r.interestedCourses[0] === interestedCourses[0] &&
        new Date(r.createdAt).getTime() > fifteenMinAgo
    );
    if (duplicate) {
      res.status(409).json({
        error: `A registration for ${interestedCourses[0]} with this email was already received (Ref: ${duplicate.registrationNumber}).`,
      });
      return;
    }

    const now = new Date().toISOString();
    const registrationNumber = generateReferenceCode('KM');
    const newRegistration = {
      id: crypto.randomUUID(),
      registrationNumber,
      fullName,
      fatherName,
      phoneNumber,
      whatsappNumber,
      email,
      residentialAddress,
      city,
      country,
      gender: gender || undefined,
      highestEducation,
      institutionName,
      educationField,
      currentOccupation,
      interestedCourses,
      preferredMode,
      preferredSchedule,
      previousExperience,
      hasExistingBusiness,
      mainObjective,
      whyLearnEcommerce,
      additionalMessage: additionalMessage || undefined,
      consentConfirmed: true,
      status: 'New' as RegistrationStatus,
      createdAt: now,
      updatedAt: now,
    };

    store.registrations.unshift(newRegistration);
    writeStore(store);

    const supaResult = await insertRegistrationToSupabase(newRegistration);
    if (!supaResult.saved && supaResult.error) {
      console.warn('Supabase registration insert notice:', supaResult.error);
    }

    res.status(201).json({
      registrationNumber,
      createdAt: now,
      storedInSupabase: supaResult.saved,
      message: 'Your registration has been received successfully.',
    });
  });

  // Public Contact Inquiry
  app.post('/api/inquiries', async (req, res) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip, 'inq', 12, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many inquiries sent recently. Please try again shortly.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (cleanStr(body.websiteTrap, 100).length > 0) {
      res.status(400).json({ error: 'Invalid submission detected.' });
      return;
    }

    const fullName = cleanStr(body.fullName, 120);
    const email = cleanStr(body.email, 160).toLowerCase();
    const whatsappNumber = cleanStr(body.whatsappNumber, 30);
    const country = cleanStr(body.country, 80);
    const companyName = cleanStr(body.companyName, 140);
    const requiredService = cleanStr(body.requiredService, 100);
    const estimatedBudget = cleanStr(body.estimatedBudget, 80);
    const projectDetails = cleanStr(body.projectDetails, 3000);

    if (!fullName || !email || !whatsappNumber || !country || !requiredService || !projectDetails) {
      res.status(400).json({ error: 'Please complete all required inquiry fields.' });
      return;
    }

    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (!isValidPhone(whatsappNumber)) {
      res.status(400).json({ error: 'Please enter a valid WhatsApp number.' });
      return;
    }

    const store = readStore();
    const tenMinAgo = Date.now() - 10 * 60 * 1000;
    const duplicate = store.inquiries.find(
      (i) =>
        i.email === email &&
        i.requiredService === requiredService &&
        new Date(i.createdAt).getTime() > tenMinAgo
    );
    if (duplicate) {
      res.status(409).json({
        error: `An inquiry for ${requiredService} from this email was already submitted (Ref: ${duplicate.inquiryNumber}).`,
      });
      return;
    }

    const now = new Date().toISOString();
    const inquiryNumber = generateReferenceCode('INQ');
    const newInquiry = {
      id: crypto.randomUUID(),
      inquiryNumber,
      fullName,
      email,
      whatsappNumber,
      country,
      companyName: companyName || undefined,
      requiredService,
      estimatedBudget: estimatedBudget || undefined,
      projectDetails,
      status: 'New' as InquiryStatus,
      createdAt: now,
      updatedAt: now,
    };

    store.inquiries.unshift(newInquiry);
    writeStore(store);

    const supaResult = await insertInquiryToSupabase(newInquiry);
    if (!supaResult.saved && supaResult.error) {
      console.warn('Supabase inquiry insert notice:', supaResult.error);
    }

    res.status(201).json({
      inquiryNumber,
      createdAt: now,
      storedInSupabase: supaResult.saved,
      message: 'Your inquiry has been received. Our consultancy team will contact you shortly.',
    });
  });

  // Public Newsletter Subscription
  app.post('/api/newsletter', async (req, res) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip, 'news', 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many requests. Please wait a moment.' });
      return;
    }
    const email = cleanStr((req.body as Record<string, unknown>).email, 160).toLowerCase();
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    const store = readStore();
    const subId = crypto.randomUUID();
    const now = new Date().toISOString();
    if (!store.newsletterSubscribers.some((s) => s.email === email)) {
      store.newsletterSubscribers.unshift({
        id: subId,
        email,
        createdAt: now,
      });
      writeStore(store);
    }
    const supaResult = await insertNewsletterToSupabase(subId, email, now);
    if (!supaResult.saved && supaResult.error) {
      console.warn('Supabase newsletter insert notice:', supaResult.error);
    }
    res.status(201).json({
      storedInSupabase: supaResult.saved,
      message: 'Subscribed to E-Commerce insights and training updates.',
    });
  });

  // Admin Auth Status
  app.get('/api/admin/auth-status', (req, res) => {
    const store = readStore();
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const hasConfiguredPasscode = Boolean(envPasscode);
    const hasClaimedHash = Boolean(store.adminCredential);
    const token = extractBearerToken(req);
    const authenticated = verifySignedToken(token);

    let mode: 'env_configured' | 'claimed' | 'needs_claim' = 'needs_claim';
    if (hasConfiguredPasscode) {
      mode = 'env_configured';
    } else if (hasClaimedHash) {
      mode = 'claimed';
    }

    res.json({ mode, authenticated });
  });

  // First-Run Admin Bootstrap (only when ADMIN_PASSCODE is unset and no hash exists)
  app.post('/api/admin/bootstrap', (req, res) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip, 'admin_boot', 5, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many setup attempts. Please wait and try again.' });
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode) {
      res.status(409).json({ error: 'Admin passcode is configured via environment variables.' });
      return;
    }

    const store = readStore();
    if (store.adminCredential) {
      res.status(409).json({ error: 'Admin password has already been claimed. Please sign in.' });
      return;
    }

    const password = typeof (req.body as Record<string, unknown>).password === 'string'
      ? ((req.body as Record<string, unknown>).password as string)
      : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Admin password must be between 8 and 128 characters.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    store.adminCredential = {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };
    writeStore(store);

    const token = createSignedToken();
    res.status(201).json({ token });
  });

  // Admin Login
  app.post('/api/admin/login', (req, res) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip, 'admin_login', 8, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many login attempts. Please wait 15 minutes.' });
      return;
    }

    const password = typeof (req.body as Record<string, unknown>).password === 'string'
      ? ((req.body as Record<string, unknown>).password as string)
      : '';
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const store = readStore();

    let valid = false;
    if (envPasscode) {
      valid = verifyEnvPasscode(password, envPasscode);
    } else if (store.adminCredential) {
      valid = verifyPassword(password, store.adminCredential);
    } else {
      res.status(409).json({ error: 'Admin password not yet initialized. Please complete first-run setup.' });
      return;
    }

    if (!valid) {
      res.status(401).json({ error: 'Invalid administrator credentials.' });
      return;
    }

    const token = createSignedToken();
    res.json({ token });
  });

  app.post('/api/admin/logout', (_req, res) => {
    res.json({ ok: true });
  });

  // Protected Admin Overview & Data Endpoints
  app.get('/api/admin/dashboard', requireAdmin, async (_req, res) => {
    const store = readStore();
    const supabaseStatus = await checkSupabaseTables();

    const supaRegistrations = supabaseStatus.hasSecretKey
      ? await fetchRegistrationsFromSupabase()
      : null;
    const supaInquiries = supabaseStatus.hasSecretKey
      ? await fetchInquiriesFromSupabase()
      : null;

    const registrations = supaRegistrations ?? store.registrations;
    const inquiries = supaInquiries ?? store.inquiries;

    const courseCounts: Record<string, number> = {};
    for (const reg of registrations) {
      for (const c of reg.interestedCourses) {
        courseCounts[c] = (courseCounts[c] || 0) + 1;
      }
    }

    let schemaSql = '';
    try {
      const sqlPath = path.resolve(process.cwd(), 'supabase', 'schema.sql');
      if (fs.existsSync(sqlPath)) {
        schemaSql = fs.readFileSync(sqlPath, 'utf-8');
      }
    } catch {
      schemaSql = '';
    }

    res.json({
      stats: {
        totalInquiries: inquiries.length,
        totalRegistrations: registrations.length,
        newRegistrations: registrations.filter((r) => r.status === 'New').length,
        confirmedStudents: registrations.filter((r) => r.status === 'Confirmed').length,
        enrolledStudents: registrations.filter((r) => r.status === 'Enrolled').length,
        totalProjects: store.projects.length,
        courseCounts,
      },
      registrations,
      inquiries,
      projects: store.projects,
      testimonials: store.testimonials,
      trainingPrograms: store.trainingPrograms,
      serviceOverrides: store.serviceOverrides,
      newsletterSubscribers: store.newsletterSubscribers,
      settings: store.settings,
      supabaseStatus,
      schemaSql,
    });
  });

  app.patch('/api/admin/registrations/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const body = req.body as Record<string, unknown>;
    const status = cleanStr(body.status, 40) as RegistrationStatus;
    const adminNotes = typeof body.adminNotes === 'string' ? body.adminNotes.slice(0, 1000) : undefined;

    if (!VALID_REG_STATUSES.includes(status)) {
      res.status(400).json({ error: 'Invalid registration status.' });
      return;
    }

    const store = readStore();
    const idx = store.registrations.findIndex((r) => r.id === id);
    if (idx !== -1) {
      store.registrations[idx] = {
        ...store.registrations[idx],
        status,
        adminNotes: adminNotes !== undefined ? adminNotes : store.registrations[idx].adminNotes,
        updatedAt: new Date().toISOString(),
      };
      writeStore(store);
    }
    await updateRegistrationInSupabase(id, status, adminNotes);
    res.json({ ok: true, registration: idx !== -1 ? store.registrations[idx] : { id, status } });
  });

  app.delete('/api/admin/registrations/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const store = readStore();
    store.registrations = store.registrations.filter((r) => r.id !== id);
    writeStore(store);
    await deleteRegistrationInSupabase(id);
    res.json({ ok: true });
  });

  app.patch('/api/admin/inquiries/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const body = req.body as Record<string, unknown>;
    const status = cleanStr(body.status, 40) as InquiryStatus;
    const adminNotes = typeof body.adminNotes === 'string' ? body.adminNotes.slice(0, 1000) : undefined;

    if (!VALID_INQ_STATUSES.includes(status)) {
      res.status(400).json({ error: 'Invalid inquiry status.' });
      return;
    }

    const store = readStore();
    const idx = store.inquiries.findIndex((i) => i.id === id);
    if (idx !== -1) {
      store.inquiries[idx] = {
        ...store.inquiries[idx],
        status,
        adminNotes: adminNotes !== undefined ? adminNotes : store.inquiries[idx].adminNotes,
        updatedAt: new Date().toISOString(),
      };
      writeStore(store);
    }
    await updateInquiryInSupabase(id, status, adminNotes);
    res.json({ ok: true, inquiry: idx !== -1 ? store.inquiries[idx] : { id, status } });
  });

  app.delete('/api/admin/inquiries/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const store = readStore();
    store.inquiries = store.inquiries.filter((i) => i.id !== id);
    writeStore(store);
    await deleteInquiryInSupabase(id);
    res.json({ ok: true });
  });

  // Safe image upload for admin (PNG, JPEG, WEBP up to 2MB)
  app.post('/api/admin/upload', requireAdmin, (req, res) => {
    const body = req.body as Record<string, unknown>;
    const mimeType = cleanStr(body.mimeType, 40);
    const base64Raw = typeof body.base64Data === 'string' ? body.base64Data : '';

    const extMap: Record<string, string> = {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
    };

    const ext = extMap[mimeType];
    if (!ext) {
      res.status(400).json({ error: 'Only JPEG, PNG, and WebP images are supported.' });
      return;
    }

    const cleanedB64 = base64Raw.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
    if (!cleanedB64) {
      res.status(400).json({ error: 'Empty image payload.' });
      return;
    }

    const buffer = Buffer.from(cleanedB64, 'base64');
    if (buffer.length === 0 || buffer.length > 2 * 1024 * 1024) {
      res.status(400).json({ error: 'Image file must be under 2 MB.' });
      return;
    }

    // Magic bytes check
    const isJpg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isPng = buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
    const isWebp =
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';

    if ((mimeType === 'image/jpeg' && !isJpg) || (mimeType === 'image/png' && !isPng) || (mimeType === 'image/webp' && !isWebp)) {
      res.status(400).json({ error: 'Uploaded file contents do not match its image type.' });
      return;
    }

    const safeName = `asset-${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
    const resolvedTarget = path.resolve(UPLOADS_DIR, safeName);
    if (!resolvedTarget.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid target path.' });
      return;
    }

    fs.writeFileSync(resolvedTarget, buffer);
    res.status(201).json({ url: `/uploads/${safeName}` });
  });

  // Admin Projects CRUD
  app.post('/api/admin/projects', requireAdmin, async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const title = cleanStr(body.title, 160);
    const category = cleanStr(body.category, 80);
    const platform = cleanStr(body.platform, 80);
    const description = cleanStr(body.description, 500);
    const details = cleanStr(body.details, 2000);
    const scope = Array.isArray(body.scope)
      ? body.scope.map((s) => cleanStr(s, 80)).filter(Boolean).slice(0, 8)
      : [];
    const imageUrl = sanitizeSafeUrl(
      body.imageUrl,
      '/src/assets/images/project_amazon_brand_1796460799154.jpg'
    );
    const isSample = body.isSample !== false;

    if (!title || !category || !platform || !description) {
      res.status(400).json({ error: 'Title, category, platform, and description are required.' });
      return;
    }

    const store = readStore();
    const project = {
      id: `proj-${crypto.randomUUID().slice(0, 8)}`,
      title,
      category,
      platform,
      description,
      details: details || description,
      scope,
      imageUrl,
      isSample,
      createdAt: new Date().toISOString(),
    };
    store.projects.unshift(project);
    writeStore(store);
    await syncProjectToSupabase(project);
    res.status(201).json({ project });
  });

  app.put('/api/admin/projects/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const body = req.body as Record<string, unknown>;
    const store = readStore();
    const idx = store.projects.findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    const current = store.projects[idx];
    store.projects[idx] = {
      ...current,
      title: cleanStr(body.title, 160) || current.title,
      category: cleanStr(body.category, 80) || current.category,
      platform: cleanStr(body.platform, 80) || current.platform,
      description: cleanStr(body.description, 500) || current.description,
      details: cleanStr(body.details, 2000) || current.details,
      scope: Array.isArray(body.scope)
        ? body.scope.map((s) => cleanStr(s, 80)).filter(Boolean).slice(0, 8)
        : current.scope,
      imageUrl: body.imageUrl ? sanitizeSafeUrl(body.imageUrl, current.imageUrl) : current.imageUrl,
      isSample: typeof body.isSample === 'boolean' ? body.isSample : current.isSample,
    };
    writeStore(store);
    await syncProjectToSupabase(store.projects[idx]);
    res.json({ project: store.projects[idx] });
  });

  app.delete('/api/admin/projects/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const store = readStore();
    const before = store.projects.length;
    store.projects = store.projects.filter((p) => p.id !== id);
    if (store.projects.length === before) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    writeStore(store);
    await deleteProjectInSupabase(id);
    res.json({ ok: true });
  });

  // Admin Testimonials / Student Success Stories
  app.post('/api/admin/testimonials', requireAdmin, async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const name = cleanStr(body.name, 120);
    const role = cleanStr(body.role, 120);
    const location = cleanStr(body.location, 100);
    const type = body.type === 'client' ? 'client' : 'student';
    const programOrService = cleanStr(body.programOrService, 120);
    const quote = cleanStr(body.quote, 800);
    const outcome = cleanStr(body.outcome, 160);
    const imageUrl = sanitizeSafeUrl(body.imageUrl, '');

    if (!name || !role || !quote) {
      res.status(400).json({ error: 'Name, role, and quote are required.' });
      return;
    }

    const store = readStore();
    const item = {
      id: `test-${crypto.randomUUID().slice(0, 8)}`,
      name,
      role,
      location: location || 'International',
      type: type as 'student' | 'client',
      programOrService: programOrService || 'E-Commerce Program',
      quote,
      outcome: outcome || 'Verified Graduate Story',
      imageUrl: imageUrl || undefined,
      isPlaceholder: body.isPlaceholder === true,
      createdAt: new Date().toISOString(),
    };
    store.testimonials.unshift(item);
    writeStore(store);
    await syncTestimonialToSupabase(item);
    res.status(201).json({ testimonial: item });
  });

  app.delete('/api/admin/testimonials/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const store = readStore();
    store.testimonials = store.testimonials.filter((t) => t.id !== id);
    writeStore(store);
    await deleteTestimonialInSupabase(id);
    res.json({ ok: true });
  });

  // Admin Training Programs CRUD
  app.post('/api/admin/training-programs', requireAdmin, async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const title = cleanStr(body.title, 140);
    const category = cleanStr(body.category, 60);
    const level = cleanStr(body.level, 60);
    const mode = cleanStr(body.mode, 80);
    const duration = cleanStr(body.duration, 60);
    const description = cleanStr(body.description, 600);
    const skills = Array.isArray(body.skills)
      ? body.skills.map((s) => cleanStr(s, 80)).filter(Boolean).slice(0, 8)
      : [];

    if (!title || !description) {
      res.status(400).json({ error: 'Course title and description are required.' });
      return;
    }

    const store = readStore();
    const program = {
      id: `tr-${crypto.randomUUID().slice(0, 8)}`,
      title,
      category: category || 'E-Commerce',
      level: level || 'Beginner to Intermediate',
      mode: mode || 'Online & Physical Classes',
      duration: duration || '6 Weeks',
      description,
      skills,
    };
    store.trainingPrograms.push(program);
    writeStore(store);
    await syncTrainingToSupabase(program);
    res.status(201).json({ program });
  });

  app.delete('/api/admin/training-programs/:id', requireAdmin, async (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const store = readStore();
    store.trainingPrograms = store.trainingPrograms.filter((p) => p.id !== id);
    writeStore(store);
    await deleteTrainingInSupabase(id);
    res.json({ ok: true });
  });

  // Admin Service Description Override
  app.put('/api/admin/services/:id', requireAdmin, async (req, res) => {
    const serviceId = cleanStr(req.params.id, 100);
    const summary = cleanStr((req.body as Record<string, unknown>).summary, 600);
    if (!serviceId || !summary) {
      res.status(400).json({ error: 'Service ID and summary are required.' });
      return;
    }
    const store = readStore();
    store.serviceOverrides[serviceId] = summary;
    writeStore(store);
    await syncSettingsToSupabase(store.settings, store.serviceOverrides);
    res.json({ serviceOverrides: store.serviceOverrides });
  });

  // Admin Site Settings Update
  app.put('/api/admin/settings', requireAdmin, async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const store = readStore();
    const current = store.settings;
    const rawWa = cleanStr(body.whatsappNumber, 25).replace(/\D/g, '').replace(/^00/, '');
    const email = cleanStr(body.businessEmail, 160);
    const social = (body.socialLinks && typeof body.socialLinks === 'object'
      ? body.socialLinks
      : {}) as Record<string, unknown>;

    store.settings = {
      businessName: cleanStr(body.businessName, 140) || current.businessName,
      founderName: cleanStr(body.founderName, 100) || current.founderName,
      whatsappNumber: rawWa.length >= 7 ? rawWa : current.whatsappNumber,
      businessEmail: isValidEmail(email) ? email : current.businessEmail,
      officeLocation: cleanStr(body.officeLocation, 180) || current.officeLocation,
      socialLinks: {
        linkedin: sanitizeSafeUrl(social.linkedin, current.socialLinks.linkedin),
        facebook: sanitizeSafeUrl(social.facebook, current.socialLinks.facebook),
        instagram: sanitizeSafeUrl(social.instagram, current.socialLinks.instagram),
        youtube: sanitizeSafeUrl(social.youtube, current.socialLinks.youtube),
      },
      analyticsId: cleanStr(body.analyticsId, 40),
      searchConsoleCode: cleanStr(body.searchConsoleCode, 100),
    };
    writeStore(store);
    await syncSettingsToSupabase(store.settings, store.serviceOverrides);
    res.json({ settings: store.settings });
  });

  // Vite dev middleware or static production build
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      '/assets',
      express.static(path.resolve(distDir, 'assets'), {
        maxAge: '365d',
        immutable: true,
      })
    );
    app.use(express.static(distDir, { maxAge: '1h' }));
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
