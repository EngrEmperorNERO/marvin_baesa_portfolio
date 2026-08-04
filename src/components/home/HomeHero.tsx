import { ArrowDown, ArrowRight } from "lucide-react";

import PageContainer from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import marvinProfile from "@/assets/marvin-profile-512.jpg";
import { homepage } from "@/data/homepage";
import { profile } from "@/data/profile";

const HomeHero = () => (
  <section className="border-b border-border pt-28 lg:pt-36">
    <PageContainer className="py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <p className="type-label mb-5 max-w-2xl text-primary">{homepage.hero.eyebrow}</p>
          <h1 className="type-page-heading max-w-5xl text-balance">{homepage.hero.headline}</h1>
          <p className="type-body-large mt-7 max-w-reading text-muted-foreground">{homepage.hero.summary}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" className="justify-between gap-3 sm:justify-center">
              <a href={homepage.hero.primaryCta.href}>
                {homepage.hero.primaryCta.label}
                <ArrowDown aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="justify-between gap-3 sm:justify-center">
              <a href={homepage.hero.secondaryCta.href}>
                {homepage.hero.secondaryCta.label}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <aside className="border-t border-[hsl(var(--border-strong))] pt-6 lg:col-span-4" aria-label="Positioning summary">
          <div className="flex items-center gap-4 border-b border-border pb-6">
            <img
              src={marvinProfile}
              alt={`${profile.name}, ${profile.professionalTitle}`}
              width={512}
              height={512}
              className="h-20 w-20 shrink-0 rounded-full border border-border object-cover"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div>
              <p className="font-semibold text-foreground">{profile.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{profile.professionalTitle}</p>
            </div>
          </div>

          <dl className="divide-y divide-border">
            {homepage.hero.metadata.map((item) => (
              <div key={item.id} className="grid grid-cols-[5rem_1fr] gap-4 py-4">
                <dt className="type-metadata text-faint">{item.label}</dt>
                <dd className="text-sm leading-relaxed text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </PageContainer>
  </section>
);

export default HomeHero;
