export interface CompanyDetails {
  name: string;
  tagline: string;
  brandStatement: string;
  businessType: string;
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  businessHours: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  introHeading: string;
  introDescription: string;
  introImage: string;
  leadershipName: string;
  leadershipRole: string;
  leadershipBio: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
    youtube: string;
  };
}

export interface BimService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  image: string;
  imageAlt: string;
  scopeOfWork: string[];
  deliverables: string[];
  software: string[];
  suitableClients: string[];
}

export type ProjectCategory =
  | 'HVAC'
  | 'Mechanical'
  | 'Plumbing'
  | 'MEP Coordination'
  | 'BIM Modelling'
  | 'Shop Drawings';

export interface BimProject {
  id: string;
  title: string;
  category: ProjectCategory;
  isDemonstration: boolean;
  shortDescription: string;
  scope: string;
  softwareUsed: string[];
  deliverables: string[];
  gallery: { url: string; alt: string }[];
}

export interface SoftwareCapability {
  id: string;
  name: string;
  role: string;
  description: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  type: 'Full-Time' | 'Freelance / Contract' | 'Internship';
  location: string;
  status: string;
  summary: string;
  skills: string[];
}

export interface UploadedFileMeta {
  storedName: string;
  originalName: string;
  sizeBytes: number;
  mimeType: string;
}

export interface QuoteEnquiry {
  id: string;
  referenceNumber: string;
  createdAt: string;
  status: 'New' | 'In Review' | 'Quoted' | 'Archived';
  clientName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  country: string;
  projectType: string;
  requiredServices: string[];
  description: string;
  buildingSize: string;
  requiredLod: string;
  softwareRequirements: string;
  expectedTimeline: string;
  budgetRange: string;
  additionalComments: string;
  files: UploadedFileMeta[];
}

export interface ContactSubmission {
  id: string;
  referenceNumber: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

export interface CareerApplication {
  id: string;
  referenceNumber: string;
  createdAt: string;
  status: 'Received' | 'Shortlisted' | 'Reviewed';
  fullName: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  softwareSkills: string;
  portfolioLink: string;
  message: string;
  resumeFile: UploadedFileMeta | null;
}

export interface PublicSiteData {
  company: CompanyDetails;
  services: BimService[];
  projects: BimProject[];
  software: SoftwareCapability[];
  careers: CareerOpening[];
  emailNotificationConfigured: boolean;
}
