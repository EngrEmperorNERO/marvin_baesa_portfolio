import { useState } from "react";
import { Calendar, Building2, ChevronDown, LayoutGrid, GitCommitHorizontal } from "lucide-react";

import { experiences } from "@/data/experience";


const ExperienceSection = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'timeline' | 'tile'>('timeline');

  return (
    <section id="experience" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title fade-in-up">Work Experience</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            Over 6 years of hands-on experience delivering analytics, automation, and systems solutions.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-8 fade-in-up">
          <div className="inline-flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewMode('timeline')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                viewMode === 'timeline'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <GitCommitHorizontal className="w-4 h-4" />
              Timeline View
            </button>
            <button
              onClick={() => setViewMode('tile')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                viewMode === 'tile'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Tile View
            </button>
          </div>
        </div>

        {/* Timeline View */}
        {viewMode === 'timeline' && (
          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2"></div>
            
            <div className="space-y-8 stagger-children">
              {experiences.map((exp, index) => (
                <div 
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  onMouseEnter={() => setExpandedIndex(index)}
                  onMouseLeave={() => setExpandedIndex(null)}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full md:-translate-x-1/2 mt-6 z-10 ring-4 ring-background"></div>
                  
                  {/* Content card */}
                  <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}>
                    <div 
                      className={`bg-card rounded-lg border transition-all duration-300 cursor-pointer overflow-hidden ${
                        expandedIndex === index 
                          ? 'border-primary shadow-lg scale-[1.02]' 
                          : 'border-border hover:border-primary/30 hover:shadow-md'
                      }`}
                    >
                      {/* Header - Always visible */}
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold text-foreground mb-2 leading-tight">{exp.title}</h3>
                            <div className="flex items-center gap-2 text-muted-foreground mb-2">
                              <Building2 className="w-4 h-4 flex-shrink-0" />
                              <span className="text-sm font-medium">{exp.company}</span>
                            </div>
                            <div className="flex items-center gap-2 text-primary">
                              <Calendar className="w-4 h-4 flex-shrink-0" />
                              <span className="text-sm font-medium">{exp.period}</span>
                            </div>
                          </div>
                          <ChevronDown 
                            className={`w-5 h-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 ${
                              expandedIndex === index ? 'rotate-180' : ''
                            }`} 
                          />
                        </div>
                      </div>

                      {/* Expandable content */}
                      <div 
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          expandedIndex === index ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="px-5 pb-5 border-t border-border pt-4">
                          <ul className="space-y-2">
                            {exp.highlights.map((highlight, hIndex) => (
                              <li key={hIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0"></span>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tile View */}
        {viewMode === 'tile' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {experiences.map((exp, index) => (
              <div 
                key={exp.id}
                className="bg-card rounded-lg border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden group hover:scale-[1.02]"
                style={{ animation: `fadeIn 0.3s ease-out ${index * 0.05}s both` }}
                onMouseEnter={() => setExpandedIndex(index)}
                onMouseLeave={() => setExpandedIndex(null)}
              >
                {/* Card Header */}
                <div className="p-4">
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="text-xs font-medium">{exp.period}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-2 leading-tight line-clamp-2">{exp.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="text-xs font-medium">{exp.company}</span>
                  </div>
                </div>

                {/* Expandable content on hover */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    expandedIndex === index ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-4 pb-4 border-t border-border pt-3">
                    <ul className="space-y-1.5">
                      {exp.highlights.slice(0, 4).map((highlight, hIndex) => (
                        <li key={hIndex} className="text-xs text-muted-foreground flex items-start gap-1.5">
                          <span className="w-1 h-1 bg-primary rounded-full mt-1.5 flex-shrink-0"></span>
                          <span className="line-clamp-2">{highlight}</span>
                        </li>
                      ))}
                      {exp.highlights.length > 4 && (
                        <li className="text-xs text-primary font-medium">
                          +{exp.highlights.length - 4} more...
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection;
