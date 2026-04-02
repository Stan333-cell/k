import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    quote: "I've had my car detailed before. This wasn't detailing—it was a resurrection.",
    name: "Marcus T.",
    context: "2019 BMW M4 • Los Angeles, CA",
  },
  {
    id: 2,
    quote: "David treated my car better than I do. The paint depth is absolutely unreal.",
    name: "Sarah K.",
    context: "2021 Tesla Model S • Beverly Hills, CA",
  },
  {
    id: 3,
    quote: "Worth every penny. The coating still beads water like day one, 8 months later.",
    name: "James R.",
    context: "2020 Porsche 911 • Irvine, CA",
  },
  {
    id: 4,
    quote: "Young, hungry, and meticulous. He cares more about the result than the clock.",
    name: "Victor M.",
    context: "2018 Audi RS5 • Pasadena, CA",
  },
  {
    id: 5,
    quote: "Turned my daily driver into a show car. Obsessive attention to detail.",
    name: "Rachel P.",
    context: "2022 Honda Civic Type R • Santa Monica, CA",
  },
];

// ─── FRAMER MOTION PHYSICS ───
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95,
  }),
};

// Swipe confidence threshold for mobile drag physics
const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export default function Testimonials() {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isPaused, setIsPaused] = useState(false);

  // Math to safely wrap the array index infinitely
  const testimonialIndex = ((page % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;

  const paginate = useCallback((newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  }, [page]);

  // ─── AUTO-PLAY LOGIC ───
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 6000); // 6 seconds per slide
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  // Reusable Nav Buttons Component to keep DRY DOM
  const NavControls = ({ className = "" }: { className?: string }) => (
    <div className={`gap-4 ${className}`}>
      <button
        className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-chrome/20 rounded-[4px] hover:border-brand-molten transition-colors group relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten bg-void"
        onClick={() => paginate(-1)}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        aria-label="Previous testimonial"
      >
        <span className="absolute inset-0 bg-gradient-forge translate-y-[102%] group-hover:translate-y-0 transition-transform duration-[0.42s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
        <ChevronLeft className="relative z-10 w-5 h-5 text-ivory group-hover:text-obsidian transition-colors" strokeWidth={1.5} />
      </button>
      
      <button
        className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-chrome/20 rounded-[4px] hover:border-brand-molten transition-colors group relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten bg-void"
        onClick={() => paginate(1)}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        aria-label="Next testimonial"
      >
        <span className="absolute inset-0 bg-gradient-forge translate-y-[102%] group-hover:translate-y-0 transition-transform duration-[0.42s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
        <ChevronRight className="relative z-10 w-5 h-5 text-ivory group-hover:text-obsidian transition-colors" strokeWidth={1.5} />
      </button>
    </div>
  );

  return (
    <section 
      id="testimonials" 
      className="relative bg-obsidian py-[clamp(6rem,12vw,10rem)] overflow-hidden"
      aria-label="Client Testimonials"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col">
        
        {/* ── HEADER ── */}
        <motion.div 
          className="mb-10 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6" aria-hidden="true" />
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            
            {/* The Stacked Editorial Title */}
            <h2 className="font-display text-[clamp(3.5rem,6vw,6rem)] leading-[0.85] tracking-tight text-ivory uppercase">
              <span className="text-steel block mb-2 md:mb-4 text-[clamp(1.5rem,2.5vw,2.5rem)] italic normal-case font-body tracking-normal">
                Don't trust me.
              </span>
              Trust them.
            </h2>
            
            {/* DESKTOP CONTROLS: Top Right Alignment */}
            <NavControls className="hidden md:flex" />
          </div>
        </motion.div>

        {/* ── CAROUSEL CONTAINER ── */}
        <div 
          className="relative w-full h-[400px] md:h-[350px] flex items-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Decorative Giant Quote Mark */}
          <div className="absolute top-0 left-0 text-[15rem] leading-none font-display text-chrome/5 pointer-events-none select-none -translate-x-4 md:-translate-x-8 -translate-y-16" aria-hidden="true">
            "
          </div>

          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={page}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              // Mobile swipe capabilities
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="absolute w-full px-2 md:px-12 cursor-grab active:cursor-grabbing touch-pan-y"
              aria-live="polite"
            >
              <div className="max-w-4xl">
                {/* The Pull Quote */}
                <p className="text-[clamp(1.5rem,3.5vw,3rem)] leading-[1.2] text-ivory font-light tracking-wide mb-10 md:mb-14">
                  "{TESTIMONIALS[testimonialIndex].quote}"
                </p>

                {/* The Author & Context */}
                <div className="flex items-center gap-6">
                  <div className="w-[40px] h-[1px] bg-brand-amber" aria-hidden="true" />
                  <div>
                    <p className="text-ivory font-bold tracking-widest uppercase text-sm md:text-base mb-1">
                      {TESTIMONIALS[testimonialIndex].name}
                    </p>
                    <p className="text-steel text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold">
                      {TESTIMONIALS[testimonialIndex].context}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* MOBILE CONTROLS: Bottom Left Alignment */}
        <NavControls className="flex md:hidden mt-4 px-2" />

      </div>
    </section>
  );
}