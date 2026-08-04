import PageContainer from "@/components/layout/PageContainer";
import SectionHeader from "@/components/common/SectionHeader";
import { completeProfilePage } from "@/data/complete-profile";
import { experiences } from "@/data/experience";

const ExperienceTimeline = () => (
  <section id="experience" className="scroll-mt-32 section-padding">
    <PageContainer>
      <SectionHeader label={completeProfilePage.experience.label} title={completeProfilePage.experience.title} description={completeProfilePage.experience.description} className="mb-12 lg:mb-16" />
      <div className="border-b border-border">
        {experiences.map((experience, index) => (
          <article id={experience.id} key={experience.id} className="scroll-mt-36 grid gap-6 border-t border-[hsl(var(--border-strong))] py-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="type-metadata-mono text-primary">{String(index + 1).padStart(2, "0")} · {experience.period}</p>
              <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground">{experience.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{experience.company}</p>
            </div>
            <ul className="space-y-3 lg:col-span-8" aria-label={`Responsibilities and achievements for ${experience.title} at ${experience.company}`}>
              {experience.highlights.map((highlight) => (
                <li key={highlight} className="border-l-2 border-primary/30 pl-4 text-sm leading-relaxed text-muted-foreground">{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </PageContainer>
  </section>
);

export default ExperienceTimeline;
