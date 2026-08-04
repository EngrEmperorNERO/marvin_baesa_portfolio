import { useState, useEffect, useRef } from "react";
import { Mail, ArrowDown, Github, Facebook, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import marvinProfile from "@/assets/marvin-profile-512.jpg";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const socialIcons = {
  facebook: Facebook,
  github: Github,
};

// Animated counter component
const AnimatedStat = ({ value, suffix, label, index, prefersReducedMotion }: {
  value: number; 
  suffix: string; 
  label: string;
  index: number;
  prefersReducedMotion: boolean;
}) => {
  const [count, setCount] = useState(prefersReducedMotion ? value : 0);
  const [hasStarted, setHasStarted] = useState(prefersReducedMotion);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasStarted, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(value);
      return;
    }

    if (!hasStarted) return;

    const duration = 2000;
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * value);
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    // Add staggered delay based on index
    const delay = setTimeout(() => {
      animationFrame = requestAnimationFrame(animate);
    }, index * 100);

    return () => {
      clearTimeout(delay);
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [hasStarted, value, index, prefersReducedMotion]);

  return (
    <div 
      ref={ref}
      className="text-center p-4 bg-card/50 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-card hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-default"
    >
      <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
        {count}{suffix}
      </div>
      <div className="text-xs md:text-sm text-muted-foreground leading-tight">{label}</div>
    </div>
  );
};

const HeroSection = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center hero-gradient-bg relative">
      <div className="section-container py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="fade-in-up">
              <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
                {profile.heroEyebrow}
              </p>
            </div>
            
            <h1 className="fade-in-up fade-in-up-delay-1 text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-4 leading-tight">
              {profile.name}
            </h1>
            
            <p className="fade-in-up fade-in-up-delay-2 text-xl md:text-2xl text-muted-foreground mb-4">
              {profile.professionalTitle}
            </p>
            
            <p className="fade-in-up fade-in-up-delay-2 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed">
              {profile.tagline}
            </p>

            <div className="fade-in-up fade-in-up-delay-3 flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              <a href={`mailto:${profile.email}`}>
                <Button size="lg" className="gap-2">
                  <Mail className="w-4 h-4" />
                  Get in Touch
                </Button>
              </a>
              <a href={profile.schedulingUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="gap-2">
                  <Calendar className="w-4 h-4" />
                  Schedule a Discovery Call
                </Button>
              </a>
            </div>

            {/* Social Links */}
            <div className="fade-in-up fade-in-up-delay-3 flex justify-center lg:justify-start gap-4 mb-8">
              {profile.socialLinks.map((link) => {
                const SocialIcon = socialIcons[link.platform];
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.platform} profile`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <SocialIcon className="w-5 h-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <button 
              onClick={scrollToServices}
              className="fade-in-up fade-in-up-delay-3 inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <span className="text-sm">Explore Services</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>

          <div className="fade-in-up fade-in-up-delay-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                {/* Skeleton loader */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-muted animate-pulse rounded-full" />
                )}
                <img 
                  src={marvinProfile} 
                  alt={`${profile.name} - ${profile.professionalTitle}`}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onLoad={() => setImageLoaded(true)}
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 fade-in-up fade-in-up-delay-3">
          {profile.stats.map((stat, index) => (
            <AnimatedStat 
              key={stat.id}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
