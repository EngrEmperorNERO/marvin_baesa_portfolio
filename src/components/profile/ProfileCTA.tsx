import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { ProfileCta, SpecializationProfile } from "@/types/profile";

interface ProfileCTAProps {
  specializationProfile: SpecializationProfile;
}

const CtaLink = ({ cta, secondary = false }: { cta: ProfileCta; secondary?: boolean }) => {
  const content = (
    <>
      {cta.label}
      <ArrowRight className="w-4 h-4" />
    </>
  );

  return (
    <Button asChild size="lg" variant={secondary ? "outline" : "default"} className="gap-2">
      {cta.href.startsWith("/") ? <Link to={cta.href}>{content}</Link> : <a href={cta.href}>{content}</a>}
    </Button>
  );
};

const ProfileCTA = ({ specializationProfile }: ProfileCTAProps) => (
  <section className="section-padding bg-foreground text-primary-foreground">
    <div className="section-container">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl lg:text-4xl font-semibold text-primary-foreground mb-5">
          {specializationProfile.headline}
        </h2>
        <p className="text-lg opacity-80 mb-9">{specializationProfile.summary}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <CtaLink cta={specializationProfile.primaryCta} />
          <CtaLink cta={specializationProfile.secondaryCta} secondary />
        </div>
      </div>
    </div>
  </section>
);

export default ProfileCTA;
