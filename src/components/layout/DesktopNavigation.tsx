import TextLink from "@/components/common/TextLink";
import SpecializationMenu from "@/components/layout/SpecializationMenu";

interface DesktopNavigationProps {
  pathname: string;
  hash: string;
}

const DesktopNavigation = ({ pathname, hash }: DesktopNavigationProps) => {
  const isHomepage = pathname === "/";

  return (
    <nav className="hidden xl:flex items-center gap-4" aria-label="Primary navigation">
      <TextLink to="/" active={isHomepage && hash === ""}>Home</TextLink>
      <TextLink to="/projects" active={pathname === "/projects" || pathname.startsWith("/projects/")}>Work</TextLink>
      <SpecializationMenu currentPath={pathname} />
      <TextLink to="/cv/complete" active={pathname === "/cv/complete"}>Complete Profile</TextLink>
      <TextLink to="/#about" active={isHomepage && hash === "#about"}>About</TextLink>
      <TextLink to="/#contact" active={isHomepage && hash === "#contact"}>Contact</TextLink>
    </nav>
  );
};

export default DesktopNavigation;
