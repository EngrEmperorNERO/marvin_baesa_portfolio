import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

import PageContainer from "@/components/layout/PageContainer";
import PageShell from "@/components/layout/PageShell";
import { useDocumentMetadata } from "@/hooks/useDocumentMetadata";

const NotFound = () => {
  const location = useLocation();

  useDocumentMetadata({
    title: "Page Not Found | Marvin Baesa",
    description: "The requested page could not be found.",
    canonicalPath: null,
    noIndex: true,
  });

  useEffect(() => {
    if (import.meta.env.DEV) {
      console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    }
  }, [location.pathname]);

  return (
    <PageShell>
      <section className="flex min-h-[70vh] items-center py-28">
        <PageContainer>
          <div className="max-w-reading border-t border-[hsl(var(--border-strong))] pt-8">
            <p className="type-metadata text-primary">Error 404</p>
            <h1 className="page-title mt-4">Page not found.</h1>
            <p className="body-large mt-6 text-muted-foreground">
              The requested route is unavailable or may have moved.
            </p>
            <Link to="/" className="text-link mt-8 inline-flex min-h-11 items-center font-medium text-primary">
              Return to the main portfolio
            </Link>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
};

export default NotFound;
