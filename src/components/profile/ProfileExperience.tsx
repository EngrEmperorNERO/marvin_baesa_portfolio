import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { experiences } from "@/data/experience";
import { profileInterfaceCopy } from "@/data/profiles";
import type { SpecializationProfile } from "@/types/profile";

interface ProfileExperienceProps {
  specializationProfile: SpecializationProfile;
}

const ProfileExperience = ({ specializationProfile }: ProfileExperienceProps) => {
  const copy = specializationProfile.sectionCopy.experience;
  const experienceById = new Map(experiences.map((experience) => [experience.id, experience]));
  const selectedExperiences = specializationProfile.experienceSelections.flatMap((selection) => {
    const experience = experienceById.get(selection.experienceId);
    return experience ? [{ selection, experience }] : [];
  });

  return (
    <section className="section-padding">
      <PageContainer>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader label={copy.label} title={copy.title} description={copy.description} />
          <Button asChild variant="outline" className="self-start">
            <Link to="/cv/complete">{profileInterfaceCopy.completeHistoryLabel}<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
        <div className="mt-12 border-b border-border lg:mt-16">
          {selectedExperiences.map(({ selection, experience }) => (
            <article key={selection.id} className="grid gap-6 border-t border-[hsl(var(--border-strong))] py-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="type-metadata-mono text-primary">{experience.period}</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-foreground">{experience.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{experience.company}</p>
              </div>
              <ul className="space-y-3 lg:col-span-8">
                {selection.highlightIndexes.map((highlightIndex) => (
                  <li key={highlightIndex} className="grid grid-cols-[1rem_1fr] gap-3 leading-relaxed text-muted-foreground">
                    <span className="mt-[0.7rem] h-1 w-1 bg-primary" aria-hidden="true" />
                    <span>{experience.highlights[highlightIndex]}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
};

export default ProfileExperience;
