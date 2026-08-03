import { Mail, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

const CTASection = () => {
  return (
    <section id="contact" className="section-padding bg-foreground text-primary-foreground">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-semibold mb-4 fade-in-up">
            {profile.ctaHeading}
          </h2>
          <p className="text-lg opacity-80 mb-10 fade-in-up fade-in-up-delay-1">
            {profile.ctaBody}
          </p>

          <div className="flex flex-wrap justify-center gap-4 fade-in-up fade-in-up-delay-2">
            <a href={`mailto:${profile.email}`}>
              <Button 
                size="lg" 
                className="gap-2 bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
              >
                <Mail className="w-4 h-4" />
                {profile.email}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
            <a href={profile.schedulingUrl} target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg" 
                className="gap-2 bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground"
              >
                <Calendar className="w-4 h-4" />
                Schedule a Discovery Call
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
