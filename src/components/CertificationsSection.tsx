import { useEffect, useRef, useState } from 'react';
import { Shield, Award, CheckCircle, BadgeCheck } from 'lucide-react';

const certifications = [
  {
    icon: Shield,
    name: 'Spices Board of India',
    description: 'Official certification from India\'s apex body for spice exports',
    code: 'SBI/EXP/2024',
  },
  {
    icon: Award,
    name: 'FSSAI Certified',
    description: 'Food Safety and Standards Authority of India compliance',
    code: 'FSSAI-LIC-2024',
  },
  {
    icon: BadgeCheck,
    name: 'ISO 22000:2018',
    description: 'International standard for food safety management systems',
    code: 'ISO-22000',
  },
  {
    icon: CheckCircle,
    name: 'HACCP Certified',
    description: 'Hazard Analysis Critical Control Points certification',
    code: 'HACCP/2024',
  },
];

const CertificationsSection = () => {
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

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="pattern-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal/50 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-secondary text-xs uppercase tracking-[0.4em] font-medium">
              Trust & Compliance
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">
              <span className="text-foreground">Globally </span>
              <span className="text-gradient-gold">Certified Quality</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Our commitment to excellence is backed by the most stringent
              international certifications and quality standards.
            </p>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="h-full p-8 rounded-2xl bg-charcoal border border-secondary/10 hover:border-secondary/40 transition-all duration-500 text-center">
                {/* Icon */}
                <div className="relative inline-flex mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary/20 to-transparent flex items-center justify-center border border-secondary/30 group-hover:border-secondary/60 transition-colors">
                    <cert.icon className="w-10 h-10 text-secondary" strokeWidth={1.5} />
                  </div>
                  <div className="absolute -inset-4 bg-secondary/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-lg text-foreground mb-2">
                  {cert.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {cert.description}
                </p>
                <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-widest text-secondary border border-secondary/30 rounded-full">
                  {cert.code}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Trust Badges */}
        <div
          className={`mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-muted-foreground text-sm uppercase tracking-widest">
            Also Certified:
          </span>
          {['FDA Registered', 'BRC Food Safety', 'Kosher Certified', 'Halal Approved'].map(
            (badge, index) => (
              <span
                key={index}
                className="text-secondary/70 text-sm font-medium hover:text-secondary transition-colors"
              >
                {badge}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
