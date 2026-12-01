'use client';

import { motion, useTransform, type MotionValue } from 'motion/react';
import type { ReactNode } from 'react';

interface ScrollLayerProps {
  /** Index of this design and total number of designs */
  i: number;
  n: number;
  progress: MotionValue<number>;
  children: ReactNode;
  className?: string;
}

/** Shows one design while the pinned section scrolls through its share of the progress. */
export function ScrollLayer({ i, n, progress, children, className = 'absolute inset-0' }: ScrollLayerProps) {
  const a = i / n;
  const b = (i + 1) / n;
  const f = 0.03;
  const input = i === 0 ? [0, b - f, b + f] : i === n - 1 ? [a - f, a + f, 1] : [a - f, a + f, b - f, b + f];
  const output = i === 0 ? [1, 1, 0] : i === n - 1 ? [0, 1, 1] : [0, 1, 1, 0];
  const opacity = useTransform(progress, input, output);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? 'auto' : 'none'));
  return (
    <motion.div className={className} style={{ opacity, pointerEvents }}>
      {children}
    </motion.div>
  );
}
