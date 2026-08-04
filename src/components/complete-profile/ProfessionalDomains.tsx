import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import SectionHeader from "@/components/common/SectionHeader";
import { completeProfilePage } from "@/data/complete-profile";
import { specializationProfiles } from "@/data/profiles";

const ProfessionalDomains = () => (
  <section id="domains" className="scroll-mt-32 section-padding bg-secondary/35">
    <PageContainer>
      <SectionHeader label={completeProfilePage.domains.label} title={completeProfilePage.domains.title} description={completeProfilePage.domains.description} className="mb-12" />
      <div className="grid gap-x-8 md:grid-cols-2">
        {specializationProfiles.map((specializationProfile) => (
          <article key={specializationProfile.id} className="border-t border-[hsl(var(--border-strong))] py-7">
            <h3 className="type-subsection">{specializationProfile.label}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{specializationProfile.problemStatement}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{specializationProfile.deliveredSystems.slice(0, 4).map((item) => item.text).join(" · ")}</p>
            <Link to={`/${specializationProfile.slug}`} className="text-link mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary">
              Explore {specializationProfile.shortLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </PageContainer>
  </section>
);

export default ProfessionalDomains;
