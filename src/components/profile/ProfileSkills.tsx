import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { skillById } from "@/data/skills";
import type { SpecializationProfile } from "@/types/profile";

interface ProfileSkillsProps {
  specializationProfile: SpecializationProfile;
}

const ProfileSkills = ({ specializationProfile }: ProfileSkillsProps) => {
  const copy = specializationProfile.sectionCopy.technology;

  return (
    <section className="section-padding bg-secondary/45">
      <PageContainer>
        <SectionHeader label={copy.label} title={copy.title} description={copy.description} className="mb-12 lg:mb-16" />
        <div className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {specializationProfile.technologyGroups.map((group) => (
            <article key={group.id} className="border-t border-[hsl(var(--border-strong))] py-7">
              <h3 className="text-xl font-semibold text-foreground">{group.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.context}</p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2" aria-label={`${group.label} technologies`}>
                {group.skillIds.map((skillId) => (
                  <li key={skillId} className="type-metadata-mono text-primary">{skillById[skillId].name}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
};

export default ProfileSkills;
