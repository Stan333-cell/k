import { FocusCards } from './ui/focus-cards';
import { motion } from 'framer-motion';

export default function FocusCardsDemo() {
  const cards = [
    {
      title: 'Full Paint Correction',
      src: 'https://images.unsplash.com/photo-1559163499-641a41dd67e0?q=80&w=3500&auto=format&fit=crop',
    },
    {
      title: 'Ceramic Coating',
      src: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?q=80&w=3500&auto=format&fit=crop',
    },
    {
      title: 'Interior Detailing',
      src: 'https://images.unsplash.com/photo-1625231333195-4b97f5b90bb2?q=80&w=3500&auto=format&fit=crop',
    },
    {
      title: 'Wheel & Trim Care',
      src: 'https://images.unsplash.com/photo-1600705954175-d799ca65cccb?q=80&w=3500&auto=format&fit=crop',
    },
    {
      title: 'Paint Protection Film',
      src: 'https://images.unsplash.com/photo-1533473359331-35acda7ce3f1?q=80&w=3500&auto=format&fit=crop',
    },
    {
      title: 'Mobile Detailing',
      src: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=3500&auto=format&fit=crop',
    },
  ];

  return (
    <section className="bg-obsidian py-[clamp(5rem,10vw,10rem)]">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6" />
          <h2 className="font-display text-5xl md:text-7xl tracking-wide">
            GALLERY
          </h2>
          <p className="text-dusk mt-4 text-lg max-w-2xl">
            See the transformation. Every detail matters.
          </p>
        </motion.div>

        <FocusCards cards={cards} />
      </div>
    </section>
  );
}
