import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { cn } from "@/lib/utils";
import type { SpecializationProfile } from "@/types/profile";

interface ValueOutcomesProps {
  specializationProfile: SpecializationProfile;
}

const ValueOutcomes = ({ specializationProfile }: ValueOutcomesProps) => {
  const copy = specializationProfile.sectionCopy.value;

  return (
    <section className={cn(
      "section-padding",
      specializationProfile.emphasis === "advisory" ? "bg-foreground text-primary-foreground" : "bg-accent/35",
    )}>
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <SectionHeader
            label={copy.label}
            title={copy.title}
            description={copy.description}
            className={cn(
              "lg:col-span-5",
              specializationProfile.emphasis === "advisory" && "[&_h2]:text-primary-foreground [&_p]:text-primary-foreground/70",
            )}
          />
          <ul className="border-b border-current/20 lg:col-span-7">
            {specializationProfile.valueStatements.map((value, index) => (
              <li key={value.id} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-current/30 py-5">
                <span className={cn("type-metadata-mono", specializationProfile.emphasis === "advisory" ? "text-primary-foreground/60" : "text-primary")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={cn("text-xl font-medium", specializationProfile.emphasis === "advisory" ? "text-primary-foreground" : "text-foreground")}>
                  {value.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
};

export default ValueOutcomes;
