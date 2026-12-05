import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  ContactInquiry,
  InquiryStatus,
  ProjectItem,
  RegistrationStatus,
  SiteSettings,
  StudentRegistration,
  TestimonialItem,
  TrainingProgram,
} from '../src/types/site.ts';

function cleanEnv(val: string | undefined): string {
  if (!val) return '';
  return val.trim().replace(/^['"]+|['"]+$/g, '');
}

function getSupabaseUrl(): string {
  const explicitUrl = cleanEnv(process.env.SUPABASE_URL) || cleanEnv(process.env.VITE_SUPABASE_URL);
  if (explicitUrl) {
    if (/^[a-z0-9-]+$/i.test(explicitUrl)) {
      return `https://${explicitUrl}.supabase.co`;
    }
    return explicitUrl.replace(/\/+$/, '');
  }
  const projectId =
    cleanEnv(process.env.SUPABASE_PROJECT_ID) || cleanEnv(process.env.VITE_SUPABASE_PROJECT_ID);
  if (projectId && /^[a-z0-9-]+$/i.test(projectId)) {
    return `https://${projectId}.supabase.co`;
  }
  return '';
}

function getPublishableOrSecretKey(): string {
  return (
    cleanEnv(process.env.SUPABASE_SECRET_KEY) ||
    cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY) ||
    cleanEnv(process.env.SUPABASE_PUBLISHABLE_KEY) ||
    cleanEnv(process.env.SUPABASE_ANON_KEY) ||
    cleanEnv(process.env.SUPABASE_API_KEY) ||
    cleanEnv(process.env.SUPABASE_KEY) ||
    cleanEnv(process.env.VITE_SUPABASE_PUBLISHABLE_KEY) ||
    cleanEnv(process.env.VITE_SUPABASE_ANON_KEY) ||
    ''
  );
}

function getSecretKey(): string {
  return (
    cleanEnv(process.env.SUPABASE_SECRET_KEY) ||
    cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY) ||
    ''
  );
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getPublishableOrSecretKey());
}

export function hasSupabaseAdminKey(): boolean {
  return Boolean(getSupabaseUrl() && getSecretKey());
}

export function getSupabaseWriteClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const key = getPublishableOrSecretKey();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const key = getSecretKey();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export interface SupabaseStatus {
  configured: boolean;
  hasSecretKey: boolean;
  tablesReady: boolean;
  missingTables?: string[];
  projectUrl: string;
  lastError?: string;
}

const REQUIRED_TABLES = [
  'student_registrations',
  'contact_inquiries',
  'newsletter_subscribers',
  'projects',
] as const;

export async function checkSupabaseTables(): Promise<SupabaseStatus> {
  const url = getSupabaseUrl();
  const writeClient = getSupabaseWriteClient();
  const hasSecret = hasSupabaseAdminKey();
  if (!writeClient) {
    return {
      configured: false,
      hasSecretKey: false,
      tablesReady: false,
      missingTables: [...REQUIRED_TABLES],
      projectUrl: url,
      lastError: 'Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in environment secrets.',
    };
  }

  const missingTables: string[] = [];
  let firstError = '';

  for (const table of REQUIRED_TABLES) {
    const { error } = await writeClient.from(table).select('id').limit(1);
    if (error) {
      const isMissing =
        error.code === 'PGRST205' ||
        /could not find the table|relation .* does not exist/i.test(error.message);
      if (isMissing) {
        missingTables.push(table);
      }
      if (!firstError) {
        firstError = error.message;
      }
    }
  }

  if (missingTables.length > 0 || firstError) {
    return {
      configured: true,
      hasSecretKey: hasSecret,
      tablesReady: false,
      missingTables,
      projectUrl: url,
      lastError: firstError || `Missing tables: ${missingTables.join(', ')}`,
    };
  }

  return {
    configured: true,
    hasSecretKey: hasSecret,
    tablesReady: true,
    missingTables: [],
    projectUrl: url,
  };
}

