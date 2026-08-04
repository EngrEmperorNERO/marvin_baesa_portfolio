import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projectGroups, projects } from "@/data/projects";
import { getSafeProjectMedia } from "@/lib/projects";


const ProjectsSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);

  const dashboardCount = projects.filter((project) => project.type === "dashboard").length;
  const automationCount = projects.filter((project) => project.type === "automation").length;
  const webAppCount = projects.filter((project) => project.type === "webapp").length;
  const selectedMedia = selectedProject ? getSafeProjectMedia(selectedProject) : [];
  const selectedScreenshots = selectedMedia.filter((media) => media.role === "screenshot");
  const selectedPrimaryMedia = selectedMedia.find((media) => media.role === "primary");

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="fade-in-up text-center">
          <h2 className="section-title mb-4">Portfolio</h2>
          <p className="section-subtitle mb-12 mx-auto">
            Showcasing My Work: Data, Insights, and Automation
          </p>
        </div>

        <div
          className="max-w-4xl mx-auto mb-8 cursor-pointer fade-in-up"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="bg-card p-6 rounded-lg border border-border hover:border-primary/30 transition-all duration-300 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Click to {isExpanded ? "collapse" : "explore all"} projects
              </h3>
              <p className="text-sm text-muted-foreground">
                {projects.length} projects • {dashboardCount} Dashboards • {automationCount} Automations • {webAppCount} Web Applications
              </p>
            </div>
            <ChevronDown
              className={`w-6 h-6 text-primary transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            isExpanded ? "max-h-[10000px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {projectGroups.map((group) => {
            const items = projects.filter((project) => project.type === group.key);

            return (
              <div key={group.key} className="mb-12 last:mb-0">
                <div className="mb-6 border-l-4 border-primary pl-4">
                  <h3 className="text-2xl font-bold text-foreground">{group.heading}</h3>
                  <p className="text-sm text-muted-foreground">
                    {group.subtitle} • {items.length} projects
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {items.map((project, index) => {
                    const primaryMedia = getSafeProjectMedia(project).find((media) => media.role === "primary");

                    return (
                      <div
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        className="group relative overflow-hidden rounded-xl bg-card border border-border shadow-sm cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 hover:-translate-y-1"
                        style={{
                          animation: isExpanded ? `fadeIn 0.3s ease-out ${index * 0.05}s both` : "none",
                        }}
                      >
                        <div className="aspect-square overflow-hidden bg-muted flex items-center justify-center">
                          {primaryMedia ? (
                            <img
                              src={primaryMedia.src}
                              alt={project.title}
                              loading="lazy"
                              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <p className="px-4 text-center text-sm text-muted-foreground">Media preview unavailable</p>
                          )}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <h3 className="text-white font-medium text-sm leading-tight">
                            {project.title}
                          </h3>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Modal for expanded view */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-5xl w-[95vw] max-h-[90vh] p-0 overflow-hidden">
          <DialogHeader className="p-4 pb-0">
            <DialogTitle className="text-lg font-semibold pr-8">
              {selectedProject?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="p-4 pt-2 overflow-auto max-h-[80vh]">
            {selectedScreenshots.length > 0 ? (
              <div className="flex flex-col gap-4">
                {selectedScreenshots.map((media, index) => (
                  <div key={media.id} className="bg-muted rounded-lg overflow-hidden">
                    <img
                      src={media.src}
                      alt={`${selectedProject?.title} screenshot ${index + 1}`}
                      loading="lazy"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            ) : selectedPrimaryMedia ? (
              <div className="bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                <img
                  src={selectedPrimaryMedia.src}
                  alt={selectedProject?.title}
                  loading="lazy"
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>
            ) : (
              <p className="py-16 text-center text-muted-foreground">Media preview unavailable</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
