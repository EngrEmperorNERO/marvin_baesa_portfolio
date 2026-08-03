import { Building2, Calendar } from "lucide-react";
import type { Experience } from "@/types/portfolio";

interface ProfileExperienceProps {
  selectedExperiences: Experience[];
}

const ProfileExperience = ({ selectedExperiences }: ProfileExperienceProps) => (
  <section className="section-padding">
    <div className="section-container">
      <div className="max-w-3xl mb-12">
        <h2 className="section-title">Relevant Experience</h2>
        <p className="section-subtitle">Selected roles and engagements connected to this specialization.</p>
      </div>
      <div className="space-y-8 max-w-5xl">
        {selectedExperiences.map((experience) => (
          <article key={experience.id} className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-5 border-t border-border pt-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">{experience.title}</h3>
              <p className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Building2 className="w-4 h-4" />
                {experience.company}
              </p>
              <p className="flex items-center gap-2 text-sm text-primary">
                <Calendar className="w-4 h-4" />
                {experience.period}
              </p>
            </div>
            <ul className="space-y-2">
              {experience.highlights.slice(0, 4).map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ProfileExperience;
