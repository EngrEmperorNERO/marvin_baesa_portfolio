import { CalendarDays, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/PageContainer";
import { completeProfilePage } from "@/data/complete-profile";
import { profile } from "@/data/profile";
import { specializationProfiles } from "@/data/profiles";

const CompleteProfileHeader = () => (
  <header className="pb-12 pt-28 lg:pb-16 lg:pt-36">
    <PageContainer>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="type-metadata text-primary">{completeProfilePage.eyebrow}</p>
          <h1 className="page-title mt-4">{profile.name}</h1>
          <p className="mt-4 text-xl font-medium text-foreground">{profile.professionalTitle}</p>
          <p className="body-large mt-6 max-w-reading text-muted-foreground">{completeProfilePage.positioning}</p>
        </div>
        <div className="border-t border-[hsl(var(--border-strong))] pt-5 lg:col-span-4">
          <p className="type-metadata-mono text-faint">Contact and location</p>
          <div className="mt-4 space-y-1 text-sm">
            <p className="flex min-h-11 items-center gap-3 text-muted-foreground"><MapPin className="h-4 w-4 text-primary" aria-hidden="true" />{completeProfilePage.location}</p>
            <a href={`mailto:${profile.email}`} className="text-link flex min-h-11 items-center gap-3 text-muted-foreground"><Mail className="h-4 w-4 text-primary" aria-hidden="true" />{profile.email}</a>
            <a href={profile.schedulingUrl} target="_blank" rel="noopener noreferrer" className="text-link flex min-h-11 items-center gap-3 text-muted-foreground"><CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />Schedule a conversation</a>
            {profile.socialLinks.map((socialLink) => (
              <a key={socialLink.id} href={socialLink.href} target="_blank" rel="noopener noreferrer" className="text-link flex min-h-11 items-center text-muted-foreground">
                {completeProfilePage.socialLabels[socialLink.platform]}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-border pt-6">
        <p className="type-metadata text-faint">Explore a focused profile</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          {specializationProfiles.map((specializationProfile) => (
            <Link key={specializationProfile.id} to={`/${specializationProfile.slug}`} className="text-link inline-flex min-h-11 items-center text-sm font-medium text-primary">
              {specializationProfile.label}
            </Link>
          ))}
          <Link to="/projects" className="text-link inline-flex min-h-11 items-center text-sm font-medium text-primary">Project library</Link>
        </div>
      </div>
    </PageContainer>
  </header>
);

export default CompleteProfileHeader;
