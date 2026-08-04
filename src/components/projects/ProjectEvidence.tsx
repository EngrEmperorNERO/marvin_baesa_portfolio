import type { ReactNode } from "react";

import PageContainer from "@/components/layout/PageContainer";
import { skills } from "@/data/skills";
import { isProjectEvidencePublic } from "@/lib/projects";
import type { Project } from "@/types/portfolio";

interface ProjectEvidenceProps {
  project: Project;
}

const EvidenceSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-border py-10 lg:py-14">
    <div className="grid gap-6 lg:grid-cols-12">
      <h2 className="type-subsection lg:col-span-4">{title}</h2>
      <div className="max-w-reading space-y-4 leading-relaxed text-muted-foreground lg:col-span-8">{children}</div>
    </div>
  </section>
);

const TextList = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((item) => <li key={item} className="border-l-2 border-primary/35 pl-4">{item}</li>)}
  </ul>
);

const ProjectEvidence = ({ project }: ProjectEvidenceProps) => {
  const skillById = new Map(skills.map((skill) => [skill.id, skill]));
  const technologyNames = isProjectEvidencePublic(project.technologySkillIds)
    ? project.technologySkillIds.value.flatMap((skillId) => {
        const skill = skillById.get(skillId);
        return skill ? [skill.name] : [];
      })
    : [];
  const publishableMetrics = project.quantitativeOutcomes.filter((metric) => metric.verification !== "unverified");
  const showClientContext =
    isProjectEvidencePublic(project.clientContext) &&
    project.clientDisclosure !== "undisclosed";
  const anonymizationNotice =
    project.clientDisclosure === "anonymized" || project.publicationPermission === "anonymized"
      ? "Identifying client or company details are intentionally omitted."
      : project.confidentiality === "sanitized"
        ? "The information presented here has been reviewed in sanitized form."
        : null;

  const hasAnyEvidence =
    showClientContext ||
    isProjectEvidencePublic(project.problem) ||
    isProjectEvidencePublic(project.affectedUsers) ||
    isProjectEvidencePublic(project.role) ||
    isProjectEvidencePublic(project.teamContext) ||
    isProjectEvidencePublic(project.contribution) ||
    isProjectEvidencePublic(project.solution) ||
    isProjectEvidencePublic(project.implementation) ||
    technologyNames.length > 0 ||
    isProjectEvidencePublic(project.qualitativeOutcomes) ||
    publishableMetrics.length > 0 ||
    isProjectEvidencePublic(project.limitations) ||
    isProjectEvidencePublic(project.lessons) ||
    anonymizationNotice !== null;

  if (!hasAnyEvidence) return null;

  return (
    <div className="pb-10 lg:pb-16">
      <PageContainer>
        {showClientContext && <EvidenceSection title="Context"><p>{project.clientContext.value}</p></EvidenceSection>}
        {isProjectEvidencePublic(project.problem) && <EvidenceSection title="Problem"><p>{project.problem.value}</p></EvidenceSection>}
        {isProjectEvidencePublic(project.affectedUsers) && <EvidenceSection title="Affected users"><TextList items={project.affectedUsers.value} /></EvidenceSection>}
        {isProjectEvidencePublic(project.role) && <EvidenceSection title="Marvin's role"><p>{project.role.value}</p></EvidenceSection>}
        {isProjectEvidencePublic(project.teamContext) && <EvidenceSection title="Team context"><p>{project.teamContext.value}</p></EvidenceSection>}
        {isProjectEvidencePublic(project.contribution) && <EvidenceSection title="Contribution"><TextList items={project.contribution.value} /></EvidenceSection>}
        {isProjectEvidencePublic(project.solution) && <EvidenceSection title="Solution"><p>{project.solution.value}</p></EvidenceSection>}
        {isProjectEvidencePublic(project.implementation) && <EvidenceSection title="Implementation"><TextList items={project.implementation.value} /></EvidenceSection>}
        {technologyNames.length > 0 && <EvidenceSection title="Technologies"><TextList items={technologyNames} /></EvidenceSection>}
        {(isProjectEvidencePublic(project.qualitativeOutcomes) || publishableMetrics.length > 0) && (
          <EvidenceSection title="Outcomes">
            {isProjectEvidencePublic(project.qualitativeOutcomes) && <TextList items={project.qualitativeOutcomes.value} />}
            {publishableMetrics.map((metric) => (
              <div key={metric.id} className="border-t border-border pt-4">
                <p className="font-medium text-foreground">{metric.label}: {metric.value}</p>
                {metric.verification !== "verified" && <p className="type-metadata mt-2 text-faint">{metric.verification} result</p>}
              </div>
            ))}
          </EvidenceSection>
        )}
        {isProjectEvidencePublic(project.limitations) && <EvidenceSection title="Limitations"><TextList items={project.limitations.value} /></EvidenceSection>}
        {isProjectEvidencePublic(project.lessons) && <EvidenceSection title="Lessons"><TextList items={project.lessons.value} /></EvidenceSection>}
        {anonymizationNotice && <EvidenceSection title="Publication context"><p>{anonymizationNotice}</p></EvidenceSection>}
      </PageContainer>
    </div>
  );
};

export default ProjectEvidence;
