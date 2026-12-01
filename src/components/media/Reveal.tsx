'use client';

import { motion, useReducedMotion } from 'motion/react';
import { fadeRise, fadeRiseTransition } from '@/lib/motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'p' | 'h2';
}

/** Fade and rise once when 20% in view (docs/02-design.md §8). Content shows at once with reduce motion. */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      variants={fadeRise}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      transition={fadeRiseTransition(delay)}
    >
      {children}
    </Tag>
  );
}
