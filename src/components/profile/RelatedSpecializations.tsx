import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { profileInterfaceCopy, specializationProfiles } from "@/data/profiles";
import type { SpecializationProfile } from "@/types/profile";

interface RelatedSpecializationsProps {
  specializationProfile: SpecializationProfile;
}

const RelatedSpecializations = ({ specializationProfile }: RelatedSpecializationsProps) => {
  const copy = specializationProfile.sectionCopy.related;
  const profileById = new Map(specializationProfiles.map((profile) => [profile.id, profile]));
  const relatedProfiles = specializationProfile.relatedProfileIds.flatMap((profileId) => {
    const relatedProfile = profileById.get(profileId);
    return relatedProfile ? [relatedProfile] : [];
  });

  return (
    <section className="section-padding-compact border-y border-border bg-secondary/45">
      <PageContainer>
        <SectionHeader label={copy.label} title={copy.title} description={copy.description} className="mb-10" />
        <div className="grid md:grid-cols-2">
          {relatedProfiles.map((relatedProfile, index) => (
            <Link
              key={relatedProfile.id}
              to={`/${relatedProfile.slug}`}
              className={`group flex min-h-32 items-center justify-between gap-6 border-t border-[hsl(var(--border-strong))] py-6 ${index % 2 === 1 ? "md:border-l md:pl-8" : "md:pr-8"}`}
            >
              <div>
                <p className="type-metadata text-primary">{profileInterfaceCopy.relatedSpecializationLabel}</p>
                <h3 className="mt-3 text-xl font-semibold text-foreground">{relatedProfile.label}</h3>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-faint group-hover:text-primary" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
};

export default RelatedSpecializations;
