import SectionHeader from "@/components/common/SectionHeader";
import EditorialGrid from "@/components/layout/EditorialGrid";
import { skillById } from "@/data/skills";
import type { Skill, SkillCategory } from "@/types/portfolio";

interface ProfileSkillsProps {
  selectedSkillCategories: SkillCategory[];
  selectedSkills: Skill[];
}

const ProfileSkills = ({ selectedSkillCategories, selectedSkills }: ProfileSkillsProps) => (
  <section className="section-padding bg-secondary/30">
    <div className="section-container">
      <SectionHeader
        className="mb-12"
        title="Skills & Technology"
        description="A focused view of the tools and disciplines relevant to this profile."
      />
      {selectedSkillCategories.length > 0 && (
        <EditorialGrid>
          {selectedSkillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <article key={category.id} className="col-span-4 bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{category.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skillIds.map((skillId) => (
                    <span key={skillId} className="px-3 py-1.5 rounded-full bg-secondary text-xs text-secondary-foreground">
                      {skillById[skillId].name}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </EditorialGrid>
      )}
      {selectedSkills.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {selectedSkills.map((skill) => (
            <span key={skill.id} className="px-4 py-2 rounded-full bg-card border border-border text-sm">
              {skill.name}
            </span>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default ProfileSkills;
