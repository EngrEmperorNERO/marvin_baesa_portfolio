import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { experiences } from "@/data/experience";
import { profileInterfaceCopy } from "@/data/profiles";
import { projects } from "@/data/projects";
import type { SpecializationProfile } from "@/types/profile";

interface CapabilityEvidenceProps {
  specializationProfile: SpecializationProfile;
}

const CapabilityEvidence = ({ specializationProfile }: CapabilityEvidenceProps) => {
  const copy = specializationProfile.sectionCopy.evidence;
  const experienceById = new Map(experiences.map((experience) => [experience.id, experience]));
  const projectById = new Map(projects.map((project) => [project.id, project]));

  return (
    <section className="section-padding">
      <PageContainer>
        <SectionHeader label={copy.label} title={copy.title} description={copy.description} className="mb-12 lg:mb-16" />
        <div className="grid gap-x-10 md:grid-cols-2">
          {specializationProfile.evidenceItems.map((item, index) => {
            const projectTitles = item.projectIds?.flatMap((projectId) => {
              const project = projectById.get(projectId);
              return project ? [project.title] : [];
            }) ?? [];
            const companyNames = item.experienceIds?.flatMap((experienceId) => {
              const experience = experienceById.get(experienceId);
              return experience ? [experience.company] : [];
            }) ?? [];

            return (
              <article key={item.id} className="border-t border-[hsl(var(--border-strong))] py-7">
                <p className="type-metadata-mono text-primary">{profileInterfaceCopy.evidenceItemLabel} {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-foreground">{item.statement}</h3>
                {projectTitles.length > 0 && <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{profileInterfaceCopy.projectPreviewsLabel}: {projectTitles.join(", ")}</p>}
                {companyNames.length > 0 && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{profileInterfaceCopy.experienceLabel}: {companyNames.join(", ")}</p>}
              </article>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
};

export default CapabilityEvidence;
