import { Maximize2 } from "lucide-react";
import { useState } from "react";

import SectionHeader from "@/components/common/SectionHeader";
import EditorialGrid from "@/components/layout/EditorialGrid";
import PageContainer from "@/components/layout/PageContainer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { homepage } from "@/data/homepage";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { HomepageProjectSelection } from "@/types/homepage";
import type { Project } from "@/types/portfolio";

interface SelectedProject {
  selection: HomepageProjectSelection;
  project: Project;
}

const FeaturedWork = () => {
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const selectedProjects = homepage.work.projects.flatMap((selection) => {
    const project = projectById.get(selection.projectId);
    return project ? [{ selection, project }] : [];
  });

  return (
    <section id="work" className="section-padding">
      <span id="projects" className="block scroll-mt-24" aria-hidden="true" />
      <PageContainer>
        <SectionHeader
          label={homepage.work.section.label}
          title={homepage.work.section.title}
          description={homepage.work.section.description}
          className="mb-12 lg:mb-16"
        />

        <EditorialGrid>
          {selectedProjects.map(({ selection, project }, index) => (
            <article
              key={selection.id}
              className={index === 0 ? "col-span-4 md:col-span-8 lg:col-span-7" : index === 1 ? "col-span-4 lg:col-span-5" : "col-span-4"}
            >
              <button
                type="button"
                onClick={() => setSelectedProject({ selection, project })}
                className="group flex h-full w-full flex-col border-t border-[hsl(var(--border-strong))] pt-5 text-left"
                aria-label={`Open ${project.title} project preview`}
              >
                <div className="flex w-full items-center justify-center overflow-hidden bg-secondary/45">
                  {prefersReducedMotion && project.primaryMedia.toLowerCase().includes(".gif") ? (
                    <div className="flex aspect-[16/10] w-full items-center justify-center border border-border px-6 text-center text-sm text-muted-foreground">
                      {homepage.work.reducedMotionMessage}
                    </div>
                  ) : (
                    <img
                      src={project.primaryMedia}
                      alt={selection.mediaAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  )}
                </div>
                <div className="flex w-full items-start justify-between gap-5 py-5">
                  <div>
                    <p className="type-metadata text-primary">{selection.label}</p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug text-foreground">{project.title}</h3>
                  </div>
                  <Maximize2 className="mt-1 h-5 w-5 shrink-0 text-faint" aria-hidden="true" />
                </div>
              </button>
            </article>
          ))}
        </EditorialGrid>
      </PageContainer>

      <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-h-[90vh] w-[min(94vw,72rem)] max-w-none overflow-hidden rounded-sm p-0">
          <DialogHeader className="border-b border-border p-5 pr-16">
            <p className="type-metadata text-primary">{selectedProject?.selection.label}</p>
            <DialogTitle className="text-xl leading-tight">{selectedProject?.project.title}</DialogTitle>
            <DialogDescription>{homepage.work.section.description}</DialogDescription>
          </DialogHeader>
          <div className="max-h-[72vh] overflow-y-auto p-4 sm:p-6">
            {selectedProject?.project.screenshots?.length ? (
              <div className="space-y-5">
                {selectedProject.project.screenshots.map((screenshot, index) => (
                  <img
                    key={screenshot}
                    src={screenshot}
                    alt={`${selectedProject.selection.mediaAlt}, screen ${index + 1}`}
                    loading="lazy"
                    className="h-auto w-full border border-border object-contain"
                  />
                ))}
              </div>
            ) : selectedProject && prefersReducedMotion && selectedProject.project.primaryMedia.toLowerCase().includes(".gif") ? (
              <p className="py-16 text-center text-muted-foreground">{homepage.work.reducedMotionMessage}</p>
            ) : (
              <img
                src={selectedProject?.project.primaryMedia}
                alt={selectedProject?.selection.mediaAlt}
                loading="lazy"
                className="mx-auto h-auto max-h-[66vh] w-full object-contain"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default FeaturedWork;
