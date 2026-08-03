import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import DesktopNavigation from "@/components/layout/DesktopNavigation";
import MobileNavigation from "@/components/layout/MobileNavigation";
import PageContainer from "@/components/layout/PageContainer";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const Header = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const isHomepage = location.pathname === "/";
  const prefersReducedMotion = useReducedMotion();
  const scrollBehavior = prefersReducedMotion ? "auto" : "smooth";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHomepage || !location.hash) return;

    const animationFrame = requestAnimationFrame(() => {
      document.querySelector(location.hash)?.scrollIntoView({ behavior: scrollBehavior });
    });

    return () => cancelAnimationFrame(animationFrame);
  }, [isHomepage, location.hash, scrollBehavior]);

  const brand = (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center border border-primary/30 bg-accent">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 12l4-4 4 4 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="type-metadata text-faint">{profile.brandEyebrow}</span>
        <span className="mt-1 text-sm font-semibold tracking-[0.08em] text-foreground">{profile.brandName}</span>
      </div>
    </div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-background/95 backdrop-blur-sm transition-colors duration-200 ${
        isScrolled ? "border-[hsl(var(--border-strong))]" : "border-border/70"
      }`}
    >
      <PageContainer className="flex h-16 items-center justify-between lg:h-20">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center transition-opacity hover:opacity-80"
          aria-label={isHomepage ? "Marvin Baesa, home" : "Return to main landing page"}
        >
          {brand}
        </Link>
        <DesktopNavigation pathname={location.pathname} hash={location.hash} />
        <MobileNavigation pathname={location.pathname} hash={location.hash} />
      </PageContainer>
    </header>
  );
};

export default Header;
