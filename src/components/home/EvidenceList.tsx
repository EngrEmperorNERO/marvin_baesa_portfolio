import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { experiences } from "@/data/experience";
import { homepage } from "@/data/homepage";

const EvidenceList = () => {
  const experienceById = new Map(experiences.map((experience) => [experience.id, experience]));

  return (
    <section className="section-padding bg-secondary/55">
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <SectionHeader
            label={homepage.evidence.section.label}
            title={homepage.evidence.section.title}
            description={homepage.evidence.section.description}
            className="lg:col-span-5"
          />

          <ol className="border-b border-border lg:col-span-7">
            {homepage.evidence.items.map((item) => {
              const supportingCompanies = item.experienceIds.flatMap((experienceId) => {
                const experience = experienceById.get(experienceId);
                return experience ? [experience.company] : [];
              });

              return (
                <li key={item.id} className="grid gap-3 border-t border-[hsl(var(--border-strong))] py-6 sm:grid-cols-[3rem_1fr]">
                  <span className="type-metadata-mono text-primary">{String(item.order).padStart(2, "0")}</span>
                  <div>
                    <p className="text-lg font-medium leading-relaxed text-foreground">{item.statement}</p>
                    <p className="type-body-small mt-3 text-faint">{homepage.evidence.supportLabel}: {supportingCompanies.join(", ")}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
};

export default EvidenceList;
