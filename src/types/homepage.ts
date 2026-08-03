import type { RecordId } from "@/types/portfolio";

export interface HomepageCta {
  label: string;
  href: string;
}

export interface HomepageSectionCopy {
  label: string;
  title: string;
  description?: string;
}

export interface HomepageHeroConfiguration {
  eyebrow: string;
  headline: string;
  summary: string;
  primaryCta: HomepageCta;
  secondaryCta: HomepageCta;
  metadata: Array<{
    id: RecordId;
    label: string;
    value: string;
  }>;
}

export interface HomepageSpecializationPath {
  id: RecordId;
  profileId: RecordId;
  problem: string;
  response: string;
  linkLabel: string;
}

export interface HomepageEvidenceItem {
  id: RecordId;
  order: number;
  statement: string;
  experienceIds: RecordId[];
}

export interface HomepageProjectSelection {
  id: RecordId;
  projectId: RecordId;
  label: string;
  mediaAlt: string;
}

export interface HomepageExperienceSelection {
  id: RecordId;
  experienceId: RecordId;
  highlightIndexes: number[];
}

export interface HomepageApproachStep {
  id: RecordId;
  order: number;
  title: string;
  description: string;
}

export interface HomepageConfiguration {
  hero: HomepageHeroConfiguration;
  specializations: {
    section: HomepageSectionCopy;
    paths: HomepageSpecializationPath[];
  };
  evidence: {
    section: HomepageSectionCopy;
    supportLabel: string;
    items: HomepageEvidenceItem[];
  };
  work: {
    section: HomepageSectionCopy;
    reducedMotionMessage: string;
    projects: HomepageProjectSelection[];
  };
  experience: {
    section: HomepageSectionCopy;
    records: HomepageExperienceSelection[];
    completeProfileCta: HomepageCta;
  };
  approach: {
    section: HomepageSectionCopy;
    stepLabel: string;
    steps: HomepageApproachStep[];
  };
  testimonials: {
    section: HomepageSectionCopy;
    testimonialIds: RecordId[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    summary: string;
    primaryCta: HomepageCta;
    secondaryCta: HomepageCta;
  };
}
