import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { ProfileCta, SpecializationProfile } from "@/types/profile";

interface ProfileHeroProps {
  specializationProfile: SpecializationProfile;
}

const CtaButton = ({ cta, variant = "default" }: { cta: ProfileCta; variant?: "default" | "outline" }) => {
  const content = (
    <>
      {cta.label}
      <ArrowRight className="w-4 h-4" />
    </>
  );

  return (
    <Button asChild size="lg" variant={variant} className="gap-2">
      {cta.href.startsWith("/") ? <Link to={cta.href}>{content}</Link> : <a href={cta.href}>{content}</a>}
    </Button>
  );
};

const ProfileHero = ({ specializationProfile }: ProfileHeroProps) => (
  <section className="hero-gradient-bg pt-32 pb-20 lg:pt-40 lg:pb-28">
    <div className="section-container">
      <div className="max-w-4xl">
        <p className="text-sm font-medium uppercase tracking-wider text-primary mb-4">
          {specializationProfile.eyebrow}
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">
          {specializationProfile.headline}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mb-8">
          {specializationProfile.summary}
        </p>
        <div className="flex flex-wrap gap-4 mb-10">
          <CtaButton cta={specializationProfile.primaryCta} />
          <CtaButton cta={specializationProfile.secondaryCta} variant="outline" />
        </div>
        <div className="border-l-4 border-primary pl-5 max-w-3xl">
          <p className="text-sm font-medium text-foreground mb-1">Who this profile is for</p>
          <p className="text-muted-foreground leading-relaxed">{specializationProfile.targetAudience}</p>
        </div>
      </div>
    </div>
  </section>
);

export default ProfileHero;
