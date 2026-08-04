import { useMemo, useState } from "react";

import PageContainer from "@/components/layout/PageContainer";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectFilters from "@/components/projects/ProjectFilters";
import { projectMatchesFilter, type ProjectFilterId } from "@/data/project-page";
import { getPublicProjects } from "@/lib/projects";

const ProjectIndex = () => {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilterId>("all");
  const filteredProjects = useMemo(
    () => getPublicProjects().filter((project) => projectMatchesFilter(project, selectedFilter)),
    [selectedFilter],
  );

  return (
    <section className="pb-20 lg:pb-28" aria-labelledby="project-library-heading">
      <PageContainer>
        <div className="border-y border-border py-5">
          <ProjectFilters selectedFilter={selectedFilter} onFilterChange={setSelectedFilter} />
        </div>
        <p className="type-metadata-mono mt-8 text-faint" aria-live="polite">
          {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
        </p>
        <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </PageContainer>
    </section>
  );
};

export default ProjectIndex;
