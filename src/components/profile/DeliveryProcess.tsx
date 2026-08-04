import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { cn } from "@/lib/utils";
import type { SpecializationProfile } from "@/types/profile";

interface DeliveryProcessProps {
  specializationProfile: SpecializationProfile;
}

const DeliveryProcess = ({ specializationProfile }: DeliveryProcessProps) => {
  const copy = specializationProfile.sectionCopy.process;

  return (
    <section className={cn("section-padding", specializationProfile.emphasis === "workflow" && "bg-foreground text-primary-foreground")}>
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <SectionHeader
            label={copy.label}
            title={copy.title}
            description={copy.description}
            className={cn(
              "lg:col-span-5",
              specializationProfile.emphasis === "workflow" && "[&_h2]:text-primary-foreground [&_p]:text-primary-foreground/70",
            )}
          />
          <ol className="lg:col-span-7">
            {specializationProfile.deliverySteps.map((step) => (
              <li key={step.id} className="grid gap-4 border-t border-current/30 py-6 sm:grid-cols-[4rem_1fr]">
                <span className={cn("type-metadata-mono", specializationProfile.emphasis === "workflow" ? "text-primary-foreground/60" : "text-primary")}>
                  {String(step.order).padStart(2, "0")}
                </span>
                <div>
                  <h3 className={cn("text-xl font-semibold", specializationProfile.emphasis === "workflow" ? "text-primary-foreground" : "text-foreground")}>
                    {step.title}
                  </h3>
                  <p className={cn("mt-3 leading-relaxed", specializationProfile.emphasis === "workflow" ? "text-primary-foreground/70" : "text-muted-foreground")}>
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
};

export default DeliveryProcess;
