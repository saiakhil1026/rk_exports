import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';

const ContactSection = () => {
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

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Visit Us',
      content: (
        <a
          href="https://www.google.com/maps/search/?api=1&query=D.NO.:105,BESIDE+KAMADHENU+COLD+STORAGE,+RAMALAYAM+STREET+ADARSH+NAGAR+ROAD,G.T.ROAD,GUNTUR-522005,A.P,INDIA"
          target="_blank"
          rel="noopener noreferrer"
          className="group/link block bg-secondary/5 hover:bg-secondary/10 p-4 rounded-lg border border-secondary/10 hover:border-secondary/30 transition-all duration-300"
        >
          <p className="text-foreground font-medium mb-1">D.NO.: 105, Beside Kamadhenu Cold Storage</p>
          <p className="text-muted-foreground group-hover/link:text-foreground transition-colors">Ramalayam Street, Adarsh Nagar Road</p>
          <p className="text-muted-foreground group-hover/link:text-foreground transition-colors">G.T. Road, Guntur - 522005</p>
          <p className="text-muted-foreground group-hover/link:text-foreground transition-colors">Andhra Pradesh, India</p>
        </a>
      ),
    },
    {
      icon: Phone,
      label: 'Call Us',
      content: (
        <div className="flex flex-col gap-3">
          {[
            { name: 'RK', number: '+91 7388988111', link: 'tel:+917388988111' },
            { name: 'RK', number: '+91 9709703111', link: 'tel:+919709703111' },
            { name: 'VVS', number: '+91 9346981653', link: 'tel:+919346981653' }
          ].map((phone, idx) => (
            <a
              key={idx}
              href={phone.link}
              className="flex items-center justify-between bg-secondary/5 hover:bg-secondary/10 p-3 rounded-lg border border-secondary/10 hover:border-secondary/30 transition-all duration-300 group/phone"
            >
              <span className="text-muted-foreground group-hover/phone:text-secondary transition-colors text-sm font-medium tracking-wider">{phone.name}</span>
              <span className="text-foreground font-medium">{phone.number}</span>
            </a>
          ))}
        </div>
      ),
    },
    {
      icon: Mail,
      label: 'Email Us',
      content: (
        <a
          href="mailto:rkexportsgnt@gmail.com"
          className="block bg-secondary/5 hover:bg-secondary/10 p-4 rounded-lg border border-secondary/10 hover:border-secondary/30 transition-all duration-300 group/email"
        >
          <span className="text-foreground font-medium group-hover/email:text-secondary transition-colors block text-center">
            rkexportsgnt@gmail.com
          </span>
        </a>
      ),
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-charcoal-deep" />
      <div className="mandala-pattern opacity-20" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[150px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Info */}
          <div
            className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
          >
            <span className="text-secondary text-xs uppercase tracking-[0.4em] font-medium">
              Get In Touch
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mt-4 mb-6">
              <span className="text-foreground">Request Your </span>
              <span className="text-gradient-gold">Export Quote</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Ready to source premium Indian chillies? Our export specialists are
              available to discuss your requirements, provide samples, and arrange
              competitive pricing for bulk orders.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 text-secondary">
                      <item.icon size={20} />
                    </div>
                    <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">
                      {item.label}
                    </p>
                  </div>
                  <div className="pl-3 border-l-2 border-secondary/10 ml-5">
                    {item.content}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
          >
            <div className="glass-card p-8 lg:p-10">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="John Smith"
                      className="w-full px-4 py-3 bg-charcoal border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Spices Ltd."
                      className="w-full px-4 py-3 bg-charcoal border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 bg-charcoal border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 234 567 8900"
                      className="w-full px-4 py-3 bg-charcoal border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Product Interest
                  </label>
                  <select className="w-full px-4 py-3 bg-charcoal border border-border/50 rounded-lg text-foreground focus:outline-none focus:border-secondary transition-colors">
                    <option value="">Select a product...</option>
                    <option value="teja">Teja S17</option>
                    <option value="sannam">Sannam S4</option>
                    <option value="byadgi">Byadgi</option>
                    <option value="kashmiri">Kashmiri</option>
                    <option value="multiple">Multiple Products</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your requirements, quantity needed, preferred shipping terms..."
                    className="w-full px-4 py-3 bg-charcoal border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-secondary transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-gold rounded-lg flex items-center justify-center gap-2 group"
                >
                  <span>Send Inquiry</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
