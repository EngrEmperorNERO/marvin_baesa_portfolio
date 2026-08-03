import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { featuredSkillIds, skillById, skillCategories } from "@/data/skills";

const ToolsSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="tools" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title fade-in-up">Relevant Skills</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            Proficiency across the modern data stack—from analysis to automation.
          </p>
        </div>

        {/* Clickable header to expand */}
        <div 
          className="max-w-4xl mx-auto mb-8 cursor-pointer fade-in-up"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="bg-card p-6 rounded-lg border border-border hover:border-primary/30 transition-all duration-300 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Click to {isExpanded ? 'collapse' : 'explore'} all skills</h3>
              <p className="text-sm text-muted-foreground">
                {skillCategories.length} categories • {skillCategories.reduce((acc, cat) => acc + cat.skillIds.length, 0)}+ tools and technologies
              </p>
            </div>
            <ChevronDown 
              className={`w-6 h-6 text-primary transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </div>
        </div>

        {/* Expandable skills grid */}
        <div 
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div 
                  key={index}
                  className="bg-card p-5 rounded-lg border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
                  style={{ 
                    animation: isExpanded ? `fadeIn 0.3s ease-out ${index * 0.05}s both` : 'none'
                  }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-sm">{category.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skillIds.map((skillId) => (
                      <span 
                        key={skillId}
                        className="px-3 py-1.5 bg-secondary text-xs text-secondary-foreground rounded-full transition-all duration-200 hover:bg-primary/10 hover:text-primary"
                      >
                        {skillById[skillId].name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Collapsed preview - show some skill pills */}
        {!isExpanded && (
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto fade-in-up">
            {featuredSkillIds.map((skillId) => (
              <span 
                key={skillId}
                className="px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full"
              >
                {skillById[skillId].name}
              </span>
            ))}
            <span className="px-4 py-2 bg-muted text-muted-foreground text-sm font-medium rounded-full">
              +{skillCategories.reduce((acc, cat) => acc + cat.skillIds.length, 0) - 10} more
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

export default ToolsSection;
