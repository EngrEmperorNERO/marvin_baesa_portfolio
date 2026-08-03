import { Award, Calendar } from "lucide-react";
import { certifications } from "@/data/certifications";

const CertificationsSection = () => {
  return (
    <section id="certifications" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title fade-in-up">Trainings & Certifications</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            Continuous learning and professional development in data science, analytics, and cloud technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
          {certifications.map((cert) => (
            <div 
              key={cert.id}
              className="bg-card p-5 rounded-lg border border-border transition-all duration-300 hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm leading-tight mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-1">{cert.issuer}</p>
                  <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                    <Calendar className="w-3 h-3" />
                    {cert.date}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
