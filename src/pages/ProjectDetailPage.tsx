import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import PageShell from "@/components/layout/PageShell";
import ProjectEvidence from "@/components/projects/ProjectEvidence";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectHeader from "@/components/projects/ProjectHeader";
import ProjectOverview from "@/components/projects/ProjectOverview";
import ProjectReviewNotice from "@/components/projects/ProjectReviewNotice";
import RelatedProjects from "@/components/projects/RelatedProjects";
import { Button } from "@/components/ui/button";
import { getProjectMetadataDescription, projectPage } from "@/data/project-page";
import { profile } from "@/data/profile";
import { useDocumentMetadata } from "@/hooks/useDocumentMetadata";
import { getProjectBySlug, getProjectReadiness } from "@/lib/projects";
import NotFound from "@/pages/NotFound";
import type { Project } from "@/types/portfolio";

const ProjectDetailContent = ({ project }: { project: Project }) => {
  const readiness = getProjectReadiness(project);

  useDocumentMetadata({
    title: `${project.title} | Marvin Baesa`,
    description: getProjectMetadataDescription(project),
    canonicalPath: `/projects/${project.slug}`,
    noIndex: readiness === "blocked",
    type: "article",
  });

  return (
    <PageShell>
      <ProjectHeader project={project} />
      <ProjectReviewNotice readiness={readiness} />
      <ProjectGallery project={project} />
      <ProjectOverview project={project} />
      <ProjectEvidence project={project} />
      <RelatedProjects project={project} />
      <section className="section-padding border-t border-border" id="contact">
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="type-metadata text-primary">{projectPage.detail.contactEyebrow}</p>
              <h2 className="section-title mt-3 max-w-[20ch]">{projectPage.detail.contactTitle}</h2>
              <p className="section-subtitle max-w-reading">{projectPage.detail.contactSummary}</p>
            </div>
            <div className="flex items-end lg:col-span-4 lg:justify-end">
              <Button asChild size="lg">
                <a href={`mailto:${profile.email}`}>{projectPage.detail.contactLabel}<ArrowRight aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
          <Link to="/projects" className="text-link mt-10 inline-flex min-h-11 items-center text-sm font-medium text-primary">Return to project library</Link>
        </PageContainer>
      </section>
    </PageShell>
  );
};

const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug ?? "");

  return project ? <ProjectDetailContent project={project} /> : <NotFound />;
};

export default ProjectDetailPage;
