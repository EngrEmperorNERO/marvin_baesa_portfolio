import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { profileInterfaceCopy } from "@/data/profiles";
import { cn } from "@/lib/utils";
import type { ProfileCta, SpecializationProfile } from "@/types/profile";

interface ProfileHeroProps {
  specializationProfile: SpecializationProfile;
}

const CtaButton = ({ cta, variant = "default" }: { cta: ProfileCta; variant?: "default" | "outline" }) => {
  const content = <>{cta.label}<ArrowRight aria-hidden="true" /></>;

  return (
    <Button asChild size="lg" variant={variant} className="justify-between gap-3 sm:justify-center">
      {cta.href.startsWith("/") ? <Link to={cta.href}>{content}</Link> : <a href={cta.href}>{content}</a>}
    </Button>
  );
};

const ProfileHero = ({ specializationProfile }: ProfileHeroProps) => (
  <section className={cn(
    "border-b border-border pt-28 lg:pt-36",
    specializationProfile.emphasis === "reporting" && "bg-secondary/35",
    specializationProfile.emphasis === "workflow" && "bg-accent/35",
    specializationProfile.emphasis === "advisory" && "bg-secondary/50",
  )}>
    <PageContainer className="py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <p className="type-label text-primary">{specializationProfile.eyebrow}</p>
          <h1 className="type-page-heading mt-5 max-w-5xl text-balance">{specializationProfile.headline}</h1>
          <p className="type-body-large mt-7 max-w-reading text-muted-foreground">{specializationProfile.summary}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaButton cta={specializationProfile.primaryCta} />
            <CtaButton cta={specializationProfile.secondaryCta} variant="outline" />
          </div>
        </div>

        <aside className="border-t border-[hsl(var(--border-strong))] pt-6 lg:col-span-4" aria-label="Specialization context">
          <div className="border-b border-border pb-6">
            <p className="type-metadata text-primary">{profileInterfaceCopy.primaryAudienceLabel}</p>
            <p className="mt-3 leading-relaxed text-foreground">{specializationProfile.targetAudience}</p>
          </div>
          <div className="pt-6">
            <p className="type-metadata text-primary">{profileInterfaceCopy.operationalProblemLabel}</p>
            <p className="mt-3 text-lg font-medium leading-relaxed text-foreground">{specializationProfile.problemStatement}</p>
          </div>
        </aside>
      </div>
    </PageContainer>
  </section>
);

export default ProfileHero;
