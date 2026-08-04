import PageContainer from "@/components/layout/PageContainer";
import { completeProfilePage } from "@/data/complete-profile";
import { profile } from "@/data/profile";

const ProfessionalSummary = () => (
  <section id="summary" className="scroll-mt-32 section-padding border-b border-border">
    <PageContainer>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="type-metadata text-primary">{completeProfilePage.summary.label}</p>
          <h2 className="type-section-heading mt-3">{completeProfilePage.summary.title}</h2>
        </div>
        <div className="max-w-reading space-y-5 leading-relaxed text-muted-foreground lg:col-span-8">
          {profile.summaryParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </PageContainer>
  </section>
);

export default ProfessionalSummary;
