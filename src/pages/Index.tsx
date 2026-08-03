import PageShell from "@/components/layout/PageShell";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ServicesSection from "@/components/sections/ServicesSection";
import EngagementSection from "@/components/sections/EngagementSection";
import TrainingSection from "@/components/sections/TrainingSection";
import ClientsSection from "@/components/sections/ClientsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ToolsSection from "@/components/sections/ToolsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import EducationSection from "@/components/sections/EducationSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import CharacterReferenceSection from "@/components/sections/CharacterReferenceSection";
import CTASection from "@/components/sections/CTASection";

const Index = () => {
  return (
    <PageShell>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ServicesSection />
      <ProjectsSection />
      <EngagementSection />
      <TrainingSection />
      <ClientsSection />
      <TestimonialsSection />
      <ToolsSection />
      <CertificationsSection />
      <EducationSection />
      <CharacterReferenceSection />
      <CTASection />
    </PageShell>
  );
};

export default Index;
