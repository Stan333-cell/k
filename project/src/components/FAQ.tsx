import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    question: "How long does a full detail take?",
    answer: "A complete paint correction and ceramic coating can take 12-16 hours depending on the condition. I don't rush. Quality takes time, and your car deserves every minute of it.",
  },
  {
    question: "Do you really come to me?",
    answer: "Yes. Mobile means mobile. I bring everything I need—power, water, equipment. You provide the location, I provide the transformation.",
  },
  {
    question: "What's the difference between a wash and a detail?",
    answer: "A wash is surface-level. A detail is surgical. We're talking decontamination, correction, protection—processes that restore and preserve your paint for years, not days.",
  },
  {
    question: "How do I book?",
    answer: "Hit the contact button, tell me about your car and what you're looking for. I'll give you an honest assessment and a timeline. No sales pitch, just straight talk.",
  },
  {
    question: "Do you work on all types of vehicles?",
    answer: "Cars, trucks, SUVs—if it has paint, I can make it perfect. Exotics, dailies, classics—every vehicle gets the same obsessive approach.",
  },
];

// ─── INDIVIDUAL FAQ COMPONENT (Advanced Cinematic Reveal) ───
const FAQItem = ({ faq, index }: { faq: typeof FAQS[0]; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative border-b transition-colors duration-500 rounded-[4px] overflow-hidden ${
        isOpen ? "border-brand-molten/50" : "border-chrome/10 hover:border-chrome/30"
      }`}
    >
      {/* Subtle Background Illumination on Open */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
          isOpen ? "opacity-100 bg-void/80 backdrop-blur-md" : "opacity-0 bg-transparent"
        }`} 
      />

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-10 w-full py-8 md:py-10 px-4 md:px-8 flex items-center justify-between text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten rounded-[4px]"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span className={`font-display text-[clamp(1.25rem,2vw,1.75rem)] tracking-wide transition-colors duration-300 pr-8 ${
          isOpen ? "text-brand-molten" : "text-ivory group-hover:text-brand-molten"
        }`}>
          {faq.question}
        </span>
        
        {/* Animated Icon Ring */}
        <div className={`relative shrink-0 w-10 h-10 flex items-center justify-center rounded-full border transition-all duration-500 ${
          isOpen ? "border-brand-molten shadow-[0_0_15px_rgba(232,184,75,0.2)]" : "border-chrome/20 group-hover:border-brand-molten"
        }`}>
          <motion.div
            initial={false}
            animate={{ rotate: isOpen ? 180 : 0, opacity: isOpen ? 0 : 1, scale: isOpen ? 0.5 : 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute"
          >
            <Plus className="w-5 h-5 text-chrome/50 group-hover:text-brand-molten transition-colors duration-300" strokeWidth={1.5} />
          </motion.div>
          <motion.div
            initial={false}
            animate={{ rotate: isOpen ? 0 : -180, opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.5 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute"
          >
            <Minus className="w-5 h-5 text-brand-molten" strokeWidth={1.5} />
          </motion.div>
        </div>
      </button>

      {/* ── CINEMATIC BLUR-REVEAL ANIMATION ── */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-question-${index}`}
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden relative z-10"
          >
            <div className="pb-8 md:pb-10 px-4 md:px-8 pr-8 md:pr-24">
              <motion.p
                // The Blur-Fade-In Magic
                initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                className="text-steel text-sm md:text-base leading-relaxed font-light"
              >
                {faq.answer}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


// ─── MAIN FAQ SECTION ───
export default function FAQ() {
  return (
    <section id="faq" className="relative bg-obsidian py-[clamp(6rem,12vw,10rem)]" aria-label="Frequently Asked Questions">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* ── LEFT COLUMN (Sticky Routing Box) ── */}
          <div className="w-full lg:w-[35%] xl:w-[30%]">
            <div className="sticky top-32">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-[60px] h-[1px] bg-brand-amber mb-6" aria-hidden="true" />
                <h2 className="font-display text-[clamp(3.5rem,6vw,6rem)] leading-[0.85] tracking-tight text-ivory uppercase mb-12">
                  Frequent <br className="hidden lg:block" /> Questions
                </h2>

                {/* Tactical Routing Box */}
                <div className="p-8 bg-void border border-chrome/10 rounded-[4px] relative overflow-hidden group">
                  {/* Subtle hover gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-molten/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <h3 className="text-ivory font-display tracking-wide text-xl mb-3 relative z-10">
                    Not finding what you are looking for?
                  </h3>
                  <p className="text-steel text-sm font-light mb-8 relative z-10 leading-relaxed">
                    Every vehicle is unique. Contact us directly to get a custom assessment and immediate answers to your technical questions.
                  </p>

                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] uppercase text-brand-molten group/btn relative z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-molten rounded-[2px]"
                    aria-label="Contact us directly"
                  >
                    Contact Us Directly
                    <span className="relative flex items-center justify-center">
                      <span className="w-8 h-[1px] bg-brand-molten group-hover/btn:w-12 transition-all duration-300 ease-out" />
                      <span className="absolute right-0 w-2 h-2 border-t border-r border-brand-molten rotate-45 transform translate-x-[1px]" />
                    </span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ── RIGHT COLUMN (Accordion List) ── */}
          <div className="w-full lg:w-[65%] xl:w-[70%]">
            <div className="border-t border-chrome/10">
              {FAQS.map((faq, index) => (
                <FAQItem key={index} faq={faq} index={index} />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}