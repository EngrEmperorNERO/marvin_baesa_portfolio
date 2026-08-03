import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { clients } from "@/data/clients";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ClientsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const scrollPositionRef = useRef(0);
  const animationRef = useRef<number>();
  const prefersReducedMotion = useReducedMotion();
  
  // Duplicate clients for seamless loop
  const duplicatedClients = [...clients, ...clients];
  const displayedClients = prefersReducedMotion ? clients : duplicatedClients;

  const scroll = (direction: 'left' | 'right') => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    const scrollAmount = 200;
    const newPosition = direction === 'left' 
      ? scrollPositionRef.current - scrollAmount 
      : scrollPositionRef.current + scrollAmount;
    
    scrollPositionRef.current = newPosition;
    scrollContainer.scrollTo({ left: newPosition, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || prefersReducedMotion) return;

    const scrollSpeed = 0.5;

    const animate = () => {
      if (!isPaused && scrollContainer) {
        scrollPositionRef.current += scrollSpeed;
        
        // Reset position for seamless loop
        const singleSetWidth = scrollContainer.scrollWidth / 2;
        if (scrollPositionRef.current >= singleSetWidth) {
          scrollPositionRef.current = 0;
        }
        if (scrollPositionRef.current < 0) {
          scrollPositionRef.current = singleSetWidth;
        }
        
        scrollContainer.scrollLeft = scrollPositionRef.current;
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused, prefersReducedMotion]);

  // Sync scroll position when user manually scrolls
  const handleScroll = () => {
    if (scrollRef.current && isPaused) {
      scrollPositionRef.current = scrollRef.current.scrollLeft;
    }
  };

  return (
    <section id="clients" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title fade-in-up">Clients I've Helped</h2>
          <p className="section-subtitle fade-in-up fade-in-up-delay-1 mx-auto">
            I've partnered with law firms, e-commerce brands, healthcare organizations, and marketing agencies across the US.
          </p>
        </div>

        {/* Horizontal Scrolling Client Logos */}
        <div className="relative mb-8">
          {/* Navigation buttons */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-card border border-border rounded-full flex items-center justify-center hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 shadow-lg"
            aria-label="Scroll client logos left"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" aria-hidden="true" />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-card border border-border rounded-full flex items-center justify-center hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 shadow-lg"
            aria-label="Scroll client logos right"
          >
            <ChevronRight className="w-5 h-5 text-foreground" aria-hidden="true" />
          </button>

          {/* Gradient fade edges */}
          <div className="absolute left-10 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-10 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
          
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto py-4 px-12 scrollbar-hide"
            style={{ scrollBehavior: 'auto' }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              setHoveredIndex(null);
            }}
            onScroll={handleScroll}
          >
            {displayedClients.map((client, index) => (
              <div 
                key={`${client.id}-${index}`}
                className={`flex-shrink-0 h-24 w-40 bg-white rounded-lg flex items-center justify-center border p-4 transition-all duration-300 cursor-pointer ${
                  hoveredIndex === index 
                    ? 'border-primary shadow-xl scale-110 z-10' 
                    : 'border-border hover:border-primary/30 hover:shadow-lg'
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img 
                  src={client.logo} 
                  alt={client.name}
                  loading="lazy"
                  className="max-h-16 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ClientsSection;
