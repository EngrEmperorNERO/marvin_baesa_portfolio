import CertificationList from "@/components/complete-profile/CertificationList";
import CompleteProfileContact from "@/components/complete-profile/CompleteProfileContact";
import CompleteProfileHeader from "@/components/complete-profile/CompleteProfileHeader";
import CompleteProfileNavigation from "@/components/complete-profile/CompleteProfileNavigation";
import CompleteProfileProjects from "@/components/complete-profile/CompleteProfileProjects";
import CompleteProfileSkills from "@/components/complete-profile/CompleteProfileSkills";
import EducationList from "@/components/complete-profile/EducationList";
import ExperienceTimeline from "@/components/complete-profile/ExperienceTimeline";
import ProfessionalDomains from "@/components/complete-profile/ProfessionalDomains";
import ProfessionalSummary from "@/components/complete-profile/ProfessionalSummary";
import TeachingTraining from "@/components/complete-profile/TeachingTraining";
import PageShell from "@/components/layout/PageShell";
import { completeProfilePage } from "@/data/complete-profile";
import { useDocumentMetadata } from "@/hooks/useDocumentMetadata";

const CompleteProfile = () => {
  useDocumentMetadata({
    title: completeProfilePage.seoTitle,
    description: completeProfilePage.seoDescription,
    canonicalPath: "/cv/complete",
  });

  return (
    <PageShell>
      <CompleteProfileHeader />
      <CompleteProfileNavigation />
      <ProfessionalSummary />
      <ProfessionalDomains />
      <ExperienceTimeline />
      <CompleteProfileProjects />
      <CompleteProfileSkills />
      <EducationList />
      <CertificationList />
      <TeachingTraining />
      <CompleteProfileContact />
    </PageShell>
  );
};

export default CompleteProfile;
