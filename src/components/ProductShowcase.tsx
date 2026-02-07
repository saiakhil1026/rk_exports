import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import chilliTeja from '@/assets/chilli-teja.jpg';
import chilliKashmiri from '@/assets/chilli-kashmiri.jpg';
import chilliByadgi from '@/assets/chilli-byadgi.jpg';
import chilliSannam from '@/assets/chilli-sannam.jpg';

const products = [
  {
    id: 1,
    name: 'Teja S17',
    origin: 'Guntur, Andhra Pradesh',
    image: chilliTeja,
    description: 'The hottest variety with exceptional pungency, ideal for hot sauces and industrial applications.',
    specs: {
      shu: '75,000 - 100,000',
      asta: '40 - 60',
      moisture: '≤ 12%',
      length: '5-9 cm',
    },
    heatLevel: 5,
    badge: 'Most Popular',
  },
  {
    id: 2,
    name: 'Kashmiri',
    origin: 'Kashmir Valley',
    image: chilliKashmiri,
    description: 'Prized for its deep red color and mild heat, perfect for tandoori dishes and curry powders.',
    specs: {
      shu: '1,000 - 2,000',
      asta: '180 - 220',
      moisture: '≤ 10%',
      length: '8-12 cm',
    },
    heatLevel: 1,
    badge: 'Best Color',
  },
  {
    id: 3,
    name: 'Byadgi',
    origin: 'Karnataka',
    image: chilliByadgi,
    description: 'Known for its wrinkled skin and intense color, a staple in South Indian cuisine.',
    specs: {
      shu: '8,000 - 15,000',
      asta: '120 - 160',
      moisture: '≤ 11%',
      length: '10-15 cm',
    },
    heatLevel: 2,
    badge: 'Premium Grade',
  },
  {
    id: 4,
    name: 'Sannam S4',
    origin: 'Guntur, Andhra Pradesh',
    image: chilliSannam,
    description: 'Versatile variety with balanced heat and color, widely used in spice blends worldwide.',
    specs: {
      shu: '35,000 - 50,000',
      asta: '70 - 100',
      moisture: '≤ 12%',
      length: '6-9 cm',
    },
    heatLevel: 4,
    badge: 'Best Value',
  },
];

const ProductShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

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

  const scrollToCard = (index: number) => {
    setActiveIndex(index);
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.children[0]?.clientWidth || 0;
      const gap = 24;
      carouselRef.current.scrollTo({
        left: index * (cardWidth + gap),
        behavior: 'smooth',
      });
    }
  };

  const handlePrev = () => {
    const newIndex = activeIndex > 0 ? activeIndex - 1 : products.length - 1;
    scrollToCard(newIndex);
  };

  const handleNext = () => {
    const newIndex = activeIndex < products.length - 1 ? activeIndex + 1 : 0;
    scrollToCard(newIndex);
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden bg-charcoal-deep"
    >
      {/* Background */}
      <div className="absolute inset-0 mandala-pattern opacity-20" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/5 blur-[150px] rounded-full -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="text-secondary text-xs uppercase tracking-[0.4em] font-medium">
              Product Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4">
              <span className="text-foreground">Premium </span>
              <span className="text-gradient-gold">Chilli Varieties</span>
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div
            className={`flex gap-4 mt-6 md:mt-0 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-secondary/30 flex items-center justify-center text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-secondary/30 flex items-center justify-center text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Product Carousel */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto scroll-snap-x hide-scrollbar pb-4"
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`flex-shrink-0 w-[320px] sm:w-[360px] scroll-snap-center transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="luxury-card h-full">
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-3 py-1 text-[10px] uppercase tracking-wider font-semibold bg-secondary text-secondary-foreground rounded-full">
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Heat Level */}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Flame
                        key={i}
                        size={14}
                        className={`${
                          i < product.heatLevel
                            ? 'text-primary fill-primary'
                            : 'text-muted/30'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-xs text-muted-foreground">
                      Heat Level
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-foreground mb-1">
                    {product.name}
                  </h3>
                  <p className="text-secondary text-sm mb-3">{product.origin}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Specifications */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/30">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key}>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider">
                          {key === 'shu' ? 'SHU' : key === 'asta' ? 'ASTA' : key.charAt(0).toUpperCase() + key.slice(1)}
                        </div>
                        <div className="text-sm text-foreground font-medium mt-1">
                          {value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToCard(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? 'bg-secondary w-8'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
