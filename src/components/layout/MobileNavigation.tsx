import { Menu } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { specializationProfiles } from "@/data/profiles";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  pathname: string;
  hash: string;
}

const MobileNavLink = ({
  to,
  active,
  children,
}: {
  to: string;
  active: boolean;
  children: ReactNode;
}) => (
  <SheetClose asChild>
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center border-l-2 px-4 py-2 text-base transition-colors",
        active
          ? "border-primary bg-accent text-foreground"
          : "border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      {children}
    </Link>
  </SheetClose>
);

const MobileNavigation = ({ pathname, hash }: MobileNavigationProps) => {
  const isHomepage = pathname === "/";

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-11 w-11 xl:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-[min(92vw,26rem)] flex-col border-l-[hsl(var(--border-strong))] p-0">
        <SheetHeader className="border-b border-border px-6 pb-5 pt-7 text-left">
          <SheetTitle className="type-subsection">Navigation</SheetTitle>
          <SheetDescription>Choose a page or professional specialization.</SheetDescription>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Mobile navigation">
          <div className="space-y-1">
            <MobileNavLink to="/" active={isHomepage && hash === ""}>Home</MobileNavLink>
            <MobileNavLink to="/projects" active={pathname === "/projects" || pathname.startsWith("/projects/")}>Work</MobileNavLink>
            <MobileNavLink to="/cv/complete" active={pathname === "/cv/complete"}>Complete Profile</MobileNavLink>
            <MobileNavLink to="/#about" active={isHomepage && hash === "#about"}>About</MobileNavLink>
            <MobileNavLink to="/#contact" active={isHomepage && hash === "#contact"}>Contact</MobileNavLink>
          </div>

          <div className="mt-7 border-t border-border pt-6">
            <p className="type-metadata px-4 text-faint">Specializations</p>
            <div className="mt-3 space-y-1">
              {specializationProfiles.map((specializationProfile) => (
                <MobileNavLink
                  key={specializationProfile.id}
                  to={`/${specializationProfile.slug}`}
                  active={pathname === `/${specializationProfile.slug}`}
                >
                  {specializationProfile.label}
                </MobileNavLink>
              ))}
            </div>
          </div>
        </nav>

        <div className="border-t border-border px-6 py-5">
          <p className="type-metadata-mono text-faint">Data · Automation · Systems</p>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNavigation;
