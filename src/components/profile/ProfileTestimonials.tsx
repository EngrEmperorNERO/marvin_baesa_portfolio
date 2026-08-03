import { Quote } from "lucide-react";
import SectionHeader from "@/components/common/SectionHeader";
import EditorialGrid from "@/components/layout/EditorialGrid";
import type { Testimonial } from "@/types/portfolio";

interface ProfileTestimonialsProps {
  selectedTestimonials: Testimonial[];
}

const ProfileTestimonials = ({ selectedTestimonials }: ProfileTestimonialsProps) => (
  <section className="section-padding">
    <div className="section-container">
      <SectionHeader
        className="mb-12"
        title="Relevant Testimonials"
        description="Feedback from leaders and teams represented in the canonical portfolio record."
      />
      <EditorialGrid>
        {selectedTestimonials.map((testimonial) => (
          <figure key={testimonial.id} className="col-span-4 border border-border rounded-lg p-6 bg-card">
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
      </EditorialGrid>
    </div>
  </section>
);

export default ProfileTestimonials;
