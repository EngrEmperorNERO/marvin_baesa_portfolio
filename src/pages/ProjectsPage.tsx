import PageContainer from "@/components/layout/PageContainer";
import PageShell from "@/components/layout/PageShell";
import ProjectIndex from "@/components/projects/ProjectIndex";
import { projectPage } from "@/data/project-page";
import { useDocumentMetadata } from "@/hooks/useDocumentMetadata";

const ProjectsPage = () => {
  useDocumentMetadata({
    title: projectPage.index.seoTitle,
    description: projectPage.index.seoDescription,
    canonicalPath: "/projects",
  });

  return (
    <PageShell>
      <header className="pb-12 pt-28 lg:pb-16 lg:pt-36">
        <PageContainer>
          <div className="editorial-grid">
            <div className="col-span-4 md:col-span-8 lg:col-span-9">
              <p className="type-metadata text-primary">{projectPage.index.eyebrow}</p>
              <h1 id="project-library-heading" className="page-title mt-4 max-w-[18ch]">{projectPage.index.title}</h1>
              <p className="body-large mt-6 max-w-reading text-muted-foreground">{projectPage.index.summary}</p>
            </div>
          </div>
        </PageContainer>
      </header>
      <ProjectIndex />
    </PageShell>
  );
};

export default ProjectsPage;
