import React, { useState } from "react";
import { motion } from "framer-motion";

// ─── SERVICE DATA ───────────────────────────────────────────────────────────
const SERVICES = [
  {
    title: "Paint Correction",
    description: "Multi-stage machine polishing to remove swirls, scratches, and oxidation. Your paint will look deeper and more reflective than the day it left the showroom.",
    src: "/images/paint.jpg",
  },
  {
    title: "Ceramic Coating",
    description: "9H hardness protection with extreme hydrophobic properties. Years of gloss retention, chemical resistance, and UV protection in a single application.",
    src: "/images/ceramic.png",
  },
  {
    title: "Exterior Detailing",
    description: "Iron removal, clay bar treatment, and deep cleaning to strip away embedded contaminants that washing can't touch. The foundation of any serious detail.",
    src: "/images/exterior.jpg",
  },
  {
    title: "Interior Restoration",
    description: "Steam cleaning, leather conditioning, and meticulous extraction. Every surface, every seam, every vent—cleaned and protected.",
    src: "/images/interior.jpg",
  },
];

// ─── INDIVIDUAL CARD COMPONENT ──────────────────────────────────────────────
const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: typeof SERVICES[0];
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => {
    const isHovered = hovered === index;
    const isOtherHovered = hovered !== null && hovered !== index;

    return (
      <div
        // Mouse and Keyboard support for the hover state
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(null)}
        onFocus={() => setHovered(index)}
        onBlur={() => setHovered(null)}
        className={`relative bg-void rounded-[4px] overflow-hidden h-[450px] lg:h-[550px] w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border ${
          isHovered ? "border-brand-molten shadow-[0_0_30px_rgba(232,184,75,0.15)] z-10" : "border-chrome/10 z-0"
        } ${isOtherHovered ? "blur-[4px] scale-[0.97] opacity-60" : "scale-100 opacity-100"}`}
      >
        {/* Optimized Image Loading */}
        <img
          src={card.src}
          alt={`Visual representation of ${card.title} service`}
          loading="lazy"
          decoding="async"
          className={`object-cover absolute inset-0 w-full h-full transition-transform duration-700 ease-out will-change-transform ${
            isHovered ? "scale-105" : "scale-100"
          }`}
        />
        
        {/* Cinematic Gradient Overlay */}
        <div
          className={`absolute inset-0 transition-all duration-500 pointer-events-none ${
            isHovered ? "bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" : "bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent"
          }`}
        />

        {/* Content Container */}
        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end pointer-events-none">
          
          <div className={`w-[30px] h-[1px] bg-brand-amber mb-4 transition-all duration-500 ${isHovered ? "w-[60px]" : ""}`} aria-hidden="true" />
          <h3 className="font-display text-[clamp(1.5rem,2.5vw,2.5rem)] leading-none text-ivory tracking-tight mb-4 drop-shadow-lg">
            {card.title}
          </h3>

          {/* Reveal Content: CSS Grid Hack for smooth accordion */}
          <div 
            className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isHovered ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden pointer-events-auto">
              <p className="text-steel text-sm leading-relaxed mb-6 font-light">
                {card.description}
              </p>
              
              {/* Accessible Interactive Button */}
              <button 
                className="flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-brand-molten font-bold group/btn focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-molten focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian rounded-sm"
                aria-label={`Explore details for ${card.title}`}
              >
                Explore {card.title}
                <span className="transform group-hover/btn:translate-x-1 transition-transform duration-300" aria-hidden="true">→</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    );
  }
);
Card.displayName = "Card";


// ─── MAIN SERVICES SECTION ──────────────────────────────────────────────────
export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section 
      className="relative bg-obsidian py-[clamp(6rem,12vw,10rem)]" 
      id="services"
      aria-label="Detailing Services Menu"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        
        {/* ── SECTION HEADER ── */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-2xl">
            <div className="w-[60px] h-[1px] bg-brand-amber mb-6" aria-hidden="true" />
            <h2 className="font-display text-[clamp(3.5rem,6vw,6rem)] leading-[0.85] tracking-tight text-ivory uppercase">
              Got Ya Covered
            </h2>
          </div>

          {/* DESKTOP LINK (Hidden on Mobile) */}
          <a 
            href="#all-services" 
            className="hidden md:inline-flex group relative items-center justify-center pb-2 text-[11px] font-bold tracking-[0.16em] uppercase text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten rounded-sm"
          >
            View All Services
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-chrome/20" />
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-molten transition-all duration-300 ease-out group-hover:w-full" />
          </a>
        </motion.div>

        {/* ── FOCUS CARDS GRID ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
          {SERVICES.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                card={card}
                index={index}
                hovered={hovered}
                setHovered={setHovered}
              />
            </motion.div>
          ))}
        </div>

        {/* MOBILE LINK (Hidden on Desktop, displays under the grid) */}
        <div className="mt-12 flex justify-center md:hidden">
          <a 
            href="#all-services" 
            className="group relative inline-flex items-center justify-center pb-2 text-[11px] font-bold tracking-[0.16em] uppercase text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten rounded-sm"
          >
            View All Services
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-chrome/20" />
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-molten transition-all duration-300 ease-out group-hover:w-full" />
          </a>
        </div>

      </div>
    </section>
  );
}