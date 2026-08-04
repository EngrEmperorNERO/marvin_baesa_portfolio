import PageContainer from "@/components/layout/PageContainer";
import SectionHeader from "@/components/common/SectionHeader";
import { completeProfilePage } from "@/data/complete-profile";
import { skillById, skillCategories, skills } from "@/data/skills";

const CompleteProfileSkills = () => {
  const assignedSkillIds = new Set<string>();
  const groups = skillCategories.map((category) => {
    const uniqueSkillIds = category.skillIds.filter((skillId) => {
      if (assignedSkillIds.has(skillId)) return false;
      assignedSkillIds.add(skillId);
      return true;
    });

    return { id: category.id, name: category.name, skillIds: uniqueSkillIds };
  }).filter((category) => category.skillIds.length > 0);
  const additionalSkillIds = skills.filter((skill) => !assignedSkillIds.has(skill.id)).map((skill) => skill.id);

  return (
    <section id="skills" className="scroll-mt-32 section-padding">
      <PageContainer>
        <SectionHeader label={completeProfilePage.skills.label} title={completeProfilePage.skills.title} description={completeProfilePage.skills.description} className="mb-12 lg:mb-16" />
        <div className="grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group) => (
            <section key={group.id} className="border-t border-[hsl(var(--border-strong))] py-6" aria-labelledby={`skill-group-${group.id}`}>
              <h3 id={`skill-group-${group.id}`} className="text-base font-semibold text-foreground">{group.name}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {group.skillIds.map((skillId) => <li key={skillId}>{skillById[skillId].name}</li>)}
              </ul>
            </section>
          ))}
          {additionalSkillIds.length > 0 && (
            <section className="border-t border-[hsl(var(--border-strong))] py-6" aria-labelledby="skill-group-additional">
              <h3 id="skill-group-additional" className="text-base font-semibold text-foreground">{completeProfilePage.skills.additionalGroupLabel}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {additionalSkillIds.map((skillId) => <li key={skillId}>{skillById[skillId].name}</li>)}
              </ul>
            </section>
          )}
        </div>
      </PageContainer>
    </section>
  );
};

export default CompleteProfileSkills;
