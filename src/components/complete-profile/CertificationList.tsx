import PageContainer from "@/components/layout/PageContainer";
import SectionHeader from "@/components/common/SectionHeader";
import { certifications } from "@/data/certifications";
import { completeProfilePage } from "@/data/complete-profile";

const CertificationList = () => (
  <section id="certifications" className="scroll-mt-32 section-padding">
    <PageContainer>
      <SectionHeader label={completeProfilePage.certifications.label} title={completeProfilePage.certifications.title} className="mb-12" />
      <ol className="grid gap-x-8 md:grid-cols-2">
        {certifications.map((certification, index) => (
          <li key={certification.id} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-[hsl(var(--border-strong))] py-5">
            <span className="type-metadata-mono text-faint">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-sm font-semibold leading-relaxed text-foreground">{certification.title}</h3>
              <p className="mt-2 text-sm text-primary">{certification.issuer}</p>
              <p className="mt-1 text-xs text-muted-foreground">{certification.date}</p>
            </div>
          </li>
        ))}
      </ol>
    </PageContainer>
  </section>
);

export default CertificationList;
