import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import type { ProjectMediaItem } from "@/types/portfolio";

interface ProjectMediaProps {
  media: ProjectMediaItem;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

const ProjectMedia = ({ media, className, imageClassName, priority = false }: ProjectMediaProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={cn("flex items-center justify-center overflow-hidden bg-secondary/45", className)}>
      {media.type === "gif" && prefersReducedMotion ? (
        <p className="flex min-h-44 items-center justify-center px-6 text-center text-sm text-muted-foreground">
          Motion preview paused because reduced motion is enabled.
        </p>
      ) : (
        <img
          src={media.src}
          alt={media.alt}
          loading={priority ? "eager" : "lazy"}
          className={cn("h-auto w-full object-contain", imageClassName)}
        />
      )}
    </div>
  );
};

export default ProjectMedia;
