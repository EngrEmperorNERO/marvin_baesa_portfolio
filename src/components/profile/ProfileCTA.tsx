import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import type { SpecializationProfile } from "@/types/profile";

interface ProfileCTAProps {
  specializationProfile: SpecializationProfile;
}

const ProfileCTA = ({ specializationProfile }: ProfileCTAProps) => (
  <section className="section-padding bg-foreground text-primary-foreground">
    <PageContainer>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="type-label text-primary-foreground/65">{specializationProfile.label}</p>
          <h2 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-primary-foreground sm:text-4xl lg:text-5xl">
            {specializationProfile.ctaHeadline}
          </h2>
          <p className="type-body-large mt-6 max-w-3xl text-primary-foreground/75">{specializationProfile.ctaSummary}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
          <Button asChild size="lg" className="justify-between bg-primary-foreground text-foreground hover:bg-primary-foreground/90">
            <a href={specializationProfile.primaryCta.href}><Mail aria-hidden="true" />{specializationProfile.primaryCta.label}<ArrowRight aria-hidden="true" /></a>
          </Button>
          <Button asChild size="lg" variant="outline" className="justify-between border-primary-foreground/45 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground hover:text-foreground">
            <Link to={specializationProfile.secondaryCta.href}>{specializationProfile.secondaryCta.label}<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </PageContainer>
  </section>
);

export default ProfileCTA;
