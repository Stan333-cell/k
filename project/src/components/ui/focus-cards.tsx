import React, { useState } from 'react';
import { motion } from 'framer-motion';

type Card = {
  title: string;
  src: string;
};

const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: Card;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => {
    const isHovered = hovered === index;
    const isOtherHovered = hovered !== null && hovered !== index;

    return (
      <motion.div
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(null)}
        className="relative rounded-lg overflow-hidden h-60 md:h-96 w-full cursor-pointer"
        animate={{
          scale: isOtherHovered ? 0.98 : 1,
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <img
          src={card.src}
          alt={card.title}
          className="object-cover absolute inset-0 w-full h-full"
        />

        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex items-end py-8 px-4"
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <motion.div
            animate={{
              y: isHovered ? 0 : 20,
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="text-xl md:text-2xl font-display font-bold text-ivory"
          >
            {card.title}
          </motion.div>
        </motion.div>

        {isOtherHovered && (
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

export function FocusCards({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
