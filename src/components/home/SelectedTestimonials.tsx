import SectionHeader from "@/components/common/SectionHeader";
import PageContainer from "@/components/layout/PageContainer";
import { homepage } from "@/data/homepage";
import { testimonials } from "@/data/testimonials";

const SelectedTestimonials = () => {
  const testimonialById = new Map(testimonials.map((testimonial) => [testimonial.id, testimonial]));
  const selectedTestimonials = homepage.testimonials.testimonialIds.flatMap((testimonialId) => {
    const testimonial = testimonialById.get(testimonialId);
    return testimonial ? [testimonial] : [];
  });

  return (
    <section id="testimonials" className="section-padding bg-secondary/55">
      <PageContainer>
        <SectionHeader
          label={homepage.testimonials.section.label}
          title={homepage.testimonials.section.title}
          className="mb-12 lg:mb-16"
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {selectedTestimonials.map((testimonial) => (
            <figure key={testimonial.id} className="border-t border-[hsl(var(--border-strong))] pt-7">
              <blockquote className="text-xl leading-relaxed tracking-tight text-foreground sm:text-2xl">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-7 border-l-2 border-primary pl-4">
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="mt-1 text-sm text-muted-foreground">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </PageContainer>
    </section>
  );
};

export default SelectedTestimonials;
