import { motion } from 'framer-motion';
import { Phone, Instagram } from 'lucide-react';

export default function CTAFooter() {
  return (
    <footer className="relative bg-obsidian pt-[clamp(6rem,12vw,10rem)] pb-8 overflow-hidden border-t border-chrome/10" aria-label="Site footer and final call to action">
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col">
        
        {/* ── THE CTA (Clean & Uninterrupted) ── */}
        <motion.div 
          className="flex flex-col items-center text-center mb-24 md:mb-32"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-[60px] h-[1px] bg-brand-amber mb-8" aria-hidden="true" />
          
          <h2 className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] tracking-tight text-ivory uppercase mb-8">
            Your car deserves <br className="hidden md:block" />
            <span className="text-brand-molten">more</span> than a wash.
          </h2>

          <p className="text-steel text-base md:text-lg leading-relaxed max-w-2xl font-light mb-10">
            Let's talk about what your paint actually needs. No pressure, no volume-shop upselling—just an honest assessment and the right timeline for perfection.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
            {/* Primary Action */}
            <a 
              href="#contact" 
              className="w-full sm:w-auto inline-flex items-center justify-center h-[52px] px-[36px] border border-brand-amber rounded-[4px] overflow-hidden group relative focus:outline-none focus:ring-2 focus:ring-brand-molten"
            >
              <span className="absolute inset-0 bg-gradient-forge translate-y-[102%] group-hover:translate-y-0 transition-transform duration-[0.42s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <span className="relative z-10 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] uppercase text-ivory group-hover:text-obsidian transition-colors duration-300 delay-75">
                Start Your Booking
                <span className="text-lg leading-none transform group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true">→</span>
              </span>
            </a>

            {/* Secondary Action */}
            <a 
              href="#gallery" 
              className="w-full sm:w-auto inline-flex items-center justify-center h-[52px] px-[36px] border border-chrome/20 rounded-[4px] overflow-hidden group relative transition-colors duration-300 hover:border-chrome/50 focus:outline-none focus:ring-2 focus:ring-chrome/50"
            >
              <span className="absolute inset-0 bg-chrome/5 translate-y-[102%] group-hover:translate-y-0 transition-transform duration-[0.42s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <span className="relative z-10 text-[11px] font-bold tracking-[0.16em] uppercase text-ivory transition-colors duration-300">
                View The Archive
              </span>
            </a>
          </div>
        </motion.div>

        {/* ── THE SUMMARIZED FOOTER ── */}
        <motion.div
          className="border-t border-chrome/10 pt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            
            {/* Left Side: Brand, Description, Icons */}
            <div className="max-w-sm flex flex-col gap-6">
              {/* Logo - Updated to exact path */}
              <img 
                src="/images/logo_sdd.png" 
                alt="Scrub-A-Dub Detailing Logo" 
                className="h-10 md:h-12 w-auto object-contain object-left"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                }}
              />
              <h3 className="hidden font-display text-3xl tracking-widest text-ivory uppercase">
                Scrub-A-Dub Detailing
              </h3>

              {/* Short Description */}
              <p className="text-steel text-sm leading-relaxed font-light">
                Precision automotive detailing and correction. We bring the mobile studio to your driveway, or you can drop it off at our shop. Zero compromises.
              </p>

              {/* Icon-Only Socials - Updated to rounded-[4px] */}
              <div className="flex items-center gap-5 pt-2">
                <a 
                  href="https://www.instagram.com/scrubadubdetailing/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-[4px] border border-chrome/20 flex items-center justify-center text-steel hover:text-brand-molten hover:border-brand-molten transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.5} />
                </a>
                <a 
                  href="tel:+15053015742" 
                  className="w-10 h-10 rounded-[4px] border border-chrome/20 flex items-center justify-center text-steel hover:text-brand-molten hover:border-brand-molten transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten"
                  aria-label="Phone"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Right Side: Location & Schedule */}
            <div className="flex flex-col md:text-right gap-6">
              <div>
                <h4 className="text-ivory font-bold tracking-widest uppercase text-[10px] mb-3">
                  Location
                </h4>
                <p className="text-steel text-sm font-light leading-relaxed">
                  <span className="text-ivory font-medium block mb-1">Mobile & In-Shop:</span>
                  716 Old Coors Dr SW<br />
                  Albuquerque, NM
                </p>
              </div>

              <div>
                <h4 className="text-ivory font-bold tracking-widest uppercase text-[10px] mb-3">
                  Schedule
                </h4>
                <p className="text-steel text-sm font-light leading-relaxed">
                  Mon - Sat: 8:00 AM - 6:00 PM<br />
                  Sun: <span className="text-brand-molten font-medium">Closed</span>
                </p>
              </div>
            </div>

          </div>

          {/* ── BOTTOM COPYRIGHT & LEGAL ── */}
          <div className="mt-16 pt-8 border-t border-chrome/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-chrome/40 text-[11px] tracking-wide font-light">
              © {new Date().getFullYear()} Scrub-A-Dub Detailing. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <a href="#privacy" className="text-chrome/40 hover:text-steel transition-colors text-[11px] tracking-wide font-light">
                Privacy Policy
              </a>
              <a href="#terms" className="text-chrome/40 hover:text-steel transition-colors text-[11px] tracking-wide font-light">
                Terms of Service
              </a>
            </div>
          </div>
          
        </motion.div>

      </div>
    </footer>
  );
}