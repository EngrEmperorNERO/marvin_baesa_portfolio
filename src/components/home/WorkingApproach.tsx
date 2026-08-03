import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { homepage } from "@/data/homepage";

const WorkingApproach = () => (
  <section id="approach" className="section-padding">
    <PageContainer>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <SectionHeader
          label={homepage.approach.section.label}
          title={homepage.approach.section.title}
          description={homepage.approach.section.description}
          className="lg:col-span-5"
        />

        <ol className="grid gap-x-8 md:grid-cols-2 lg:col-span-7">
          {homepage.approach.steps.map((step) => (
            <li key={step.id} className="border-t border-[hsl(var(--border-strong))] py-7">
              <p className="type-metadata-mono text-primary">{homepage.approach.stepLabel} {String(step.order).padStart(2, "0")}</p>
              <h3 className="mt-4 text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </PageContainer>
  </section>
);

export default WorkingApproach;
