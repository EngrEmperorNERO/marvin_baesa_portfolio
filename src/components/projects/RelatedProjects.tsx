import PageContainer from "@/components/layout/PageContainer";
import ProjectCard from "@/components/projects/ProjectCard";
import { projectPage } from "@/data/project-page";
import { getRelatedProjects } from "@/lib/projects";
import type { Project } from "@/types/portfolio";

interface RelatedProjectsProps {
  project: Project;
}

const RelatedProjects = ({ project }: RelatedProjectsProps) => {
  const relatedProjects = getRelatedProjects(project);

  if (relatedProjects.length === 0) return null;

  return (
    <section className="section-padding bg-secondary/35">
      <PageContainer>
        <div className="max-w-reading">
          <p className="type-metadata text-primary">Continue exploring</p>
          <h2 className="section-title mt-3">{projectPage.detail.relatedTitle}</h2>
          <p className="section-subtitle">{projectPage.detail.relatedDescription}</p>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {relatedProjects.map((relatedProject) => <ProjectCard key={relatedProject.id} project={relatedProject} headingLevel="h3" />)}
        </div>
      </PageContainer>
    </section>
  );
};

export default RelatedProjects;
