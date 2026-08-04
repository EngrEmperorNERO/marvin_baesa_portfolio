import EvidenceList from "@/components/home/EvidenceList";
import FeaturedWork from "@/components/home/FeaturedWork";
import HomeHero from "@/components/home/HomeHero";
import HomepageCTA from "@/components/home/HomepageCTA";
import SelectedExperience from "@/components/home/SelectedExperience";
import SelectedTestimonials from "@/components/home/SelectedTestimonials";
import SpecializationSelector from "@/components/home/SpecializationSelector";
import WorkingApproach from "@/components/home/WorkingApproach";
import PageShell from "@/components/layout/PageShell";
import { site } from "@/data/site";
import { useDocumentMetadata } from "@/hooks/useDocumentMetadata";

const Index = () => {
  useDocumentMetadata({
    title: site.defaultTitle,
    description: site.defaultDescription,
    canonicalPath: "/",
  });

  return (
    <PageShell>
      <HomeHero />
      <SpecializationSelector />
      <EvidenceList />
      <FeaturedWork />
      <SelectedExperience />
      <WorkingApproach />
      <SelectedTestimonials />
      <HomepageCTA />
    </PageShell>
  );
};

export default Index;
