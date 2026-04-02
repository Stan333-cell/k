import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // ─── ABYSS SCROLL PHYSICS ───
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // CONTENT PHYSICS
  const ySink = useTransform(scrollYProgress, [0, 1], ["0px", "200px"]); 
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.85, 0.85]);
  const blur = useTransform(scrollYProgress, [0, 0.5, 1], ["blur(0px)", "blur(24px)", "blur(24px)"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0, 0]); 

  // ─── THE FIX: DARKER BASE OVERLAY ───
  // Changed the starting value from 0 to 0.5. 
  // Now the video is 50% darkened by default, making the text pop aggressively.
  const darknessOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.5, 1, 1]);

  return (
    <section ref={containerRef} className="relative h-[100svh] w-full overflow-hidden bg-obsidian" aria-label="Hero section">
      
      {/* ── IMMERSIVE BACKGROUND (Video - z-0) ── */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          poster="/hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/hero.mp4" 
        />
      </div>

      {/* ── DYNAMIC DARKNESS OVERLAY (z-10) ── */}
      <motion.div 
        className="absolute inset-0 bg-obsidian pointer-events-none z-10"
        style={{ opacity: darknessOpacity }}
      />

      {/* ── SEAMLESS SECTION BLEND (Bottom Vignette - z-20) ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-t from-obsidian via-obsidian/95 to-transparent pointer-events-none z-20 translate-y-1" />

      {/* ── ATMOSPHERIC DEPTH (Radial Center - z-30) ── */}
      {/* I also slightly darkened the edges here (from 0.4 to 0.6) for a heavier vignette effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(12,11,15,0.0)_0%,rgba(12,11,15,0.6)_70%,#0C0B0F_100%)] pointer-events-none z-30" />

      {/* ── MAIN CONTENT CONTAINER (z-40) ── */}
      <motion.div 
        className="relative h-full max-w-[1600px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-40 md:pb-24 z-40"
        style={{ y: ySink, scale, filter: blur, opacity: textOpacity }}
      >
        
        {/* ── PRIMARY HEADLINE ── */}
        <h1 className="flex flex-col overflow-hidden leading-none relative w-full">
          <motion.span
            className="font-display text-[clamp(6.5rem,22vw,18rem)] leading-[0.75] tracking-tight text-ivory drop-shadow-2xl"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            VISUAL
          </motion.span>
          
          <motion.span
            className="font-display text-[clamp(6.5rem,22vw,18rem)] leading-[0.75] tracking-tight text-ivory ml-4 md:ml-8 drop-shadow-2xl"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          >
            POWER
          </motion.span>
        </h1>

        {/* ── SECONDARY CONTEXT: JADE LOGO ── */}
        <motion.div
          className="absolute bottom-10 right-6 md:bottom-24 md:right-10 flex flex-col items-end gap-3"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <img 
            src="/images/jade.png" 
            alt="Jade Ceramic Coating Logo" 
            className="h-10 md:h-14 w-auto object-contain brightness-0 invert opacity-90 drop-shadow-lg"
            loading="eager"
          />
          
          <div className="flex flex-col items-end gap-1.5">
            <div className="h-[1px] w-[40px] bg-brand-amber/50 self-end" aria-hidden="true" />
            <p className="text-ivory text-[10px] md:text-xs tracking-[0.2em] font-bold drop-shadow-md">
              CERTIFIED
            </p>
          </div>
        </motion.div>

      </motion.div>

    </section>
  );
}