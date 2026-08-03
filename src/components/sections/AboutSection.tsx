import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";

const AboutSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="fade-in-up">
            <Collapsible open={isOpen} onOpenChange={setIsOpen}>
              <CollapsibleTrigger className="w-full group cursor-pointer">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <h2 className="section-title text-center mb-0">Professional Summary</h2>
                  <ChevronDown 
                    className={`w-6 h-6 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                  />
                </div>
              </CollapsibleTrigger>
              
              <CollapsibleContent className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
                <div className="fade-in-up fade-in-up-delay-2 space-y-6 text-lg text-muted-foreground leading-relaxed">
                  {profile.summaryParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
