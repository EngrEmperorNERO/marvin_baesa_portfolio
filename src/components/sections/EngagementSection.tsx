import { engagementModels } from "@/data/engagement";

const EngagementSection = () => {
  return (
    <section id="engagement" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title fade-in-up">How I Work</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            Flexible engagement models designed to match your needs—whether it's a single project or ongoing partnership.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 stagger-children">
          {engagementModels.map((model) => (
            <div 
              key={model.id}
              className="bg-card p-8 rounded-lg border border-border text-center transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <model.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {model.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {model.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngagementSection;
