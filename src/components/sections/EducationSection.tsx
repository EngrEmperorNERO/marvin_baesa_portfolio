import { GraduationCap, Calendar } from "lucide-react";
import { education } from "@/data/education";

const EducationSection = () => {
  const educationItem = education[0];

  return (
    <section id="education" className="section-padding">
      <div className="section-container">
        <div className="max-w-2xl mx-auto text-center fade-in-up">
          <div className="bg-card p-8 rounded-lg border border-border">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            
            <h2 className="section-title mb-2">Educational Background</h2>
            
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {educationItem.degree}
            </h3>
            <p className="text-muted-foreground mb-4">
              {educationItem.institution}
            </p>
            
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{educationItem.period}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
