import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_PROJECTS,
  INITIAL_TESTIMONIALS,
  INITIAL_TRAINING_PROGRAMS,
} from '../data/catalog.ts';
import type {
  ProjectItem,
  PublicContentResponse,
  SiteSettings,
  TestimonialItem,
  TrainingProgram,
} from '../types/site.ts';

interface SiteContextValue {
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  trainingPrograms: TrainingProgram[];
  serviceOverrides: Record<string, string>;
  settings: SiteSettings;
  loadingContent: boolean;
  refreshContent: () => Promise<void>;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  buildWhatsAppUrl: (customMessage?: string) => string;
  buildCallUrl: () => string;
  formatDisplayPhone: () => string;
}

const DEFAULT_PHONE_DIGITS = '923075876255';

export function normalizeInternationalDigits(raw: string | undefined): string {
  const digits = (raw || '').replace(/\D/g, '').replace(/^00/, '');
  if (!digits || digits === '923000000000') return DEFAULT_PHONE_DIGITS;
  if (/^03\d{9}$/.test(digits)) {
    return `92${digits.slice(1)}`;
  }
  return digits.length >= 7 ? digits : DEFAULT_PHONE_DIGITS;
}

export function toWhatsAppLink(rawPhone: string | undefined, customMessage?: string): string {
  const digits = normalizeInternationalDigits(rawPhone);
  const message =
    customMessage ||
    'Hello Khurram, I visited your website and would like to discuss your E-Commerce services.';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function toCallLink(rawPhone: string | undefined): string {
  const digits = normalizeInternationalDigits(rawPhone);
  return `tel:+${digits}`;
}

export function formatInternationalPhone(rawPhone: string | undefined): string {
  const digits = normalizeInternationalDigits(rawPhone);
  if (/^92\d{10}$/.test(digits)) {
    return `+${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
}

const DEFAULT_SETTINGS: SiteSettings = {
  businessName: 'Khurram Mirza E-Commerce & Digital Solutions',
  founderName: 'Khurram Mirza',
  whatsappNumber: DEFAULT_PHONE_DIGITS,
  businessEmail: 'contact@khurrammirza.com',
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

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function sanitizeHref(url: string | undefined, fallback = '#'): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(INITIAL_TESTIMONIALS);
  const [trainingPrograms, setTrainingPrograms] = useState<TrainingProgram[]>(INITIAL_TRAINING_PROGRAMS);
  const [serviceOverrides, setServiceOverrides] = useState<Record<string, string>>({});
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loadingContent, setLoadingContent] = useState(true);
  // Admin token is held strictly in JS memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const refreshContent = useCallback(async () => {
    try {
      const res = await fetch('/api/public/content');
      if (!res.ok) return;
      const data = (await res.json()) as PublicContentResponse;
      if (Array.isArray(data.projects)) setProjects(data.projects);
      if (Array.isArray(data.testimonials)) setTestimonials(data.testimonials);
      if (Array.isArray(data.trainingPrograms)) setTrainingPrograms(data.trainingPrograms);
      if (data.serviceOverrides) setServiceOverrides(data.serviceOverrides);
      if (data.settings) setSettings(data.settings);
    } catch {
      // Fallback defaults remain active if offline
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  const buildWhatsAppUrl = useCallback(
    (customMessage?: string) => toWhatsAppLink(settings.whatsappNumber, customMessage),
    [settings.whatsappNumber]
  );

  const buildCallUrl = useCallback(
    () => toCallLink(settings.whatsappNumber),
    [settings.whatsappNumber]
  );

  const formatDisplayPhone = useCallback(
    () => formatInternationalPhone(settings.whatsappNumber),
    [settings.whatsappNumber]
  );

  return (
    <SiteContext.Provider
      value={{
        projects,
        testimonials,
        trainingPrograms,
        serviceOverrides,
        settings,
        loadingContent,
        refreshContent,
        adminToken,
        setAdminToken,
        buildWhatsAppUrl,
        buildCallUrl,
        formatDisplayPhone,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
