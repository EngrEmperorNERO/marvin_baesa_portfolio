import type { LucideIcon } from "lucide-react";

export type RecordId = string;

export interface OrderedRecord {
  id: RecordId;
  order: number;
}

export interface ProfileStat extends OrderedRecord {
  value: number;
  suffix: string;
  label: string;
}

export type SocialPlatform = "facebook" | "github";

export interface SocialLink extends OrderedRecord {
  platform: SocialPlatform;
  href: string;
}

export interface PortfolioProfile extends OrderedRecord {
  name: string;
  brandEyebrow: string;
  brandName: string;
  heroEyebrow: string;
  professionalTitle: string;
  tagline: string;
  email: string;
  schedulingUrl: string;
  socialLinks: SocialLink[];
  stats: ProfileStat[];
  summaryParagraphs: string[];
  ctaHeading: string;
  ctaBody: string;
  footerTagline: string;
}

export interface Experience extends OrderedRecord {
  title: string;
  company: string;
  period: string;
  highlights: string[];
}

export type ProjectCategory = "dashboard" | "automation" | "webapp";

export type VerificationStatus = "confirmed" | "partially-confirmed" | "unverified" | "missing" | "not-applicable";
export type PublicationPermission = "approved" | "internal-only" | "permission-unknown" | "anonymized" | "prohibited";
export type ConfidentialityStatus = "public" | "sanitized" | "confidential" | "review-required";
export type ClientDisclosure = "named" | "anonymized" | "undisclosed" | "portfolio-example" | "personal-project";
export type MetricVerification = "verified" | "approximate" | "illustrative" | "unverified";
export type RedactionStatus = "not-required" | "not-reviewed" | "required" | "partially-redacted" | "redacted";
export type CaseStudyReadiness = "ready" | "partial" | "blocked" | "preview-only";
export type ProjectMediaType = "image" | "gif";
export type ProjectMediaRole = "primary" | "screenshot";
export type ProjectType = "dashboard" | "workflow-automation" | "web-application";
export type ProjectLifecycleStatus = "completed" | "in-progress" | "concept" | "unknown";

export interface ProjectEvidenceField<T> {
  value?: T;
  verificationStatus: VerificationStatus;
  reviewNotes?: string[];
}

export interface ProjectMetric extends OrderedRecord {
  label: string;
  value: string;
  verification: MetricVerification;
  sourceNote?: string;
}

export interface ProjectMediaItem {
  id: RecordId;
  src: string;
  type: ProjectMediaType;
  role: ProjectMediaRole;
  alt: string;
  caption?: string;
  poster?: string;
  confidentialityStatus: ConfidentialityStatus;
  redactionStatus: RedactionStatus;
  publicationPermission: PublicationPermission;
  containsCredentials: boolean | "unknown";
  containsPersonalData: boolean | "unknown";
  containsClientBranding: boolean | "unknown";
  reviewNotes?: string[];
}

export interface ProjectReviewChecklist {
  context: VerificationStatus;
  problem: VerificationStatus;
  contribution: VerificationStatus;
  technology: VerificationStatus;
  implementation: VerificationStatus;
  outcome: VerificationStatus;
  metrics: VerificationStatus;
  clientDisclosure: VerificationStatus;
  mediaPermission: VerificationStatus;
  mediaSanitization: VerificationStatus;
}

export interface Project extends OrderedRecord {
  title: string;
  primaryMedia: string;
  type: ProjectCategory;
  screenshots?: string[];
  slug: string;
  shortDescription: ProjectEvidenceField<string>;
  projectType: ProjectEvidenceField<ProjectType>;
  status: ProjectEvidenceField<ProjectLifecycleStatus>;
  dateLabel: ProjectEvidenceField<string>;
  clientContext: ProjectEvidenceField<string>;
  clientDisclosure: ClientDisclosure;
  industry: ProjectEvidenceField<string>;
  problem: ProjectEvidenceField<string>;
  affectedUsers: ProjectEvidenceField<string[]>;
  constraints: ProjectEvidenceField<string[]>;
  role: ProjectEvidenceField<string>;
  contribution: ProjectEvidenceField<string[]>;
  teamContext: ProjectEvidenceField<string>;
  solution: ProjectEvidenceField<string>;
  implementation: ProjectEvidenceField<string[]>;
  technologySkillIds: ProjectEvidenceField<RecordId[]>;
  qualitativeOutcomes: ProjectEvidenceField<string[]>;
  quantitativeOutcomes: ProjectMetric[];
  lessons: ProjectEvidenceField<string[]>;
  limitations: ProjectEvidenceField<string[]>;
  nextSteps: ProjectEvidenceField<string[]>;
  specializationIds: ProjectEvidenceField<RecordId[]>;
  relatedExperienceIds: ProjectEvidenceField<RecordId[]>;
  confidentiality: ConfidentialityStatus;
  publicationPermission: PublicationPermission;
  verificationStatus: VerificationStatus;
  reviewNotes: string[];
  reviewChecklist: ProjectReviewChecklist;
  mediaItems: ProjectMediaItem[];
}

export interface ProjectGroup extends OrderedRecord {
  key: ProjectCategory;
  heading: string;
  subtitle: string;
}

export interface Service extends OrderedRecord {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Skill extends OrderedRecord {
  name: string;
}

export interface SkillCategory extends OrderedRecord {
  name: string;
  icon: LucideIcon;
  skillIds: RecordId[];
}

export interface Client extends OrderedRecord {
  name: string;
  logo: string;
}

export interface Testimonial extends OrderedRecord {
  quote: string;
  author: string;
  role: string;
}

export interface Certification extends OrderedRecord {
  title: string;
  issuer: string;
  date: string;
}

export interface Education extends OrderedRecord {
  degree: string;
  institution: string;
  period: string;
}

export interface ProfessionalReference extends OrderedRecord {
  name: string;
  role: string;
  company: string;
  email?: string;
}

export interface TrainingOffering extends OrderedRecord {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface EngagementModel extends OrderedRecord {
  icon: LucideIcon;
  title: string;
  description: string;
}
