import PageContainer from "@/components/layout/PageContainer";
import { completeProfilePage } from "@/data/complete-profile";
import { education } from "@/data/education";

const EducationList = () => (
  <section id="education" className="scroll-mt-32 section-padding-compact border-y border-border bg-secondary/35">
    <PageContainer>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="type-metadata text-primary">{completeProfilePage.education.label}</p>
          <h2 className="type-section-heading mt-3">{completeProfilePage.education.title}</h2>
        </div>
        <div className="border-b border-border lg:col-span-8">
          {education.map((educationItem) => (
            <article key={educationItem.id} className="border-t border-[hsl(var(--border-strong))] py-6 first:border-t-0">
              <h3 className="text-lg font-semibold text-foreground">{educationItem.degree}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{educationItem.institution}</p>
              <p className="type-metadata-mono mt-3 text-primary">{educationItem.period}</p>
            </article>
          ))}
        </div>
      </div>
    </PageContainer>
  </section>
);

export default EducationList;
