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

export interface Project extends OrderedRecord {
  title: string;
  primaryMedia: string;
  type: ProjectCategory;
  screenshots?: string[];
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
