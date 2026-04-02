import { motion } from 'framer-motion';

export default function Personality() {
  return (
    <section 
      className="relative bg-obsidian overflow-hidden border-t border-chrome/10" 
      id="personality"
      aria-label="About the Founder"
    >
      <div className="flex flex-col lg:flex-row w-full max-w-[1600px] mx-auto min-h-[100svh]">
        
        {/* ── THE VISUAL (Moody Video + Telemetry Stats) ── */}
        <motion.div 
          className="w-full lg:w-[55%] relative min-h-[50svh] lg:min-h-full flex flex-col justify-end will-change-opacity"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          {/* ── Background Gradient Blends ── */}
          {/* Side blend into the text */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-obsidian hidden lg:block z-10 pointer-events-none" />
          
          {/* Bottom blend for the stats */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-obsidian/40 to-obsidian z-10 pointer-events-none" />
          
          {/* NEW: Top blend to darken the upper part of the video */}
          <div className="absolute top-0 left-0 right-0 h-[40vh] bg-gradient-to-b from-obsidian/80 via-obsidian/30 to-transparent z-10 pointer-events-none" />
          
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            poster="/personality-poster.jpg" 
            className="absolute inset-0 w-full h-full object-cover grayscale-[15%] brightness-[0.80]"
            src="/videos/about.mp4" 
          />

          {/* ── THE STATS ── */}
          <dl className="relative z-20 flex flex-wrap items-center justify-between gap-x-4 gap-y-8 px-6 lg:px-10 pb-8 lg:pb-16 lg:pr-24 w-full">
            
            <div className="flex flex-col gap-0.5 min-w-[100px]">
              <dd className="font-display text-[clamp(2.5rem,4vw,3.5rem)] leading-none text-ivory tracking-tight">4+</dd>
              <dt className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-steel font-bold">Years Obsessed</dt>
            </div>

            <div className="w-[1px] h-8 bg-chrome/20 hidden md:block" aria-hidden="true" />

            <div className="flex flex-col gap-0.5 min-w-[100px]">
              <dd className="font-display text-[clamp(2.5rem,4vw,3.5rem)] leading-none text-brand-molten tracking-tight">500+</dd>
              <dt className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-steel font-bold">Vehicles Restored</dt>
            </div>

            <div className="w-[1px] h-8 bg-chrome/20 hidden md:block" aria-hidden="true" />

            <div className="flex flex-col gap-0.5 min-w-[100px]">
              <dd className="font-display text-[clamp(2.5rem,4vw,3.5rem)] leading-none text-ivory tracking-tight">100%</dd>
              <dt className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-steel font-bold">Zero Compromise</dt>
            </div>

          </dl>
        </motion.div>

        {/* ── THE ETHOS (The Quote, Copy & Button) ── */}
        <div className="w-full lg:w-[45%] flex flex-col justify-center px-6 py-16 lg:py-0 lg:pl-16 lg:pr-10 relative z-20">
          <motion.div
            className="will-change-transform"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-[60px] h-[1px] bg-brand-amber mb-8" aria-hidden="true" />
            
            <blockquote className="font-display text-[clamp(2.5rem,4.5vw,5rem)] leading-[0.85] tracking-tight text-ivory mb-8 uppercase">
              "My hustle is loud. And my story is just beginning."
            </blockquote>
            
            <div className="text-steel text-[clamp(14px,1vw,16px)] leading-relaxed font-light max-w-[480px] space-y-4">
              <p>
                I’m David Acosta. I built my own mobile rig and opened my shop at 18 because I refuse to accept half-measures. I don't just wash cars; I restore factory glory.
              </p>
              <p>
                Late nights, early mornings, and a refusal to compromise. That’s what it takes to deliver perfection, and I will do it over and over again.
              </p>
            </div>

            <p className="mt-8 mb-10 text-brand-amber text-[10px] md:text-xs tracking-[0.2em] font-bold uppercase">
              David Acosta — Founder
            </p>

            {/* ── THE BUTTON ── */}
            <a 
              href="#about" 
              className="inline-flex items-center justify-center h-[42px] px-[28px] border border-brand-amber rounded-[4px] overflow-hidden group relative w-fit focus:outline-none focus:ring-2 focus:ring-brand-molten focus:ring-offset-2 focus:ring-offset-obsidian"
              aria-label="Learn more about David Acosta"
            >
              <span className="absolute inset-0 bg-gradient-forge translate-y-[102%] group-hover:translate-y-0 transition-transform duration-[0.42s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <span className="relative z-10 text-[11px] font-bold tracking-[0.16em] uppercase text-ivory group-hover:text-obsidian transition-colors duration-300 delay-75">
                About David
              </span>
            </a>

          </motion.div>
        </div>

      </div>
    </section>
  );
}