export async function insertRegistrationToSupabase(
  reg: StudentRegistration
): Promise<{ saved: boolean; error?: string }> {
  const client = getSupabaseWriteClient();
  if (!client) return { saved: false, error: 'Supabase not configured' };

  const { error } = await client.from('student_registrations').insert({
    id: reg.id,
    registration_number: reg.registrationNumber,
    full_name: reg.fullName,
    father_name: reg.fatherName,
    phone_number: reg.phoneNumber,
    whatsapp_number: reg.whatsappNumber,
    email: reg.email,
    residential_address: reg.residentialAddress,
    city: reg.city,
    country: reg.country,
    gender: reg.gender || null,
    highest_education: reg.highestEducation,
    institution_name: reg.institutionName,
    education_field: reg.educationField,
    current_occupation: reg.currentOccupation,
    interested_courses: reg.interestedCourses,
    preferred_mode: reg.preferredMode,
    preferred_schedule: reg.preferredSchedule,
    previous_experience: reg.previousExperience,
    has_existing_business: reg.hasExistingBusiness,
    main_objective: reg.mainObjective,
    why_learn_ecommerce: reg.whyLearnEcommerce,
    additional_message: reg.additionalMessage || null,
    consent_confirmed: reg.consentConfirmed,
    status: reg.status,
    created_at: reg.createdAt,
    updated_at: reg.updatedAt,
  });

  if (error) {
    return { saved: false, error: error.message };
  }
  return { saved: true };
}

export async function insertInquiryToSupabase(
  inq: ContactInquiry
): Promise<{ saved: boolean; error?: string }> {
  const client = getSupabaseWriteClient();
  if (!client) return { saved: false, error: 'Supabase not configured' };

  const { error } = await client.from('contact_inquiries').insert({
    id: inq.id,
    inquiry_number: inq.inquiryNumber,
    full_name: inq.fullName,
    email: inq.email,
    whatsapp_number: inq.whatsappNumber,
    country: inq.country,
    company_name: inq.companyName || null,
    required_service: inq.requiredService,
    estimated_budget: inq.estimatedBudget || null,
    project_details: inq.projectDetails,
    status: inq.status,
    created_at: inq.createdAt,
    updated_at: inq.updatedAt,
  });

  if (error) {
    return { saved: false, error: error.message };
  }
  return { saved: true };
}

export async function insertNewsletterToSupabase(
  id: string,
  email: string,
  createdAt: string
): Promise<{ saved: boolean; error?: string }> {
  const client = getSupabaseWriteClient();
  if (!client) return { saved: false, error: 'Supabase not configured' };

  const { error } = await client
    .from('newsletter_subscribers')
    .insert({ id, email, created_at: createdAt });

  if (error) {
    if (error.code === '23505') {
      return { saved: true };
    }
    return { saved: false, error: error.message };
  }
  return { saved: true };
}

export async function fetchRegistrationsFromSupabase(): Promise<StudentRegistration[] | null> {
  const admin = getSupabaseAdminClient();
  if (!admin) return null;
  const { data, error } = await admin
    .from('student_registrations')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(500);
  if (error || !data) return null;
  return data.map((row) => ({
    id: String(row.id),
    registrationNumber: String(row.registration_number),
    fullName: String(row.full_name),
    fatherName: String(row.father_name),
    phoneNumber: String(row.phone_number),
    whatsappNumber: String(row.whatsapp_number),
    email: String(row.email),
    residentialAddress: String(row.residential_address),
    city: String(row.city),
    country: String(row.country),
    gender: row.gender ? String(row.gender) : undefined,
    highestEducation: String(row.highest_education),
    institutionName: String(row.institution_name || ''),
    educationField: String(row.education_field || ''),
    currentOccupation: String(row.current_occupation),
    interestedCourses: Array.isArray(row.interested_courses) ? row.interested_courses.map(String) : [],
    preferredMode: String(row.preferred_mode),
    preferredSchedule: String(row.preferred_schedule),
    previousExperience: String(row.previous_experience),
    hasExistingBusiness: String(row.has_existing_business),
    mainObjective: String(row.main_objective),
    whyLearnEcommerce: String(row.why_learn_ecommerce),
    additionalMessage: row.additional_message ? String(row.additional_message) : undefined,
    consentConfirmed: Boolean(row.consent_confirmed),
    status: row.status as RegistrationStatus,
    adminNotes: row.admin_notes ? String(row.admin_notes) : undefined,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }));
}

