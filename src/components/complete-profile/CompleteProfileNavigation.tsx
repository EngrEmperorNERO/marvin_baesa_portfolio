import PageContainer from "@/components/layout/PageContainer";
import { completeProfilePage } from "@/data/complete-profile";

const CompleteProfileNavigation = () => (
  <nav className="sticky top-16 z-40 border-y border-border bg-background/95 backdrop-blur-sm lg:top-20" aria-label="Complete profile sections">
    <PageContainer>
      <div className="flex gap-1 overflow-x-auto py-2">
        {completeProfilePage.navigation.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="text-link inline-flex min-h-11 shrink-0 items-center px-3 text-sm font-medium text-muted-foreground hover:text-foreground">
            {item.label}
          </a>
        ))}
      </div>
    </PageContainer>
  </nav>
);

export default CompleteProfileNavigation;
