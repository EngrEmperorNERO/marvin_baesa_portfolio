import type { RecordId } from "@/types/portfolio";

export interface ProfileCta {
  label: string;
  href: string;
}

export interface ProfileCapability {
  id: RecordId;
  title: string;
  description: string;
}

export interface SpecializationProfile {
  id: RecordId;
  slug: string;
  label: string;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
  targetAudience: string;
  primaryCta: ProfileCta;
  secondaryCta: ProfileCta;
  featuredProjectIds: RecordId[];
  featuredExperienceIds: RecordId[];
  skillCategoryIds?: RecordId[];
  skillIds?: RecordId[];
  serviceIds: RecordId[];
  testimonialIds: RecordId[];
  capabilityStatements: ProfileCapability[];
  seoTitle: string;
  seoDescription: string;
}

export interface CompleteProfileConfiguration {
  eyebrow: string;
  headline: string;
  projectsSummary: string;
  projectsCta: ProfileCta;
  seoTitle: string;
  seoDescription: string;
}
