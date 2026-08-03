import { ArrowRight, Award, Building2, Calendar, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { completeProfileConfiguration } from "@/data/profiles";
import { skillById, skillCategories } from "@/data/skills";
import { useDocumentMetadata } from "@/hooks/useDocumentMetadata";

const CompleteProfile = () => {
  useDocumentMetadata(completeProfileConfiguration.seoTitle, completeProfileConfiguration.seoDescription);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 lg:pt-32">
        <section className="pb-16 lg:pb-20">
          <div className="section-container">
            <div className="max-w-4xl">
              <p className="text-sm font-medium uppercase tracking-wider text-primary mb-4">
                {completeProfileConfiguration.eyebrow}
              </p>
              <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-5">
                {completeProfileConfiguration.headline}
              </h1>
              <p className="text-xl text-muted-foreground">{profile.tagline}</p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-secondary/30">
          <div className="section-container">
            <h2 className="section-title">Professional Summary</h2>
            <div className="max-w-4xl space-y-5 text-muted-foreground leading-relaxed">
              {profile.summaryParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-container">
            <h2 className="section-title mb-10">Professional Experience</h2>
            <div className="space-y-10 max-w-5xl">
              {experiences.map((experience) => (
                <article key={experience.id} className="border-t border-border pt-6">
                  <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-3">{experience.title}</h3>
                      <p className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Building2 className="w-4 h-4" />
                        {experience.company}
                      </p>
                      <p className="flex items-center gap-2 text-sm text-primary">
                        <Calendar className="w-4 h-4" />
                        {experience.period}
                      </p>
                    </div>
                    <ul className="space-y-2">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-secondary/30">
          <div className="section-container">
            <h2 className="section-title mb-10">Skills & Technology</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <article key={category.id} className="bg-card border border-border rounded-lg p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <Icon className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold">{category.name}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skillIds.map((skillId) => (
                        <span key={skillId} className="px-3 py-1.5 rounded-full bg-secondary text-xs">
                          {skillById[skillId].name}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="w-7 h-7 text-primary" />
                  <h2 className="text-2xl font-semibold">Education</h2>
                </div>
                {education.map((educationItem) => (
                  <article key={educationItem.id} className="border-t border-border pt-5">
                    <h3 className="font-semibold mb-2">{educationItem.degree}</h3>
                    <p className="text-muted-foreground mb-2">{educationItem.institution}</p>
                    <p className="text-sm text-primary">{educationItem.period}</p>
                  </article>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Award className="w-7 h-7 text-primary" />
                  <h2 className="text-2xl font-semibold">Certifications</h2>
                </div>
                <div className="space-y-4">
                  {certifications.map((certification) => (
                    <article key={certification.id} className="border-t border-border pt-4">
                      <h3 className="font-semibold text-sm mb-1">{certification.title}</h3>
                      <p className="text-sm text-primary">{certification.issuer}</p>
                      <p className="text-xs text-muted-foreground">{certification.date}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-secondary/30">
          <div className="section-container text-center">
            <h2 className="section-title">Selected Projects</h2>
            <p className="section-subtitle mx-auto mb-8">{completeProfileConfiguration.projectsSummary}</p>
            <Button asChild size="lg" className="gap-2">
              <Link to={completeProfileConfiguration.projectsCta.href}>
                {completeProfileConfiguration.projectsCta.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CompleteProfile;
