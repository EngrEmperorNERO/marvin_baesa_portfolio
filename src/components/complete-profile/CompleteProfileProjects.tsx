import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import ProjectCard from "@/components/projects/ProjectCard";
import SectionHeader from "@/components/common/SectionHeader";
import { completeProfilePage } from "@/data/complete-profile";
import { getProjectsByIds } from "@/lib/projects";

const CompleteProfileProjects = () => {
  const selectedProjects = getProjectsByIds([...completeProfilePage.projects.selectedProjectIds]);

  return (
    <section id="projects" className="scroll-mt-32 section-padding bg-secondary/35">
      <PageContainer>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader label={completeProfilePage.projects.label} title={completeProfilePage.projects.title} description={completeProfilePage.projects.description} />
          <Link to="/projects" className="text-link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary">
            {completeProfilePage.projects.libraryLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {selectedProjects.map((project) => <ProjectCard key={project.id} project={project} headingLevel="h3" />)}
        </div>
      </PageContainer>
    </section>
  );
};

export default CompleteProfileProjects;
