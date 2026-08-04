import PageContainer from "@/components/layout/PageContainer";
import { isProjectEvidencePublic } from "@/lib/projects";
import type { Project } from "@/types/portfolio";

interface ProjectOverviewProps {
  project: Project;
}

const ProjectOverview = ({ project }: ProjectOverviewProps) => {
  const hasDescription = isProjectEvidencePublic(project.shortDescription);
  const hasIndustry = isProjectEvidencePublic(project.industry);

  if (!hasDescription && !hasIndustry) return null;

  return (
    <section className="section-padding-compact border-y border-border">
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="type-metadata text-primary">Project overview</p>
            {hasIndustry && <p className="mt-4 text-sm text-muted-foreground">Industry: {project.industry.value}</p>}
          </div>
          {hasDescription && <p className="body-large max-w-reading lg:col-span-8">{project.shortDescription.value}</p>}
        </div>
      </PageContainer>
    </section>
  );
};

export default ProjectOverview;
