import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type {
  ContactInquiry,
  ProjectItem,
  SiteSettings,
  StudentRegistration,
  TestimonialItem,
  TrainingProgram,
} from '../src/types/site.ts';
import {
  INITIAL_PROJECTS,
  INITIAL_TESTIMONIALS,
  INITIAL_TRAINING_PROGRAMS,
} from '../src/data/catalog.ts';

export interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface DatabaseState {
  adminCredential: AdminCredential | null;
  registrations: StudentRegistration[];
  inquiries: ContactInquiry[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  trainingPrograms: TrainingProgram[];
  serviceOverrides: Record<string, string>;
  newsletterSubscribers: NewsletterSubscriber[];
  settings: SiteSettings;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '').replace(/^00/, '');
  return digits.length >= 7 ? digits : '923075876255';
}

function getDefaultSettings(): SiteSettings {
  return {
    businessName: 'Khurram Mirza E-Commerce & Digital Solutions',
    founderName: 'Khurram Mirza',
    whatsappNumber: normalizePhoneDigits(process.env.WHATSAPP_NUMBER || '00923075876255'),
    businessEmail: process.env.ADMIN_EMAIL || 'khurramghaffar11@gmail.com',
    officeLocation: 'Lahore, Pakistan · Serving PK, UK, UAE, KSA & Global Markets',
    socialLinks: {
      linkedin: 'https://www.linkedin.com',
      facebook: 'https://www.facebook.com',
      instagram: 'https://www.instagram.com',
      youtube: 'https://www.youtube.com',
    },
    analyticsId: '',
    searchConsoleCode: '',
  };
}

function getInitialState(): DatabaseState {
  return {
    adminCredential: null,
    registrations: [],
    inquiries: [],
    projects: INITIAL_PROJECTS,
    testimonials: INITIAL_TESTIMONIALS,
    trainingPrograms: INITIAL_TRAINING_PROGRAMS,
    serviceOverrides: {},
    newsletterSubscribers: [],
    settings: getDefaultSettings(),
  };
}

export function readStore(): DatabaseState {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial = getInitialState();
    writeStore(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<DatabaseState>;
    const defaults = getInitialState();
    return {
      adminCredential: parsed.adminCredential ?? null,
      registrations: Array.isArray(parsed.registrations) ? parsed.registrations : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      projects: Array.isArray(parsed.projects) && parsed.projects.length > 0 ? parsed.projects : defaults.projects,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : defaults.testimonials,
      trainingPrograms:
        Array.isArray(parsed.trainingPrograms) && parsed.trainingPrograms.length > 0
          ? parsed.trainingPrograms
          : defaults.trainingPrograms,
      serviceOverrides:
        parsed.serviceOverrides && typeof parsed.serviceOverrides === 'object' ? parsed.serviceOverrides : {},
      newsletterSubscribers: Array.isArray(parsed.newsletterSubscribers) ? parsed.newsletterSubscribers : [],
      settings: {
        ...defaults.settings,
        ...(parsed.settings || {}),
        whatsappNumber:
          !parsed.settings?.whatsappNumber || parsed.settings.whatsappNumber === '923000000000'
            ? defaults.settings.whatsappNumber
            : normalizePhoneDigits(parsed.settings.whatsappNumber),
        businessEmail:
          !parsed.settings?.businessEmail || parsed.settings.businessEmail === 'contact@khurrammirza.com'
            ? defaults.settings.businessEmail
            : parsed.settings.businessEmail,
        socialLinks: {
          ...defaults.settings.socialLinks,
          ...(parsed.settings?.socialLinks || {}),
        },
      },
    };
  } catch {
    const fallback = getInitialState();
    writeStore(fallback);
    return fallback;
  }
}

export function writeStore(state: DatabaseState): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tempPath = path.resolve(DATA_DIR, `store.${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tempPath, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tempPath, STORE_PATH);
}

export function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { salt: actualSalt, hash: derived };
}

export function verifyPassword(password: string, credential: AdminCredential): boolean {
  const derived = crypto.scryptSync(password, credential.salt, 64);
  const stored = Buffer.from(credential.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function verifyEnvPasscode(candidate: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}
