import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/common/SectionHeader";
import EditorialGrid from "@/components/layout/EditorialGrid";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/portfolio";

interface ProfileProjectsProps {
  selectedProjects: Project[];
}

const ProfileProjects = ({ selectedProjects }: ProfileProjectsProps) => (
  <section className="section-padding bg-secondary/30">
    <div className="section-container">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
        <SectionHeader
          title="Featured Projects"
          description="Selected proof of work relevant to this specialization."
        />
        <Button asChild variant="outline" className="gap-2 self-start md:self-auto">
          <Link to="/#projects">
            View full portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
      <EditorialGrid>
        {selectedProjects.map((project) => (
          <article key={project.id} className="col-span-4 bg-card border border-border rounded-lg overflow-hidden">
            <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
              <img src={project.primaryMedia} alt={project.title} loading="lazy" className="w-full h-full object-contain" />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-wide text-primary mb-2">{project.type}</p>
              <h3 className="font-semibold leading-snug">{project.title}</h3>
            </div>
          </article>
        ))}
      </EditorialGrid>
    </div>
  </section>
);

export default ProfileProjects;
