import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import ProjectMedia from "@/components/projects/ProjectMedia";
import { getProjectPublicLabel, getProjectSpecializationLabels, getProjectTypeLabel } from "@/data/project-page";
import { getProjectReadiness, getSafeProjectMedia, isProjectEvidencePublic } from "@/lib/projects";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
}

const ProjectCard = ({ project, headingLevel = "h2" }: ProjectCardProps) => {
  const readiness = getProjectReadiness(project);
  const primaryMedia = getSafeProjectMedia(project).find((media) => media.role === "primary");
  const specializations = getProjectSpecializationLabels(project);
  const Heading = headingLevel;

  return (
    <article className="border-t border-[hsl(var(--border-strong))] pt-5">
      <Link to={`/projects/${project.slug}`} className="group flex h-full min-h-11 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
        {primaryMedia ? (
          <ProjectMedia media={primaryMedia} imageClassName="aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.01]" />
        ) : (
          <div className="flex aspect-[16/10] items-center justify-center border border-border bg-secondary/35 px-6 text-center text-sm text-muted-foreground">
            Project media is not currently available.
          </div>
        )}

        <div className="flex flex-1 items-start justify-between gap-5 py-5">
          <div>
            <p className="type-metadata text-primary">{getProjectPublicLabel(project, readiness)}</p>
            <Heading className="mt-2 text-xl font-semibold leading-snug text-foreground group-hover:text-primary">{project.title}</Heading>
            <p className="mt-2 text-sm text-muted-foreground">{getProjectTypeLabel(project)}</p>
            {specializations.length > 0 && (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {specializations.map((specialization) => specialization.label).join(" · ")}
              </p>
            )}
            {isProjectEvidencePublic(project.shortDescription) && (
              <p className="mt-4 max-w-reading text-sm leading-relaxed text-muted-foreground">{project.shortDescription.value}</p>
            )}
          </div>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-faint transition-colors group-hover:text-primary" aria-hidden="true" />
        </div>
      </Link>
    </article>
  );
};

export default ProjectCard;
