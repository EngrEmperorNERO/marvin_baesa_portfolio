import { Link, useLocation } from "react-router-dom";
import PageContainer from "@/components/layout/PageContainer";
import { profile } from "@/data/profile";

const Footer = () => {
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border bg-background">
      <PageContainer>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} {profile.name}. All rights reserved.</p>
          {location.pathname === "/" ? (
            <p>{profile.footerTagline}</p>
          ) : (
            <Link to="/" className="hover:text-foreground transition-colors">
              {profile.footerTagline}
            </Link>
          )}
        </div>
      </PageContainer>
    </footer>
  );
};

export default Footer;
