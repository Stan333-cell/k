import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'work', label: 'Work' },
  { id: 'coverage', label: 'Coverage' },
  { id: 'faq', label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock Body Scroll when Mobile Menu is Open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileMenuOpen]);

  // Smooth Scroll Function
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-[72px] border-b ${
          mobileMenuOpen
            ? 'bg-void border-transparent'
            : scrolled
            ? 'bg-gunmetal/80 backdrop-blur-xl border-chrome/10 shadow-2xl'
            : 'bg-transparent border-transparent'
        }`}
      >
        {/* Amber accent line at bottom — only when scrolled */}
        <div 
          className={`absolute -bottom-[1px] left-0 right-0 h-[1px] bg-gradient-forge transition-opacity duration-300 pointer-events-none ${
            scrolled && !mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="max-w-[1600px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-8">
          
          {/* LOGO AREA */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer hover:opacity-85 transition-opacity duration-300"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img 
              src="/images/logo_sdd.png" 
              alt="Scrub-A-Dub Detailing Logo" 
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="relative text-[11.5px] font-medium tracking-[0.14em] uppercase text-steel hover:text-ivory transition-colors pb-[3px] group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-forge origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </button>
            ))}
          </div>

          {/* ACTIONS (Desktop + Mobile Toggle) */}
          <div className="flex items-center gap-5 flex-shrink-0">
            
            {/* Desktop Book Button */}
            <button 
              onClick={() => scrollToSection('contact')}
              className="hidden lg:inline-flex relative items-center justify-center h-[38px] px-[22px] border border-brand-amber rounded-[4px] overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-forge translate-y-[102%] group-hover:translate-y-0 transition-transform duration-[0.42s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <span className="relative z-10 text-[11px] font-semibold tracking-[0.16em] uppercase text-brand-molten group-hover:text-obsidian transition-colors duration-300 delay-75">
                Book Now
              </span>
            </button>

            {/* Custom Staggered Hamburger */}
            <button 
              className="lg:hidden flex flex-col justify-center items-end gap-[5px] w-9 h-9 p-1 relative z-50 cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <span className={`block h-[1.5px] rounded-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'w-6 translate-y-[6.5px] rotate-45 bg-brand-molten' : 'w-6 bg-chrome'}`} />
              <span className={`block h-[1.5px] rounded-sm transition-all duration-200 ${mobileMenuOpen ? 'w-[18px] opacity-0 scale-x-0 bg-brand-molten' : 'w-[18px] opacity-100 scale-x-100 bg-chrome'}`} />
              <span className={`block h-[1.5px] rounded-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'w-6 -translate-y-[6.5px] -rotate-45 bg-brand-molten' : 'w-3 bg-chrome'}`} />
            </button>
          </div>

        </div>
      </nav>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-void flex flex-col justify-center px-6 md:px-10 pt-[100px] pb-12 overflow-hidden lg:hidden"
          >
            {/* Decorative amber orb */}
            <div className="absolute -bottom-[120px] -right-[80px] w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(200,145,26,0.18)_0%,transparent_70%)] pointer-events-none" />

            <div className="flex flex-col relative z-10">
              {NAV_LINKS.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => scrollToSection(link.id)}
                  className="flex items-baseline gap-4 py-5 border-b border-chrome/10 text-[clamp(32px,7vw,52px)] font-semibold tracking-tight leading-none text-ivory hover:text-brand-molten transition-colors group text-left"
                >
                  {link.label}
                  <span className="ml-auto text-xl text-brand-bronze opacity-0 -translate-x-2.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-brand-molten transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    →
                  </span>
                </motion.button>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="mt-10 flex items-center justify-between gap-4 flex-wrap relative z-10"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center h-12 px-8 rounded-[4px] bg-gradient-forge text-obsidian text-[12px] font-bold tracking-[0.16em] uppercase hover:opacity-90 hover:-translate-y-[1px] transition-all duration-200"
              >
                Book a Detail
              </button>
              <span className="text-[10px] tracking-[0.14em] uppercase text-brand-bronze font-medium">
                JADE Ceramic Approved
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}