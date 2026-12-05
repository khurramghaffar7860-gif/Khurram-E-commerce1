-- Khurram Mirza E-Commerce & Digital Solutions
-- Run this SQL in your Supabase Project (cdbiufqqmkmvqrkvklol) -> SQL Editor -> New Query

create extension if not exists pgcrypto;

-- 1. Student Training Registrations
create table if not exists public.student_registrations (
  id uuid primary key default gen_random_uuid(),
  registration_number text not null unique,
  full_name text not null,
  father_name text not null,
  phone_number text not null,
  whatsapp_number text not null,
  email text not null,
  residential_address text not null,
  city text not null,
  country text not null,
  gender text,
  highest_education text not null,
  institution_name text default '',
  education_field text default '',
  current_occupation text not null,
  interested_courses text[] not null default '{}',
  preferred_mode text not null,
  preferred_schedule text not null,
  previous_experience text not null,
  has_existing_business text not null,
  main_objective text not null,
  why_learn_ecommerce text not null,
  additional_message text,
  consent_confirmed boolean not null default true,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Confirmed', 'Enrolled', 'Rejected')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_student_registrations_created_at on public.student_registrations (created_at desc);
create index if not exists idx_student_registrations_email on public.student_registrations (email);

-- 2. Contact / Business Inquiries
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_number text not null unique,
  full_name text not null,
  email text not null,
  whatsapp_number text not null,
  country text not null,
  company_name text,
  required_service text not null,
  estimated_budget text,
  project_details text not null,
  status text not null default 'New' check (status in ('New', 'In Review', 'Proposal Sent', 'Closed')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_contact_inquiries_created_at on public.contact_inquiries (created_at desc);

-- 3. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- 4. Portfolio Projects
create table if not exists public.projects (
  id text primary key,
  title text not null,
  category text not null,
  platform text not null,
  description text not null,
  details text not null,
  scope text[] not null default '{}',
  image_url text not null,
  is_sample boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Student Success Stories & Client Testimonials
create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  role text not null,
  location text not null,
  type text not null check (type in ('student', 'client')),
  program_or_service text not null,
  quote text not null,
  outcome text not null default '',
  image_url text,
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Training Programs Catalog
create table if not exists public.training_programs (
  id text primary key,
  title text not null,
  category text not null,
  level text not null,
  mode text not null,
  duration text not null,
  description text not null,
  skills text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- 7. Site Settings (singleton row id = 'default')
create table if not exists public.site_settings (
  id text primary key default 'default',
  business_name text not null,
  founder_name text not null,
  whatsapp_number text not null,
  business_email text not null,
  office_location text not null,
  social_links jsonb not null default '{}'::jsonb,
  analytics_id text default '',
  search_console_code text default '',
  service_overrides jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS) on all tables
alter table public.student_registrations enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.training_programs enable row level security;
alter table public.site_settings enable row level security;

-- Public form INSERT policies (allow anonymous visitors to submit forms; never allow public SELECT of PII)
drop policy if exists "Allow public student registration insert" on public.student_registrations;
create policy "Allow public student registration insert"
  on public.student_registrations
  for insert
  to anon, authenticated
  with check (consent_confirmed = true);

drop policy if exists "Allow public contact inquiry insert" on public.contact_inquiries;
create policy "Allow public contact inquiry insert"
  on public.contact_inquiries
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Allow public newsletter insert" on public.newsletter_subscribers;
create policy "Allow public newsletter insert"
  on public.newsletter_subscribers
  for insert
  to anon, authenticated
  with check (true);

-- Public READ policies for non-PII catalog content
drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read testimonials" on public.testimonials;
create policy "Public read testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read training programs" on public.training_programs;
create policy "Public read training programs"
  on public.training_programs
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read site settings" on public.site_settings;
create policy "Public read site settings"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

notify pgrst, 'reload schema';
