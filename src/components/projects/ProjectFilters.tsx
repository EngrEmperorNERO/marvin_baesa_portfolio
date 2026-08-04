import { projectPage, type ProjectFilterId } from "@/data/project-page";
import { cn } from "@/lib/utils";

interface ProjectFiltersProps {
  selectedFilter: ProjectFilterId;
  onFilterChange: (filter: ProjectFilterId) => void;
}

const ProjectFilters = ({ selectedFilter, onFilterChange }: ProjectFiltersProps) => (
  <div aria-label="Filter projects by specialization" className="flex gap-2 overflow-x-auto pb-2" role="group">
    {projectPage.filters.map((filter) => (
      <button
        key={filter.id}
        type="button"
        aria-pressed={selectedFilter === filter.id}
        onClick={() => onFilterChange(filter.id)}
        className={cn(
          "min-h-11 shrink-0 border px-4 py-2 text-sm font-medium transition-colors",
          selectedFilter === filter.id
            ? "border-primary bg-accent text-foreground"
            : "border-border bg-background text-muted-foreground hover:border-[hsl(var(--border-strong))] hover:text-foreground",
        )}
      >
        {filter.label}
      </button>
    ))}
  </div>
);

export default ProjectFilters;
