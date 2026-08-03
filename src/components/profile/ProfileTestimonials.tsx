import { Quote } from "lucide-react";
import type { Testimonial } from "@/types/portfolio";

interface ProfileTestimonialsProps {
  selectedTestimonials: Testimonial[];
}

const ProfileTestimonials = ({ selectedTestimonials }: ProfileTestimonialsProps) => (
  <section className="section-padding">
    <div className="section-container">
      <div className="max-w-3xl mb-12">
        <h2 className="section-title">Relevant Testimonials</h2>
        <p className="section-subtitle">Feedback from leaders and teams represented in the canonical portfolio record.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedTestimonials.map((testimonial) => (
          <figure key={testimonial.id} className="border border-border rounded-lg p-6 bg-card">
            <Quote className="w-8 h-8 text-primary/30 mb-4" />
            <blockquote className="text-sm text-muted-foreground leading-relaxed mb-6">
              “{testimonial.quote}”
            </blockquote>
            <figcaption className="border-t border-border pt-4">
              <p className="font-semibold">{testimonial.author}</p>
              <p className="text-sm text-primary">{testimonial.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default ProfileTestimonials;
