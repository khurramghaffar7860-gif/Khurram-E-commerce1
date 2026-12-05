export type RegistrationStatus = 'New' | 'Contacted' | 'Confirmed' | 'Enrolled' | 'Rejected';
export type InquiryStatus = 'New' | 'In Review' | 'Proposal Sent' | 'Closed';

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface ServiceCategory {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  heading?: string;
  description: string;
  iconName: string;
  imageUrl: string;
  items: ServiceItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  platform: string;
  description: string;
  details: string;
  scope: string[];
  imageUrl: string;
  isSample: boolean;
  createdAt: string;
}

export interface TrainingProgram {
  id: string;
  title: string;
  category: string;
  level: string;
  mode: string;
  duration: string;
  description: string;
  skills: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  type: 'student' | 'client';
  programOrService: string;
  quote: string;
  outcome: string;
  imageUrl?: string;
  isPlaceholder: boolean;
  createdAt: string;
}

export interface StudentRegistration {
  id: string;
  registrationNumber: string;
  fullName: string;
  fatherName: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  residentialAddress: string;
  city: string;
  country: string;
  gender?: string;
  highestEducation: string;
  institutionName: string;
  educationField: string;
  currentOccupation: string;
  interestedCourses: string[];
  preferredMode: string;
  preferredSchedule: string;
  previousExperience: string;
  hasExistingBusiness: string;
  mainObjective: string;
  whyLearnEcommerce: string;
  additionalMessage?: string;
  consentConfirmed: boolean;
  status: RegistrationStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactInquiry {
  id: string;
  inquiryNumber: string;
  fullName: string;
  email: string;
  whatsappNumber: string;
  country: string;
  companyName?: string;
  requiredService: string;
  estimatedBudget?: string;
  projectDetails: string;
  status: InquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  businessName: string;
  founderName: string;
  whatsappNumber: string;
  businessEmail: string;
  officeLocation: string;
  socialLinks: {
    linkedin: string;
    facebook: string;
    instagram: string;
    youtube: string;
  };
  analyticsId: string;
  searchConsoleCode: string;
}

export interface PublicContentResponse {
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  trainingPrograms: TrainingProgram[];
  serviceOverrides: Record<string, string>;
  settings: SiteSettings;
}
