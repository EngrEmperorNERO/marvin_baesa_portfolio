import { ArrowUpRight } from "lucide-react";

import PageContainer from "@/components/layout/PageContainer";
import SectionHeader from "@/components/common/SectionHeader";
import { completeProfilePage } from "@/data/complete-profile";
import { experiences } from "@/data/experience";
import { trainingOfferings } from "@/data/training";

const TeachingTraining = () => {
  const experienceById = new Map(experiences.map((experience) => [experience.id, experience]));
  const teachingExperiences = completeProfilePage.training.teachingExperienceIds.flatMap((experienceId) => {
    const experience = experienceById.get(experienceId);
    return experience ? [experience] : [];
  });

  return (
    <section id="training" className="scroll-mt-32 section-padding bg-secondary/35">
      <PageContainer>
        <SectionHeader label={completeProfilePage.training.label} title={completeProfilePage.training.title} description={completeProfilePage.training.description} className="mb-12" />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="type-subsection">{completeProfilePage.training.rolesLabel}</h3>
            <div className="mt-5 border-b border-border">
              {teachingExperiences.map((experience) => (
                <article key={experience.id} className="border-t border-[hsl(var(--border-strong))] py-5">
                  <h4 className="font-semibold leading-snug text-foreground">{experience.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{experience.company} · {experience.period}</p>
                  <a href={`#${experience.id}`} className="text-link mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary">
                    View full experience record<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <h3 className="type-subsection">{completeProfilePage.training.offeringsLabel}</h3>
            <div className="mt-5 border-b border-border">
              {trainingOfferings.map((offering) => (
                <article key={offering.id} className="border-t border-[hsl(var(--border-strong))] py-5">
                  <h4 className="font-semibold text-foreground">{offering.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{offering.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
};

export default TeachingTraining;
