import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/portfolio";

interface ProfileProjectsProps {
  selectedProjects: Project[];
}

const ProfileProjects = ({ selectedProjects }: ProfileProjectsProps) => (
  <section className="section-padding bg-secondary/30">
    <div className="section-container">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
        <div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Selected proof of work relevant to this specialization.</p>
        </div>
        <Button asChild variant="outline" className="gap-2 self-start md:self-auto">
          <Link to="/#projects">
            View full portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedProjects.map((project) => (
          <article key={project.id} className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
              <img src={project.primaryMedia} alt={project.title} loading="lazy" className="w-full h-full object-contain" />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-wide text-primary mb-2">{project.type}</p>
              <h3 className="font-semibold leading-snug">{project.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ProfileProjects;
