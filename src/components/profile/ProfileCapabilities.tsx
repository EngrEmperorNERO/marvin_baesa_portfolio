import SectionHeader from "@/components/common/SectionHeader";
import EditorialGrid from "@/components/layout/EditorialGrid";
import type { Service } from "@/types/portfolio";
import type { SpecializationProfile } from "@/types/profile";

interface ProfileCapabilitiesProps {
  specializationProfile: SpecializationProfile;
  selectedServices: Service[];
}

const ProfileCapabilities = ({ specializationProfile, selectedServices }: ProfileCapabilitiesProps) => (
  <section className="section-padding">
    <div className="section-container">
      <SectionHeader
        className="mb-12"
        title="Capabilities"
        description="Focused support selected for this specialization."
      />
      <EditorialGrid className="mb-12">
        {specializationProfile.capabilityStatements.map((capability) => (
          <article key={capability.id} className="col-span-4 border-t-2 border-primary pt-5">
            <h3 className="text-lg font-semibold mb-2">{capability.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{capability.description}</p>
          </article>
        ))}
      </EditorialGrid>
      <div className="flex flex-wrap gap-3" aria-label="Relevant services">
        {selectedServices.map((service) => (
          <span key={service.id} className="px-4 py-2 rounded-full bg-secondary text-sm text-secondary-foreground">
            {service.title}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default ProfileCapabilities;
