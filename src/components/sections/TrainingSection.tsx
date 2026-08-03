import { trainingOfferings } from "@/data/training";

const TrainingSection = () => {
  return (
    <section id="training" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title fade-in-up">Training & Coaching</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            Empowering organizations, teams, and individuals with practical data skills.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 stagger-children">
          {trainingOfferings.map((type) => (
            <div 
              key={type.id}
              className="bg-card p-8 rounded-lg border border-border text-center transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <type.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {type.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {type.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;
