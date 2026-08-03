import { profile } from "@/data/profile";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} {profile.name}. All rights reserved.</p>
          <p>{profile.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
