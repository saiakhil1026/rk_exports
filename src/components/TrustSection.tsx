import { useEffect, useRef, useState } from 'react';
import { FlaskConical, Globe, Wheat } from 'lucide-react';

const TrustSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const trustCards = [
    {
      icon: FlaskConical,
      title: 'Certified Potency',
      subtitle: 'Lab Tested Excellence',
      description:
        'Every batch undergoes rigorous testing for SHU levels (50,000-100,000) and ASTA color values (80-200), ensuring consistent quality that meets international food safety standards.',
      stats: [
        { label: 'SHU Range', value: '50K-100K' },
        { label: 'ASTA Color', value: '80-200' },
      ],
    },
    {
      icon: Globe,
      title: 'Global Logistics',
      subtitle: 'Worldwide Delivery Network',
      description:
        'Strategic partnerships with leading shipping lines ensure timely delivery across 50+ countries. From Guntur to your warehouse, we handle every mile with care.',
      stats: [
        { label: 'Countries', value: '50+' },
        { label: 'Ports', value: '120+' },
      ],
    },
    {
      icon: Wheat,
      title: 'Heritage Quality',
      subtitle: 'Farm-Direct Sourcing',
      description:
        'We partner directly with traditional farming communities in Guntur, Warangal, and Karnataka, preserving centuries-old cultivation practices while ensuring fair trade prices.',
      stats: [
        { label: 'Partner Farms', value: '200+' },
        { label: 'Heritage', value: '100+ yrs' },
      ],
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="pattern-overlay" />
      
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 blur-[100px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-secondary text-xs uppercase tracking-[0.4em] font-medium">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">
              <span className="text-foreground">Trusted by </span>
              <span className="text-gradient-gold">Industry Leaders</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Three decades of excellence in spice export, serving food manufacturers,
              spice blenders, and distributors across the globe.
            </p>
          </div>
        </div>

        {/* Trust Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {trustCards.map((card, index) => (
            <div
              key={index}
              className={`glass-card p-8 lg:p-10 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Icon */}
              <div className="mb-6 relative">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center border border-secondary/30">
                  <card.icon className="w-8 h-8 text-secondary" />
                </div>
                <div className="absolute -inset-2 bg-secondary/10 blur-xl rounded-full opacity-50" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-2">
                {card.title}
              </h3>
              <p className="text-secondary text-sm uppercase tracking-wider mb-4">
                {card.subtitle}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {card.description}
              </p>

              {/* Stats */}
              <div className="flex gap-6 pt-6 border-t border-border/50">
                {card.stats.map((stat, statIndex) => (
                  <div key={statIndex}>
                    <div className="text-xl font-serif text-secondary font-semibold">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
