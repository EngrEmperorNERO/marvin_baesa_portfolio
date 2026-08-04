import type { RecordId } from "@/types/portfolio";

export interface ProfileCta {
  label: string;
  href: string;
}

export type SpecializationSectionId =
  | "situations"
  | "systems"
  | "value"
  | "evidence"
  | "projects"
  | "experience"
  | "process"
  | "technology"
  | "testimonials"
  | "related";

export type SpecializationEmphasis = "reporting" | "workflow" | "product" | "advisory";

export interface ProfileTextItem {
  id: RecordId;
  text: string;
}

export interface ProfileSectionCopy {
  label: string;
  title: string;
  description?: string;
}

export interface ProfileEvidenceItem {
  id: RecordId;
  statement: string;
  projectIds?: RecordId[];
  experienceIds?: RecordId[];
}

export interface ProfileProjectSelection {
  id: RecordId;
  projectId: RecordId;
  label: string;
  mediaAlt: string;
}

export interface ProfileExperienceSelection {
  id: RecordId;
  experienceId: RecordId;
  highlightIndexes: number[];
}

export interface ProfileDeliveryStep {
  id: RecordId;
  order: number;
  title: string;
  description: string;
}

export interface ProfileTechnologyGroup {
  id: RecordId;
  label: string;
  context: string;
  skillIds: RecordId[];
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
  problemStatement: string;
  primaryCta: ProfileCta;
  secondaryCta: ProfileCta;
  commonSituations: ProfileTextItem[];
  deliveredSystems: ProfileTextItem[];
  valueStatements: ProfileTextItem[];
  evidenceItems: ProfileEvidenceItem[];
  projectSelections: ProfileProjectSelection[];
  experienceSelections: ProfileExperienceSelection[];
  deliverySteps: ProfileDeliveryStep[];
  technologyGroups: ProfileTechnologyGroup[];
  testimonialIds: RecordId[];
  sectionOrder: SpecializationSectionId[];
  sectionCopy: Record<SpecializationSectionId, ProfileSectionCopy>;
  relatedProfileIds: RecordId[];
  emphasis: SpecializationEmphasis;
  ctaHeadline: string;
  ctaSummary: string;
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
