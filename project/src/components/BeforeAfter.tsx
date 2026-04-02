import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // ─── SLIDER PHYSICS ───
  const handleMove = (clientX: number) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const onMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
  const onTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

  // Keyboard accessibility for screen readers and power users
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  // Global mouse release lock
  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section id="work" className="relative bg-obsidian py-[clamp(6rem,12vw,10rem)] border-t border-chrome/10 overflow-hidden">
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative">
        
        {/* ── SECTION HEADER ── */}
        <motion.div 
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6" aria-hidden="true" />
          <h2 className="font-display text-[clamp(3.5rem,6vw,6rem)] leading-[0.85] tracking-tight text-ivory uppercase mb-4">
            This Makes Me Different
          </h2>
        </motion.div>

        {/* ── FLOATING ARTIFACT WRAPPER ── */}
        <motion.div 
          className="relative w-full z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* THE CONTAINER (Added touch-none to prevent mobile scroll glitching, added A11y roles) */}
          <div
            ref={containerRef}
            tabIndex={0}
            role="slider"
            aria-valuenow={Math.round(sliderPosition)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Before and after image comparison slider. Use left and right arrow keys to adjust."
            className="relative w-full h-[50svh] md:h-[700px] select-none overflow-hidden rounded-[4px] border border-chrome/15 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.8)] cursor-ew-resize group touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            onMouseMove={onMouseMove}
            onMouseDown={() => setIsDragging(true)}
            onTouchMove={onTouchMove}
            onTouchStart={() => setIsDragging(true)}
            onKeyDown={handleKeyDown}
          >
            {/* DIRTY IMAGE (Semantic img tag for performance) */}
            <img
              src="/images/after.jpg"
              alt="Vehicle paint before detailing and correction"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* CLEAN IMAGE (Semantic img tag for performance) */}
            <img
              src="/images/before.jpg"
              alt="Vehicle paint after detailing and correction"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none will-change-transform"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            />

            {/* ── CINEMATIC OVERLAYS & TEXT ── */}
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-transparent pointer-events-none z-10" />
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 pointer-events-none z-20">
              <h3 className="font-display text-2xl md:text-3xl tracking-wide text-ivory mb-1 drop-shadow-md uppercase">
                Interior Refresh
              </h3>
              <p className="text-steel text-xs md:text-sm tracking-wide font-light drop-shadow-md">
                Leather restoration and odor removal
              </p>
            </div>

            {/* ── DYNAMIC TAGS (Top) ── */}
            <div 
              className="absolute top-6 left-6 px-3 py-1 bg-obsidian/60 backdrop-blur-md border border-chrome/10 rounded-[2px] pointer-events-none z-20 transition-opacity duration-300"
              style={{ opacity: sliderPosition < 20 ? 0 : 1 }}
              aria-hidden="true"
            >
              <p className="text-steel text-[10px] tracking-[0.2em] font-bold uppercase">Before</p>
            </div>
            
            <div 
              className="absolute top-6 right-6 px-3 py-1 bg-obsidian/60 backdrop-blur-md border border-chrome/10 rounded-[2px] pointer-events-none z-20 transition-opacity duration-300"
              style={{ opacity: sliderPosition > 80 ? 0 : 1 }}
              aria-hidden="true"
            >
              <p className="text-steel text-[10px] tracking-[0.2em] font-bold uppercase">After</p>
            </div>

            {/* ── PRECISION SLIDER LINE & HANDLE ── */}
            <div
              className="absolute top-0 bottom-0 w-[1px] bg-brand-molten shadow-[0_0_15px_rgba(232,184,75,0.5)] pointer-events-none z-30"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-14 md:w-12 md:h-16 bg-obsidian/40 backdrop-blur-md border border-brand-amber/50 rounded-[4px] flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <ChevronLeft className="w-4 h-4 text-ivory absolute left-1" strokeWidth={1.5} />
                <ChevronRight className="w-4 h-4 text-ivory absolute right-1" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* ── STEALTH 3-STACK PORTAL (Desktop Only) ── */}
          <a 
            href="#gallery"
            className="hidden lg:flex absolute top-1/2 -right-[110px] -translate-y-1/2 group/stack items-center justify-end z-40 w-[160px] h-[200px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten rounded-[4px]"
            aria-label="View Full Gallery"
          >
            <div className="relative w-[130px] h-[170px] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/stack:-translate-x-8">
              <img 
                src="/images/photo3.jpg" 
                alt=""
                className="absolute inset-0 w-full h-full object-cover rounded-[4px] border border-chrome/20 shadow-2xl opacity-40 rotate-[-10deg] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/stack:rotate-[-14deg] group-hover/stack:-translate-x-4 pointer-events-none"
              />
              <img 
                src="/images/photo2.jpg" 
                alt=""
                className="absolute inset-0 w-full h-full object-cover rounded-[4px] border border-chrome/20 shadow-xl opacity-70 rotate-[-5deg] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/stack:rotate-[-8deg] group-hover/stack:-translate-x-2 pointer-events-none"
              />
              <div className="absolute inset-0 rounded-[4px] border border-chrome/30 group-hover/stack:border-brand-amber/50 overflow-hidden z-10 transition-all duration-500 shadow-lg pointer-events-none">
                <img 
                  src="/images/photo1.jpg" 
                  alt=""
                  className="w-full h-full object-cover transition-all duration-500 ease-out group-hover/stack:scale-110 group-hover/stack:blur-[3px] group-hover/stack:brightness-50"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/stack:opacity-100 transition-opacity duration-500">
                  <span className="text-brand-molten text-[11px] tracking-[0.2em] uppercase font-bold text-center leading-tight drop-shadow-md">
                    To<br/>Gallery
                  </span>
                </div>
              </div>
            </div>
          </a>
        </motion.div>

        {/* ── MOBILE GALLERY LINK ── */}
        <div className="mt-12 flex justify-center lg:hidden w-full">
          <a 
            href="#gallery" 
            className="group relative inline-flex items-center justify-center pb-2 text-[11px] font-bold tracking-[0.16em] uppercase text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten rounded-[2px]"
          >
            Explore The Archive
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-chrome/20" />
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-molten transition-all duration-300 ease-out group-hover:w-full" />
          </a>
        </div>

      </div>
    </section>
  );
}