import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ProfileCapabilities from "@/components/profile/ProfileCapabilities";
import ProfileCTA from "@/components/profile/ProfileCTA";
import ProfileExperience from "@/components/profile/ProfileExperience";
import ProfileHero from "@/components/profile/ProfileHero";
import ProfileProjects from "@/components/profile/ProfileProjects";
import ProfileSkills from "@/components/profile/ProfileSkills";
import ProfileTestimonials from "@/components/profile/ProfileTestimonials";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { skillCategories, skills } from "@/data/skills";
import { testimonials } from "@/data/testimonials";
import { useDocumentMetadata } from "@/hooks/useDocumentMetadata";
import type { OrderedRecord } from "@/types/portfolio";
import type { SpecializationProfile } from "@/types/profile";

interface ProfilePageProps {
  specializationProfile: SpecializationProfile;
}

const selectByIds = <T extends OrderedRecord>(records: T[], ids: string[] = []) => {
  const recordById = new Map(records.map((record) => [record.id, record]));
  return ids.flatMap((id) => {
    const record = recordById.get(id);
    return record ? [record] : [];
  });
};

const ProfilePage = ({ specializationProfile }: ProfilePageProps) => {
  useDocumentMetadata(specializationProfile.seoTitle, specializationProfile.seoDescription);

  const selectedProjects = selectByIds(projects, specializationProfile.featuredProjectIds);
  const selectedExperiences = selectByIds(experiences, specializationProfile.featuredExperienceIds);
  const selectedServices = selectByIds(services, specializationProfile.serviceIds);
  const selectedSkillCategories = selectByIds(skillCategories, specializationProfile.skillCategoryIds);
  const selectedSkills = selectByIds(skills, specializationProfile.skillIds);
  const selectedTestimonials = selectByIds(testimonials, specializationProfile.testimonialIds);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <ProfileHero specializationProfile={specializationProfile} />
        <ProfileCapabilities specializationProfile={specializationProfile} selectedServices={selectedServices} />
        <ProfileProjects selectedProjects={selectedProjects} />
        <ProfileExperience selectedExperiences={selectedExperiences} />
        <ProfileSkills selectedSkillCategories={selectedSkillCategories} selectedSkills={selectedSkills} />
        <ProfileTestimonials selectedTestimonials={selectedTestimonials} />
        <ProfileCTA specializationProfile={specializationProfile} />
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
