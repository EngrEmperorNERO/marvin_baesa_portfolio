import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title fade-in-up">What My Clients Say</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            Feedback from leaders and teams I've worked with.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-card p-6 rounded-lg border border-border transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <blockquote className="text-muted-foreground text-sm leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-primary">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
