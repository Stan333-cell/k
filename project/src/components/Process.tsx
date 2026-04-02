import { useState } from 'react';
import { motion } from 'framer-motion';

const STEPS = [
  {
    number: '01',
    title: 'Consultation',
    subtitle: 'Tell Us Your Needs',
    description: 'Share your vehicle details. We will recommend the bespoke package that suits your goals, from maintenance to paint correction.',
  },
  {
    number: '02',
    title: 'Scheduling',
    subtitle: 'We Come To You',
    description: 'Select a time and location. We arrive fully equipped with water and power, bringing the studio experience to your driveway.',
  },
  {
    number: '03',
    title: 'Execution',
    subtitle: 'The Art of Detailing',
    description: 'Relax while our specialists perform the multi-stage restoration process with precision and premium products.',
  },
  {
    number: '04',
    title: 'The Reveal',
    subtitle: 'Showroom Ready',
    description: 'A final walkthrough ensures perfection. Your vehicle is returned to you in pristine condition, ready for the road.',
  },
];

export default function Process() {
  // State specifically to handle mobile taps and keyboard focus
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="process" className="relative bg-obsidian py-[clamp(6rem,12vw,10rem)] overflow-hidden" aria-label="Our Detailing Process">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        
        {/* ── HEADER ── */}
        <motion.div 
          className="mb-16 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6" aria-hidden="true" />
          <h2 className="font-display text-[clamp(3.5rem,6vw,6rem)] leading-[0.85] tracking-tight text-ivory uppercase mb-4">
            The Process
          </h2>
        </motion.div>

        {/* ── 3D FROSTED GLASS CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full">
          {STEPS.map((step, index) => {
            const isFlipped = activeIndex === index;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* ── THE 3D WRAPPER ── 
                  Contains the perspective math. Touch and keyboard events mapped here.
                */}
                <div 
                  className="group relative w-full h-[280px] md:h-[320px] perspective-[2000px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten rounded-[4px]"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex(null)}
                  onClick={() => setActiveIndex(isFlipped ? null : index)}
                  aria-expanded={isFlipped}
                >
                  
                  {/* ── THE INSIDE (The Reveal) ── */}
                  <div className="absolute inset-0 rounded-[4px] bg-void/90 backdrop-blur-md border border-chrome/10 p-6 md:p-8 flex flex-col justify-center shadow-inner z-0" aria-hidden={!isFlipped}>
                    <span className="text-brand-amber text-[10px] tracking-[0.2em] font-bold uppercase mb-4 opacity-70">
                      {step.subtitle}
                    </span>
                    <p className="text-steel text-sm leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                  {/* ── THE COVER (Frosted Glass Door) ── */}
                  <div 
                    className={`absolute inset-0 rounded-[4px] p-6 md:p-8 flex flex-col justify-between origin-left transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 shadow-[2px_0_15px_rgba(0,0,0,0.5)] [backface-visibility:hidden] will-change-transform
                    bg-obsidian/60 backdrop-blur-xl border
                    ${
                      isFlipped 
                        ? "border-brand-molten [transform:rotateY(-85deg)]" 
                        : "border-white/5 group-hover:border-brand-molten group-hover:[transform:rotateY(-85deg)]"
                    }`}
                  >
                    {/* Top Number */}
                    <div className="flex justify-between items-start">
                      <span className="font-display text-4xl text-chrome/30 transition-colors duration-500 group-hover:text-brand-amber">
                        {step.number}
                      </span>
                      <span className={`text-steel/60 text-[10px] tracking-[0.2em] uppercase mt-2 transition-opacity ${isFlipped ? "opacity-0" : "group-hover:opacity-0"}`}>
                        Hover
                      </span>
                    </div>

                    {/* Bottom Title */}
                    <div>
                      <h3 className="font-display text-3xl md:text-4xl tracking-wide text-ivory uppercase">
                        {step.title}
                      </h3>
                    </div>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── BOTTOM STATEMENT & CTA ── */}
        <motion.div 
          className="mt-20 pt-12 border-t border-chrome/10 flex flex-col md:flex-row justify-between items-start md:items-end gap-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-[clamp(2rem,3vw,3.5rem)] leading-[0.9] text-ivory uppercase tracking-tight">
              <span className="text-steel block mb-2 text-xl md:text-2xl italic normal-case font-body tracking-normal">
                Skip the waiting room.
              </span>
              We bring the studio <br className="hidden md:block" /> directly to your location.
            </h3>
          </div>
          
          <div className="shrink-0 pb-1">
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center h-[48px] px-[32px] border border-brand-amber rounded-[4px] overflow-hidden group relative w-fit focus:outline-none focus:ring-2 focus:ring-brand-molten focus:ring-offset-2 focus:ring-offset-obsidian"
              aria-label="Start your booking process"
            >
              <span className="absolute inset-0 bg-gradient-forge translate-y-[102%] group-hover:translate-y-0 transition-transform duration-[0.42s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <span className="relative z-10 flex items-center gap-3 text-[11px] font-bold tracking-[0.16em] uppercase text-ivory group-hover:text-obsidian transition-colors duration-300 delay-75">
                Start Your Booking
                <span className="text-lg leading-none transform group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}