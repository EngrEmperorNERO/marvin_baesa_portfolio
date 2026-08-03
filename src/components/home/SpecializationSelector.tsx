import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { homepage } from "@/data/homepage";
import { specializationProfiles } from "@/data/profiles";

const SpecializationSelector = () => {
  const profileById = new Map(specializationProfiles.map((specializationProfile) => [specializationProfile.id, specializationProfile]));

  return (
    <section id="solutions" className="section-padding">
      <PageContainer>
        <SectionHeader
          label={homepage.specializations.section.label}
          title={homepage.specializations.section.title}
          description={homepage.specializations.section.description}
          className="mb-12 lg:mb-16"
        />

        <div className="grid border-b border-border md:grid-cols-2">
          {homepage.specializations.paths.map((path, index) => {
            const specializationProfile = profileById.get(path.profileId);
            if (!specializationProfile) return null;

            return (
              <article
                key={path.id}
                className={`border-t border-[hsl(var(--border-strong))] ${index % 2 === 0 ? "md:pr-8" : "md:border-l md:pl-8"}`}
              >
                <Link
                  to={`/${specializationProfile.slug}`}
                  className="group flex h-full min-h-72 flex-col py-8 focus-visible:bg-accent md:py-10"
                >
                  <p className="type-metadata text-primary">{specializationProfile.label}</p>
                  <h3 className="mt-6 max-w-md text-2xl font-semibold leading-tight tracking-tight text-foreground">
                    {path.problem}
                  </h3>
                  <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{path.response}</p>
                  <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-7 text-sm font-semibold text-primary group-hover:text-[hsl(var(--accent-hover))]">
                    {path.linkLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
};

export default SpecializationSelector;
