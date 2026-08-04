import { projects } from "@/data/projects";
import type {
  CaseStudyReadiness,
  Project,
  ProjectEvidenceField,
  ProjectMediaItem,
  RecordId,
  VerificationStatus,
} from "@/types/portfolio";

export type ProjectMediaPolicy = "existing-preview" | "strict-publication";

export interface ProjectReviewIssue {
  code: string;
  severity: "blocking" | "review" | "missing";
  message: string;
}

const documentedStatuses = new Set<VerificationStatus>(["confirmed", "partially-confirmed"]);

const hasDocumentedValue = <T>(field: ProjectEvidenceField<T>) =>
  documentedStatuses.has(field.verificationStatus) && field.value !== undefined;

const hasAnyValue = <T>(field: ProjectEvidenceField<T>) => field.value !== undefined;

const hasKnownMediaBlocker = (media: ProjectMediaItem) =>
  media.publicationPermission === "prohibited" ||
  media.publicationPermission === "internal-only" ||
  media.confidentialityStatus === "confidential" ||
  media.containsCredentials === true ||
  media.containsPersonalData === true ||
  media.redactionStatus === "required" ||
  media.redactionStatus === "partially-redacted";

const isStrictlyPublicationSafe = (media: ProjectMediaItem) =>
  !hasKnownMediaBlocker(media) &&
  (media.publicationPermission === "approved" || media.publicationPermission === "anonymized") &&
  (media.confidentialityStatus === "public" || media.confidentialityStatus === "sanitized") &&
  (media.redactionStatus === "not-required" || media.redactionStatus === "redacted");

export const getProjectById = (projectId: RecordId) => projects.find((project) => project.id === projectId);

export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug);

export const getPublicProjects = () => [...projects].sort((firstProject, secondProject) => firstProject.order - secondProject.order);

export const getProjectsByIds = (projectIds: RecordId[]) => {
  const projectById = new Map(projects.map((project) => [project.id, project]));
  return projectIds.flatMap((projectId) => {
    const project = projectById.get(projectId);
    return project ? [project] : [];
  });
};

export const getProjectsBySpecialization = (specializationId: RecordId) =>
  projects.filter((project) => project.specializationIds.value?.includes(specializationId));

export const getRelatedProjects = (project: Project, limit = 3) => {
  const specializationIds = new Set(project.specializationIds.value ?? []);

  return getPublicProjects()
    .filter((candidate) => candidate.id !== project.id && getProjectReadiness(candidate) !== "blocked")
    .map((candidate) => ({
      project: candidate,
      score:
        (candidate.specializationIds.value?.some((specializationId) => specializationIds.has(specializationId)) ? 2 : 0) +
        (candidate.type === project.type ? 1 : 0),
    }))
    .sort((firstCandidate, secondCandidate) => secondCandidate.score - firstCandidate.score || firstCandidate.project.order - secondCandidate.project.order)
    .slice(0, limit)
    .map(({ project: relatedProject }) => relatedProject);
};

export const isProjectEvidencePublic = <T>(field: ProjectEvidenceField<T>) =>
  field.verificationStatus === "confirmed" && field.value !== undefined;

export const getSafeProjectMedia = (project: Project, policy: ProjectMediaPolicy = "existing-preview") =>
  project.mediaItems.filter((media) =>
    policy === "strict-publication" ? isStrictlyPublicationSafe(media) : !hasKnownMediaBlocker(media),
  );

export const getProjectReadiness = (project: Project): CaseStudyReadiness => {
  const projectBlocked =
    project.publicationPermission === "prohibited" ||
    project.publicationPermission === "internal-only" ||
    project.confidentiality === "confidential" ||
    project.mediaItems.some(hasKnownMediaBlocker);

  if (projectBlocked) return "blocked";

  const requiredEvidence = [project.problem, project.contribution, project.solution, project.implementation];
  const hasRequiredEvidence = requiredEvidence.every(hasDocumentedValue);
  const publicationReviewed =
    (project.publicationPermission === "approved" || project.publicationPermission === "anonymized") &&
    (project.confidentiality === "public" || project.confidentiality === "sanitized");
  const mediaReady = project.mediaItems.length === 0 || project.mediaItems.every(isStrictlyPublicationSafe);

  if (hasRequiredEvidence && publicationReviewed && mediaReady) return "ready";

  const documentedEvidenceCount = requiredEvidence.filter(hasAnyValue).length;
  return documentedEvidenceCount >= 2 ? "partial" : "preview-only";
};

export const getProjectReviewIssues = (project: Project): ProjectReviewIssue[] => {
  const issues: ProjectReviewIssue[] = [];
  const checklistLabels: Record<keyof Project["reviewChecklist"], string> = {
    context: "Business or operational context",
    problem: "Problem statement",
    contribution: "Marvin's exact contribution",
    technology: "Technology details",
    implementation: "Implementation details",
    outcome: "Qualitative outcomes",
    metrics: "Metric verification",
    clientDisclosure: "Client disclosure decision",
    mediaPermission: "Media publication permission",
    mediaSanitization: "Media sanitization review",
  };

  Object.entries(project.reviewChecklist).forEach(([key, status]) => {
    if (status === "missing" || status === "unverified") {
      issues.push({
        code: `missing-${key}`,
        severity: status === "missing" ? "missing" : "review",
        message: `${checklistLabels[key as keyof Project["reviewChecklist"]]} is ${status}.`,
      });
    }
  });

  project.mediaItems.forEach((media) => {
    if (hasKnownMediaBlocker(media)) {
      issues.push({ code: `blocked-media-${media.id}`, severity: "blocking", message: `${media.alt} has a known publication blocker.` });
    } else if (!isStrictlyPublicationSafe(media)) {
      issues.push({ code: `review-media-${media.id}`, severity: "review", message: `${media.alt} requires permission and sanitization review.` });
    }
  });

  return issues;
};

export const isProjectPubliclyPresentable = (project: Project) => {
  const readiness = getProjectReadiness(project);
  return (
    (readiness === "ready" || readiness === "partial") &&
    project.mediaItems.every(isStrictlyPublicationSafe)
  );
};

export const warnForProjectReviewIssues = (project: Project) => {
  if (!import.meta.env.DEV) return;

  const issues = getProjectReviewIssues(project);
  if (issues.length > 0) console.warn(`[project-review:${project.id}]`, issues);
};
