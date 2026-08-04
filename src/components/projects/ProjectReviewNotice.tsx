import PageContainer from "@/components/layout/PageContainer";
import { projectPage } from "@/data/project-page";
import type { CaseStudyReadiness } from "@/types/portfolio";

interface ProjectReviewNoticeProps {
  readiness: CaseStudyReadiness;
}

const ProjectReviewNotice = ({ readiness }: ProjectReviewNoticeProps) => {
  if (readiness === "ready") return null;

  const message = readiness === "partial"
    ? projectPage.detail.partialNotice
    : readiness === "blocked"
      ? projectPage.detail.blockedNotice
      : projectPage.detail.previewNotice;

  return (
    <aside className="border-b border-border bg-accent/55 py-6" aria-label="Project documentation status">
      <PageContainer>
        <p className="max-w-reading text-sm leading-relaxed text-muted-foreground">{message}</p>
      </PageContainer>
    </aside>
  );
};

export default ProjectReviewNotice;
