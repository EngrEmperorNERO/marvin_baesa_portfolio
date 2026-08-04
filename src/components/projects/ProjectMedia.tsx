import { Play } from "lucide-react";
import { useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import type { ProjectMediaItem } from "@/types/portfolio";

interface ProjectMediaProps {
  media: ProjectMediaItem;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  allowMotionPlayback?: boolean;
}

const ProjectMedia = ({
  media,
  className,
  imageClassName,
  priority = false,
  allowMotionPlayback = false,
}: ProjectMediaProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);

  const motionUnavailable = media.type === "gif" && (prefersReducedMotion || !allowMotionPlayback);
  const motionWaiting = media.type === "gif" && allowMotionPlayback && !prefersReducedMotion && !isPlaying;

  return (
    <div className={cn("flex items-center justify-center overflow-hidden bg-secondary/45", className)}>
      {motionUnavailable ? (
        <p className="flex min-h-44 items-center justify-center px-6 text-center text-sm text-muted-foreground">
          {prefersReducedMotion
            ? "Motion preview paused because reduced motion is enabled."
            : "Motion preview is available on the project page."}
        </p>
      ) : motionWaiting ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="flex min-h-44 w-full flex-col items-center justify-center gap-3 px-6 text-center text-sm font-medium text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          aria-label={`Play motion preview: ${media.alt}`}
        >
          <span className="flex h-11 w-11 items-center justify-center border border-primary/30 bg-accent">
            <Play className="h-5 w-5" aria-hidden="true" />
          </span>
          Play motion preview
        </button>
      ) : (
        <img
          src={media.src}
          alt={media.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "low"}
          className={cn("h-auto w-full object-contain", imageClassName)}
        />
      )}
    </div>
  );
};

export default ProjectMedia;
