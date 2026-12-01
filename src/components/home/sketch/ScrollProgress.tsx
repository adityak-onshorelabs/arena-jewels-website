'use client';

import { motion, useTransform, type MotionValue } from 'motion/react';

interface ScrollProgressProps {
  n: number;
  progress: MotionValue<number>;
}

export function ScrollProgress({ n, progress }: ScrollProgressProps) {
  const width = useTransform(progress, [0, 1], ['0%', '100%']);
  return (
    <div className="mt-12 flex max-w-xs items-center gap-4" aria-hidden="true">
      <div className="relative h-px flex-1 bg-gold/25">
        <motion.div className="absolute inset-y-0 left-0 bg-gold" style={{ width }} />
      </div>
      <span className="text-small text-grey">{n} designs</span>
    </div>
  );
}
