import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import { projectPage, getProjectPublicLabel, getProjectSpecializationLabels, getProjectTypeLabel } from "@/data/project-page";
import { getProjectReadiness, isProjectEvidencePublic } from "@/lib/projects";
import type { Project } from "@/types/portfolio";

interface ProjectHeaderProps {
  project: Project;
}

const ProjectHeader = ({ project }: ProjectHeaderProps) => {
  const readiness = getProjectReadiness(project);
  const specializations = getProjectSpecializationLabels(project);
  const metadata = [
    getProjectTypeLabel(project),
    ...(isProjectEvidencePublic(project.dateLabel) ? [project.dateLabel.value] : []),
    ...(isProjectEvidencePublic(project.status) && project.status.value !== "unknown" ? [project.status.value] : []),
  ];

  return (
    <header className="border-b border-border pb-14 pt-28 lg:pb-20 lg:pt-36">
      <PageContainer>
        <Link to="/projects" className="text-link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {projectPage.detail.backLabel}
        </Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="type-metadata text-primary">{getProjectPublicLabel(project, readiness)}</p>
            <h1 className="page-title mt-4 max-w-[18ch]">{project.title}</h1>
          </div>
          <div className="border-t border-[hsl(var(--border-strong))] pt-5 lg:col-span-4">
            <p className="type-metadata-mono text-faint">Project context</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{metadata.join(" · ")}</p>
            {specializations.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                {specializations.map((specialization) => (
                  <Link key={specialization.id} to={specialization.href} className="text-link min-h-11 py-2 text-sm font-medium text-primary">
                    {specialization.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </header>
  );
};

export default ProjectHeader;
