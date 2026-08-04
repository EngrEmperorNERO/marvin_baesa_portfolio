import { ArrowUpRight, Maximize2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import SectionHeader from "@/components/common/SectionHeader";
import EditorialGrid from "@/components/layout/EditorialGrid";
import PageContainer from "@/components/layout/PageContainer";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { profileInterfaceCopy } from "@/data/profiles";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getSafeProjectMedia } from "@/lib/projects";
import type { ProfileProjectSelection, SpecializationProfile } from "@/types/profile";
import type { Project } from "@/types/portfolio";

interface ProfileProjectsProps {
  specializationProfile: SpecializationProfile;
}

interface SelectedProject {
  selection: ProfileProjectSelection;
  project: Project;
}

const ProfileProjects = ({ specializationProfile }: ProfileProjectsProps) => {
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const copy = specializationProfile.sectionCopy.projects;
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const selectedProjects = specializationProfile.projectSelections.flatMap((selection) => {
    const project = projectById.get(selection.projectId);
    const primaryMedia = project && getSafeProjectMedia(project).find((media) => media.role === "primary");
    return project && primaryMedia ? [{ selection, project, primaryMedia }] : [];
  });
  const selectedMedia = selectedProject ? getSafeProjectMedia(selectedProject.project) : [];
  const selectedScreenshots = selectedMedia.filter((media) => media.role === "screenshot");
  const selectedPrimaryMedia = selectedMedia.find((media) => media.role === "primary");

  const layoutClass = (index: number) => {
    if (specializationProfile.emphasis === "product") {
      return index === 0 ? "col-span-4 md:col-span-8 lg:col-span-8" : index === 1 ? "col-span-4 lg:col-span-4" : "col-span-4";
    }
    if (specializationProfile.emphasis === "workflow") return "col-span-4 md:col-span-4 lg:col-span-6";
    if (specializationProfile.emphasis === "advisory") return "col-span-4 md:col-span-4 lg:col-span-4";
    return index === 0 ? "col-span-4 md:col-span-8 lg:col-span-7" : index === 1 ? "col-span-4 lg:col-span-5" : "col-span-4";
  };

  return (
    <section className="section-padding bg-secondary/45">
      <PageContainer>
        <SectionHeader label={copy.label} title={copy.title} description={copy.description} className="mb-12 lg:mb-16" />
        <EditorialGrid>
          {selectedProjects.map(({ selection, project, primaryMedia }, index) => (
            <article key={selection.id} className={layoutClass(index)}>
              <div className="flex h-full flex-col border-t border-[hsl(var(--border-strong))] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject({ selection, project })}
                  className="group relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                  aria-label={`Open a quick media preview for ${project.title}`}
                >
                  <div className="flex w-full items-center justify-center overflow-hidden bg-background">
                  {prefersReducedMotion && primaryMedia.type === "gif" ? (
                    <div className="flex aspect-[16/10] w-full items-center justify-center border border-border px-6 text-center text-sm text-muted-foreground">
                      {profileInterfaceCopy.reducedMotionMessage}
                    </div>
                  ) : (
                    <img src={primaryMedia.src} alt={selection.mediaAlt} loading="lazy" className="aspect-[16/10] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]" />
                  )}
                  </div>
                  <span className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center border border-border bg-background/90 text-muted-foreground" aria-hidden="true">
                    <Maximize2 className="h-5 w-5" />
                  </span>
                </button>
                <div className="flex w-full items-start justify-between gap-5 py-5">
                  <div>
                    <p className="type-metadata text-primary">{selection.label}</p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug text-foreground">
                      <Link to={`/projects/${project.slug}`} className="text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">{project.title}</Link>
                    </h3>
                    <Link to={`/projects/${project.slug}`} className="text-link mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary">
                      View project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </EditorialGrid>
      </PageContainer>

      <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-h-[90vh] w-[min(94vw,72rem)] max-w-none overflow-hidden rounded-sm p-0">
          <DialogHeader className="border-b border-border p-5 pr-16">
            <p className="type-metadata text-primary">{selectedProject?.selection.label}</p>
            <DialogTitle className="text-xl leading-tight">{selectedProject?.project.title}</DialogTitle>
            <DialogDescription>{copy.description}</DialogDescription>
          </DialogHeader>
          <div className="max-h-[72vh] overflow-y-auto p-4 sm:p-6">
            {selectedScreenshots.length > 0 ? (
              <div className="space-y-5">
                {selectedScreenshots.map((screenshot, index) => (
                  <img key={screenshot.id} src={screenshot.src} alt={`${selectedProject?.selection.mediaAlt}, screen ${index + 1}`} loading="lazy" className="h-auto w-full border border-border object-contain" />
                ))}
              </div>
            ) : selectedProject && selectedPrimaryMedia?.type === "gif" && prefersReducedMotion ? (
              <p className="py-16 text-center text-muted-foreground">{profileInterfaceCopy.reducedMotionMessage}</p>
            ) : (
              <img src={selectedPrimaryMedia?.src} alt={selectedProject?.selection.mediaAlt} loading="lazy" className="mx-auto h-auto max-h-[66vh] w-full object-contain" />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProfileProjects;
