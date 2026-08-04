import { specializationProfiles } from "@/data/profiles";
import type { CaseStudyReadiness, Project, ProjectCategory, ProjectType, RecordId } from "@/types/portfolio";

export type ProjectFilterId = "all" | "data-analytics" | "automation-ai" | "software-systems" | "technical-consulting";

export const projectPage = {
  index: {
    eyebrow: "Project library",
    title: "Selected dashboards, workflows, and internal applications.",
    summary: "Browse implementation previews across reporting, automation, software, and technical consulting. Detailed case-study context is shown only where it has been documented and reviewed.",
    seoTitle: "Selected Projects | Marvin Baesa",
    seoDescription: "A project library of dashboard, automation, internal software, and technical consulting previews by Marvin Baesa.",
  },
  detail: {
    backLabel: "All projects",
    previewNotice: "Detailed implementation notes for this project are being prepared. This preview currently shows only information and media cleared for portfolio presentation.",
    partialNotice: "This documented project overview includes only the implementation details currently confirmed for portfolio presentation.",
    blockedNotice: "Only limited public information is currently available for this project.",
    mediaUnavailable: "No project media is currently available for public presentation.",
    relatedTitle: "Related project previews",
    relatedDescription: "Explore adjacent examples based on reviewed specialization context or project type.",
    contactEyebrow: "Discuss a related problem",
    contactTitle: "Need a clearer reporting, workflow, or internal-system approach?",
    contactSummary: "Describe the operational problem and the systems currently involved. Marvin can help clarify a practical next step.",
    contactLabel: "Discuss the problem",
  },
  filters: [
    { id: "all", label: "All projects" },
    { id: "data-analytics", label: "Data Analytics & Reporting" },
    { id: "automation-ai", label: "Automation & AI" },
    { id: "software-systems", label: "Software & Systems" },
    { id: "technical-consulting", label: "Technical Consulting" },
  ] as const,
} as const;

const categoryLabels: Record<ProjectCategory, string> = {
  dashboard: "Dashboard",
  automation: "Workflow automation",
  webapp: "Web application",
};

const projectTypeLabels: Record<ProjectType, string> = {
  dashboard: "Dashboard",
  "workflow-automation": "Workflow automation",
  "web-application": "Web application",
};

const specializationById = new Map(specializationProfiles.map((profile) => [profile.id, profile]));

export const getProjectTypeLabel = (project: Project) =>
  project.projectType.value ? projectTypeLabels[project.projectType.value] : categoryLabels[project.type];

export const getProjectSpecializationLabels = (project: Project) =>
  project.specializationIds.value?.flatMap((specializationId) => {
    const profile = specializationById.get(specializationId);
    return profile ? [{ id: profile.id, label: profile.label, href: `/${profile.slug}` }] : [];
  }) ?? [];

export const getProjectPublicLabel = (project: Project, readiness: CaseStudyReadiness) => {
  if (readiness === "ready") return "Case study";
  if (readiness === "partial") return "Documented project overview";
  if (readiness === "blocked") return "Project information";
  if (project.type === "dashboard") return "Dashboard preview";
  if (project.type === "automation") return "Workflow preview";
  return "Application preview";
};

export const getProjectMetadataDescription = (project: Project) => {
  if (project.shortDescription.verificationStatus === "confirmed" && project.shortDescription.value) {
    return project.shortDescription.value;
  }

  return `${project.title}, a ${getProjectTypeLabel(project).toLowerCase()} preview from Marvin Baesa's project portfolio.`;
};

export const isProjectFilterId = (value: string): value is ProjectFilterId =>
  projectPage.filters.some((filter) => filter.id === value);

export const projectMatchesFilter = (project: Project, filterId: ProjectFilterId) =>
  filterId === "all" || project.specializationIds.value?.includes(filterId as RecordId) === true;
