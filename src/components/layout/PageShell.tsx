import type { ReactNode } from "react";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: ReactNode;
  mainClassName?: string;
}

const PageShell = ({ children, mainClassName }: PageShellProps) => (
  <div className="min-h-screen bg-background">
    <a className="skip-link" href="#main-content">
      Skip to main content
    </a>
    <Header />
    <main id="main-content" tabIndex={-1} className={cn("outline-none", mainClassName)}>
      {children}
    </main>
    <Footer />
  </div>
);

export default PageShell;
