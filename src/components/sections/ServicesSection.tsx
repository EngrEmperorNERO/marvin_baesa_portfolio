import { services } from "@/data/services";

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="section-title fade-in-up">Services</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            Practical solutions for analytics, automation, and systems that drive measurable business outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="service-tile group cursor-default transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary/50 hover:z-10"
            >
              <div className="mb-4">
                <service.icon className="w-8 h-8 text-primary transition-all duration-300 group-hover:scale-125 group-hover:text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 transition-colors duration-300 group-hover:text-primary">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
