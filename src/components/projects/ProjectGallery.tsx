import PageContainer from "@/components/layout/PageContainer";
import ProjectMedia from "@/components/projects/ProjectMedia";
import { projectPage } from "@/data/project-page";
import { getSafeProjectMedia } from "@/lib/projects";
import type { Project } from "@/types/portfolio";

interface ProjectGalleryProps {
  project: Project;
}

const ProjectGallery = ({ project }: ProjectGalleryProps) => {
  const mediaItems = getSafeProjectMedia(project);

  return (
    <section className="section-padding-compact" aria-label="Project media">
      <PageContainer>
        {mediaItems.length > 0 ? (
          <div className="space-y-6">
            {mediaItems.map((media, index) => (
              <figure key={media.id} className="border border-border bg-secondary/25 p-3 sm:p-5">
                <ProjectMedia
                  media={media}
                  priority={index === 0 && media.type !== "gif"}
                  allowMotionPlayback={media.type === "gif"}
                  imageClassName="max-h-[75vh]"
                />
                {media.caption && <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{media.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <div className="border-y border-border py-12 text-center text-sm text-muted-foreground">
            {projectPage.detail.mediaUnavailable}
          </div>
        )}
      </PageContainer>
    </section>
  );
};

export default ProjectGallery;
