import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';

const AREAS = [
  'Albuquerque',
  'Rio Rancho',
  'Los Lunas',
  'Corrales',
  'Bernalillo',
  'Edgewood',
  'North Valley',
  'South Valley',
  'Placitas',
  'Tijeras',
  'Bosque Farms',
  'Santa Fe (Special Request)',
];

export default function Coverage() {
  return (
    <section id="coverage" className="relative bg-obsidian py-[clamp(6rem,12vw,10rem)] border-t border-chrome/10 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 relative">
        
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
            The <span className="text-steel italic normal-case font-body tracking-normal block text-[clamp(1.5rem,2.5vw,2.5rem)] mb-2 md:mb-4">Service Area</span>
          </h2>
          <p className="text-steel text-sm md:text-base leading-relaxed max-w-xl font-light">
            David Acosta Detailing is a fully mobile studio. We bring the water, power, and precision directly to your home or office garage.
          </p>
        </motion.div>

        {/* ── THE DIRECTORY GRID ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-0 mb-20">
          {AREAS.map((area, index) => (
            <motion.div
              key={area}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group flex items-center justify-between py-5 border-b border-chrome/10 hover:border-brand-molten transition-colors duration-300 cursor-default"
            >
              <div className="flex items-center gap-3">
                <MapPin size={14} className="text-chrome/40 group-hover:text-brand-molten transition-colors duration-300" />
                <span className="text-steel group-hover:text-ivory font-medium tracking-wide text-sm transition-colors duration-300">
                  {area}
                </span>
              </div>

              {/* Minimalist Arrow Reveal */}
              <ArrowUpRight 
                size={14} 
                className="text-brand-molten opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" 
              />
            </motion.div>
          ))}
        </div>

        {/* ── THE MONOCHROME ARCHITECTURAL MAP ── */}
        <motion.div 
          className="relative h-[450px] w-full rounded-[4px] overflow-hidden border border-chrome/10 group shadow-2xl"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* THE MAP: Inverted & Grayscale to match Obsidian theme */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m10!1m3!1d104523.51865910116!2d-106.735824!3d35.106766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87220addd583d751%3A0x992c291911877861!2sAlbuquerque%2C%20NM!5e0!3m2!1sen!2sus!4v1711990000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%) brightness(95%)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Service Area Map"
            className="opacity-40 group-hover:opacity-70 transition-opacity duration-1000 grayscale select-none"
          />
          
          {/* Vignette Overlay: Blends the map edges into the page */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/40 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/20 via-transparent to-obsidian/20 pointer-events-none" />
          
          {/* Center Hub Label (Matching the 4px rounded radius of buttons) */}
          <div className="absolute bottom-6 left-6 bg-void/90 backdrop-blur-xl px-8 py-5 border-l-[3px] border-brand-molten rounded-[2px] shadow-xl pointer-events-none">
             <p className="text-[10px] font-bold text-chrome/60 uppercase tracking-[0.2em] mb-1">Central Hub</p>
             <p className="text-ivory font-display text-2xl tracking-wide uppercase">Albuquerque, NM</p>
          </div>
        </motion.div>

        {/* ── BOTTOM CTA ── */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-steel text-sm font-light">
            Live outside the metro? 
            <a href="tel:+13236217101" className="ml-2 text-ivory border-b border-brand-molten/40 pb-0.5 hover:text-brand-molten hover:border-brand-molten transition-all duration-300">
              Call us to check availability.
            </a>
          </p>
        </motion.div>

      </div>
    </section>
  );
}