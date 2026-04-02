import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  className?: string;
}

export default function Button({ children, variant = 'primary', onClick, className = '' }: ButtonProps) {
  if (variant === 'secondary') {
    return (
      <motion.button
        onClick={onClick}
        className={`relative text-ivory font-medium px-8 py-4 overflow-hidden group ${className}`}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
      >
        <span className="relative z-10">{children}</span>
        <motion.span
          className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-amber"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={`relative px-8 py-4 text-ivory font-medium overflow-hidden group ${className}`}
      style={{ borderRadius: '4px' }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <span className="absolute inset-0 border border-brand-amber group-hover:opacity-0 transition-opacity duration-300" style={{ borderRadius: '4px' }} />
      <span className="absolute inset-0 bg-gradient-forge opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderRadius: '4px' }} />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
