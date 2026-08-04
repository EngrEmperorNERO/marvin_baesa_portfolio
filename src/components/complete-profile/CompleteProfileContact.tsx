import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { completeProfilePage } from "@/data/complete-profile";
import { profile } from "@/data/profile";
import { specializationProfiles } from "@/data/profiles";

const CompleteProfileContact = () => (
  <section id="contact" className="scroll-mt-32 section-padding border-t border-border">
    <PageContainer>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="type-metadata text-primary">{completeProfilePage.contact.label}</p>
          <h2 className="section-title mt-3 max-w-[20ch]">{completeProfilePage.contact.title}</h2>
          <p className="section-subtitle max-w-reading">{completeProfilePage.contact.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg"><a href={`mailto:${profile.email}`}>{completeProfilePage.contact.emailLabel}<ArrowRight aria-hidden="true" /></a></Button>
            <Button asChild size="lg" variant="outline"><a href={profile.schedulingUrl} target="_blank" rel="noopener noreferrer">{completeProfilePage.contact.scheduleLabel}</a></Button>
          </div>
        </div>
        <div className="border-t border-[hsl(var(--border-strong))] pt-5 lg:col-span-4">
          <p className="type-metadata text-faint">Continue exploring</p>
          <div className="mt-3 space-y-1">
            <Link to="/projects" className="text-link flex min-h-11 items-center text-sm font-medium text-primary">{completeProfilePage.contact.projectsLabel}</Link>
            {specializationProfiles.map((specializationProfile) => (
              <Link key={specializationProfile.id} to={`/${specializationProfile.slug}`} className="text-link flex min-h-11 items-center text-sm font-medium text-primary">
                {specializationProfile.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PageContainer>
  </section>
);

export default CompleteProfileContact;
