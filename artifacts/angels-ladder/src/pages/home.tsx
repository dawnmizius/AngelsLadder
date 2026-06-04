import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import QuoteModal from "@/components/quote-modal";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity1 = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="dark bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-primary-foreground">
      {/* HEADER */}
      <header className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/assets/logo-circle.png" alt="Angels Ladder Icon" className="w-10 h-10 object-contain" />
            <span className="font-serif tracking-widest text-lg md:text-xl font-bold uppercase text-primary">Angels Ladder</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#vision" className="hover:text-primary transition-colors uppercase text-xs tracking-widest">The Vision</a>
            <a href="#services" className="hover:text-primary transition-colors uppercase text-xs tracking-widest">Services</a>
            <a href="#contact" className="hover:text-primary transition-colors uppercase text-xs tracking-widest">Contact</a>
            <button 
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-sm hover:bg-primary/90 transition-colors uppercase tracking-widest font-bold text-xs"
            >
              Book a Free Quote
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: y1, opacity: opacity1 }} className="absolute inset-0 z-0">
          <img src="/assets/hero-photo.jpg" alt="Sunbeams over ocean" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/60 md:bg-background/40 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        </motion.div>
        
        <div className="relative z-10 container mx-auto px-4 md:px-8 text-center pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <h2 className="text-primary font-serif italic tracking-widest text-sm md:text-base mb-4">OWNER / JAKE</h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-white drop-shadow-lg leading-[1.1]">
              Clarity in <br/><span className="text-primary italic font-light">Every Pane</span>
            </h1>
            <p className="text-lg md:text-2xl text-foreground/80 max-w-2xl mx-auto leading-relaxed mt-8 drop-shadow-md">
              Premium window cleaning services for New Zealand. Experience the moment light cuts through the clouds and makes everything gleam.
            </p>
            
            <div className="pt-12 flex flex-col md:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => setIsQuoteModalOpen(true)}
                className="group relative px-8 py-4 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-widest rounded-sm overflow-hidden hover:scale-105 transition-all duration-500 shadow-[0_0_40px_-10px_rgba(255,183,0,0.4)] hover:shadow-[0_0_60px_-10px_rgba(255,183,0,0.6)]"
              >
                <span className="relative z-10">Request a Quote</span>
                <div className="absolute inset-0 h-full w-full bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
          <div className="w-[1px] h-12 bg-border relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 48] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-primary"
            />
          </div>
        </motion.div>
      </section>

      {/* THE VISION SECTION */}
      <section id="vision" className="py-32 md:py-48 bg-background relative z-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center max-w-6xl mx-auto">
            <FadeIn>
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden group">
                <img src="/assets/business-card.png" alt="Angels Ladder Business Card" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000" />
                <div className="absolute inset-0 border border-primary/20 m-4 pointer-events-none"></div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="space-y-8">
              <h3 className="text-primary font-serif italic tracking-widest text-sm uppercase">The Vision</h3>
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">Letting the light in requires <span className="text-primary italic font-light">precision</span>.</h2>
              <div className="w-12 h-[1px] bg-primary"></div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                "Angels Ladder" refers to crepuscular rays—those dramatic beams of sunlight that break through storm clouds to illuminate the earth. It is a moment of revelation.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                As the owner, Jake believes that cleaning windows is more than maintenance; it's about removing the barriers between you and the light. It's about bringing clarity back to your home or business, allowing you to see the world outside with perfect sharpness.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-32 bg-[#141210] relative z-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <FadeIn className="text-center space-y-6 mb-24">
            <h3 className="text-primary font-serif italic tracking-widest text-sm uppercase">Expertise</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Uncompromising Standard</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Residential",
                desc: "Bring life back to your living spaces. We treat your home with the utmost respect, delivering streak-free clarity that transforms how your rooms feel.",
                icon: "01"
              },
              {
                title: "Commercial",
                desc: "Your business front is your first impression. We ensure your storefront or office building reflects the professionalism and quality of your work.",
                icon: "02"
              },
              {
                title: "High Rise & Complex",
                desc: "No angle is too difficult. Equipped for challenging access points, we bring our meticulous standards to architectural builds and complex structures.",
                icon: "03"
              }
            ].map((service, i) => (
              <FadeIn key={i} delay={i * 0.2}>
                <div className="group border border-white/5 bg-background/50 p-10 h-full hover:border-primary/30 transition-colors duration-500 rounded-sm relative overflow-hidden">
                  <div className="text-primary/20 text-6xl font-serif italic mb-8 group-hover:text-primary transition-colors duration-500">{service.icon}</div>
                  <h4 className="text-2xl font-serif font-bold mb-4 text-white group-hover:text-primary transition-colors">{service.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 md:py-48 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="/assets/hero-photo.jpg" alt="Background" className="w-full h-full object-cover grayscale blur-sm" />
          <div className="absolute inset-0 bg-background/90"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <FadeIn className="max-w-3xl mx-auto space-y-10">
            <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
              Ready for <span className="text-primary italic font-light">clarity</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto">
              Contact Jake today to arrange a complimentary assessment of your property.
            </p>
            <div className="pt-8">
              <button 
                onClick={() => setIsQuoteModalOpen(true)}
                className="px-10 py-5 bg-white text-background text-sm font-bold uppercase tracking-widest rounded-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Book a Free Quote
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#0c0a08] pt-24 pb-12 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <img src="/assets/logo-circle.png" alt="Angels Ladder Icon" className="w-12 h-12 object-contain" />
                <span className="font-serif tracking-widest text-xl font-bold uppercase text-white">Angels Ladder</span>
              </div>
              <p className="text-muted-foreground max-w-sm leading-relaxed">
                Premium window cleaning services across New Zealand. We take pride in letting light into people's homes.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Contact</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="tel:0211597119" className="hover:text-primary transition-colors">021 159 7119</a></li>
                <li><a href="mailto:aslwindowcleaner@gmail.com" className="hover:text-primary transition-colors break-all">aslwindowcleaner@gmail.com</a></li>
                <li>New Zealand</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Owner</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="font-serif italic text-lg text-primary">Jake</li>
                <li>Dedicated to unmatched clarity and service.</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground/60">
            <p>&copy; {new Date().getFullYear()} Angels Ladder. All rights reserved.</p>
            <p className="tracking-widest uppercase text-xs">Clarity in Every Pane</p>
          </div>
        </div>
      </footer>

      {/* Quote Modal */}
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </div>
  );
}