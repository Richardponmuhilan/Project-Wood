import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const architecturalEase = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'article' | 'section';
}

/** Restrained scroll-into-view fade + rise. Respects reduced motion via MotionConfig. */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: architecturalEase, delay }}
    >
      {children}
    </Component>
  );
}
