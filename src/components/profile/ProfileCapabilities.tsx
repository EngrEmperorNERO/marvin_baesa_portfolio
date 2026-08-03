import type { Service } from "@/types/portfolio";
import type { SpecializationProfile } from "@/types/profile";

interface ProfileCapabilitiesProps {
  specializationProfile: SpecializationProfile;
  selectedServices: Service[];
}

const ProfileCapabilities = ({ specializationProfile, selectedServices }: ProfileCapabilitiesProps) => (
  <section className="section-padding">
    <div className="section-container">
      <div className="max-w-3xl mb-12">
        <h2 className="section-title">Capabilities</h2>
        <p className="section-subtitle">Focused support selected for this specialization.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {specializationProfile.capabilityStatements.map((capability) => (
          <article key={capability.id} className="border-t-2 border-primary pt-5">
            <h3 className="text-lg font-semibold mb-2">{capability.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{capability.description}</p>
          </article>
        ))}
      </div>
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
