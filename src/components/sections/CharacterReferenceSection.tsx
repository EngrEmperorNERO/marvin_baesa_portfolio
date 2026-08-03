import { User, Mail, Building } from "lucide-react";
import { references } from "@/data/references";

const CharacterReferenceSection = () => {
  return (
    <section id="references" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title fade-in-up">Character References</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            Professional references available upon request.
          </p>
        </div>

        <div className="grid md:grid-cols-4 lg:grid-cols-4 gap-6 max-w-6xl mx-auto stagger-children">
          {references.map((ref) => (
            <div 
              key={ref.id}
              className="bg-card p-6 rounded-lg border border-border transition-all duration-300 hover:border-primary/30 hover:shadow-lg text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-1">{ref.name}</h3>
              <p className="text-primary text-sm font-medium mb-2">{ref.role}</p>
              <div className="flex items-center justify-center gap-1.5 text-muted-foreground text-xs mb-4">
                <Building className="w-3 h-3" />
                <span className="line-clamp-2">{ref.company}</span>
              </div>
              {ref.email && (
                <div className="text-sm">
                  <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <a href={`mailto:${ref.email}`} className="hover:underline text-xs break-all">{ref.email}</a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CharacterReferenceSection;
