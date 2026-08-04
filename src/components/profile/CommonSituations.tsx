import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { cn } from "@/lib/utils";
import type { SpecializationProfile } from "@/types/profile";

interface CommonSituationsProps {
  specializationProfile: SpecializationProfile;
}

const CommonSituations = ({ specializationProfile }: CommonSituationsProps) => {
  const copy = specializationProfile.sectionCopy.situations;

  return (
    <section className={cn("section-padding", specializationProfile.emphasis === "workflow" && "bg-secondary/45")}>
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <SectionHeader label={copy.label} title={copy.title} description={copy.description} className="lg:col-span-5" />
          <ul className={cn("border-b border-border lg:col-span-7", specializationProfile.emphasis === "product" && "grid md:grid-cols-2")}>
            {specializationProfile.commonSituations.map((situation, index) => (
              <li
                key={situation.id}
                className={cn(
                  "grid min-h-24 grid-cols-[2.5rem_1fr] gap-4 border-t border-[hsl(var(--border-strong))] py-5",
                  specializationProfile.emphasis === "product" && index % 2 === 1 && "md:border-l md:pl-6",
                )}
              >
                <span className="type-metadata-mono text-primary">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-relaxed text-foreground">{situation.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
};

export default CommonSituations;
