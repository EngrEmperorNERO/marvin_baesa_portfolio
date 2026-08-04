import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { cn } from "@/lib/utils";
import type { SpecializationProfile } from "@/types/profile";

interface DeliveredSystemsProps {
  specializationProfile: SpecializationProfile;
}

const DeliveredSystems = ({ specializationProfile }: DeliveredSystemsProps) => {
  const copy = specializationProfile.sectionCopy.systems;

  return (
    <section className={cn("section-padding", specializationProfile.emphasis === "reporting" && "bg-secondary/45")}>
      <PageContainer>
        <SectionHeader label={copy.label} title={copy.title} description={copy.description} className="mb-12 lg:mb-16" />
        <ul className={cn(
          "grid border-b border-border sm:grid-cols-2",
          specializationProfile.emphasis === "advisory" ? "lg:grid-cols-2" : "lg:grid-cols-3",
        )}>
          {specializationProfile.deliveredSystems.map((system, index) => (
            <li
              key={system.id}
              className="flex min-h-28 items-start gap-4 border-t border-[hsl(var(--border-strong))] py-6 pr-5 sm:border-l sm:pl-5"
            >
              <span className="type-metadata-mono text-primary">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-lg font-medium leading-snug text-foreground">{system.text}</span>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
};

export default DeliveredSystems;