export async function fetchInquiriesFromSupabase(): Promise<ContactInquiry[] | null> {
  const admin = getSupabaseAdminClient();
  if (!admin) return null;
  const { data, error } = await admin
    .from('contact_inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(500);
  if (error || !data) return null;
  return data.map((row) => ({
    id: String(row.id),
    inquiryNumber: String(row.inquiry_number),
    fullName: String(row.full_name),
    email: String(row.email),
    whatsappNumber: String(row.whatsapp_number),
    country: String(row.country),
    companyName: row.company_name ? String(row.company_name) : undefined,
    requiredService: String(row.required_service),
    estimatedBudget: row.estimated_budget ? String(row.estimated_budget) : undefined,
    projectDetails: String(row.project_details),
    status: row.status as InquiryStatus,
    adminNotes: row.admin_notes ? String(row.admin_notes) : undefined,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }));
}

export async function updateRegistrationInSupabase(
  id: string,
  status: RegistrationStatus,
  adminNotes?: string
): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  const patch: Record<string, unknown> = { status, updated_at: new Date().toISOString() };
  if (adminNotes !== undefined) patch.admin_notes = adminNotes;
  await admin.from('student_registrations').update(patch).eq('id', id);
}

export async function deleteRegistrationInSupabase(id: string): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('student_registrations').delete().eq('id', id);
}

export async function updateInquiryInSupabase(
  id: string,
  status: InquiryStatus,
  adminNotes?: string
): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  const patch: Record<string, unknown> = { status, updated_at: new Date().toISOString() };
  if (adminNotes !== undefined) patch.admin_notes = adminNotes;
  await admin.from('contact_inquiries').update(patch).eq('id', id);
}

export async function deleteInquiryInSupabase(id: string): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('contact_inquiries').delete().eq('id', id);
}

export async function syncProjectToSupabase(project: ProjectItem): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('projects').upsert({
    id: project.id,
    title: project.title,
    category: project.category,
    platform: project.platform,
    description: project.description,
    details: project.details,
    scope: project.scope,
    image_url: project.imageUrl,
    is_sample: project.isSample,
    created_at: project.createdAt,
  });
}

export async function deleteProjectInSupabase(id: string): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('projects').delete().eq('id', id);
}

export async function syncTestimonialToSupabase(item: TestimonialItem): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('testimonials').upsert({
    id: item.id,
    name: item.name,
    role: item.role,
    location: item.location,
    type: item.type,
    program_or_service: item.programOrService,
    quote: item.quote,
    outcome: item.outcome,
    image_url: item.imageUrl || null,
    is_placeholder: item.isPlaceholder,
    created_at: item.createdAt,
  });
}

export async function deleteTestimonialInSupabase(id: string): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('testimonials').delete().eq('id', id);
}

export async function syncTrainingToSupabase(program: TrainingProgram): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('training_programs').upsert({
    id: program.id,
    title: program.title,
    category: program.category,
    level: program.level,
    mode: program.mode,
    duration: program.duration,
    description: program.description,
    skills: program.skills,
  });
}

export async function deleteTrainingInSupabase(id: string): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('training_programs').delete().eq('id', id);
}

export async function syncSettingsToSupabase(
  settings: SiteSettings,
  serviceOverrides: Record<string, string>
): Promise<void> {
  const admin = getSupabaseAdminClient();
  if (!admin) return;
  await admin.from('site_settings').upsert({
    id: 'default',
    business_name: settings.businessName,
    founder_name: settings.founderName,
    whatsapp_number: settings.whatsappNumber,
    business_email: settings.businessEmail,
    office_location: settings.officeLocation,
    social_links: settings.socialLinks,
    analytics_id: settings.analyticsId,
    search_console_code: settings.searchConsoleCode,
    service_overrides: serviceOverrides,
    updated_at: new Date().toISOString(),
  });
}
