import { Fragment } from "react";

import CapabilityEvidence from "@/components/profile/CapabilityEvidence";
import CommonSituations from "@/components/profile/CommonSituations";
import DeliveredSystems from "@/components/profile/DeliveredSystems";
import DeliveryProcess from "@/components/profile/DeliveryProcess";
import ProfileCTA from "@/components/profile/ProfileCTA";
import ProfileExperience from "@/components/profile/ProfileExperience";
import ProfileHero from "@/components/profile/ProfileHero";
import ProfileProjects from "@/components/profile/ProfileProjects";
import ProfileSkills from "@/components/profile/ProfileSkills";
import ProfileTestimonials from "@/components/profile/ProfileTestimonials";
import RelatedSpecializations from "@/components/profile/RelatedSpecializations";
import ValueOutcomes from "@/components/profile/ValueOutcomes";
import PageShell from "@/components/layout/PageShell";
import { useDocumentMetadata } from "@/hooks/useDocumentMetadata";
import type { SpecializationProfile, SpecializationSectionId } from "@/types/profile";

interface ProfilePageProps {
  specializationProfile: SpecializationProfile;
}

const ProfilePage = ({ specializationProfile }: ProfilePageProps) => {
  useDocumentMetadata({
    title: specializationProfile.seoTitle,
    description: specializationProfile.seoDescription,
    canonicalPath: `/${specializationProfile.slug}`,
  });

  const renderSection = (sectionId: SpecializationSectionId) => {
    switch (sectionId) {
      case "situations":
        return <CommonSituations specializationProfile={specializationProfile} />;
      case "systems":
        return <DeliveredSystems specializationProfile={specializationProfile} />;
      case "value":
        return <ValueOutcomes specializationProfile={specializationProfile} />;
      case "evidence":
        return <CapabilityEvidence specializationProfile={specializationProfile} />;
      case "projects":
        return <ProfileProjects specializationProfile={specializationProfile} />;
      case "experience":
        return <ProfileExperience specializationProfile={specializationProfile} />;
      case "process":
        return <DeliveryProcess specializationProfile={specializationProfile} />;
      case "technology":
        return <ProfileSkills specializationProfile={specializationProfile} />;
      case "testimonials":
        return <ProfileTestimonials specializationProfile={specializationProfile} />;
      case "related":
        return <RelatedSpecializations specializationProfile={specializationProfile} />;
    }
  };

  return (
    <PageShell>
      <ProfileHero specializationProfile={specializationProfile} />
      {specializationProfile.sectionOrder.map((sectionId) => (
        <Fragment key={sectionId}>{renderSection(sectionId)}</Fragment>
      ))}
      <ProfileCTA specializationProfile={specializationProfile} />
    </PageShell>
  );
};

export default ProfilePage;
