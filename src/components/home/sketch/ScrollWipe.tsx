'use client';

import { motion, useTransform, type MotionValue } from 'motion/react';
import { SketchFrame } from './SketchFrame';
import type { SketchPair } from './types';

interface ScrollWipeProps {
  pair: SketchPair;
  i: number;
  n: number;
  progress: MotionValue<number>;
}

/** Wipes the sketch into its finished image as the visitor scrolls. */
export function ScrollWipe({ pair, i, n, progress }: ScrollWipeProps) {
  const a = i / n;
  const seg = 1 / n;
  const reveal = useTransform(progress, [a + seg * 0.15, a + seg * 0.8], [0, 100], { clamp: true });
  const clipPath = useTransform(reveal, (r) => `inset(0 ${100 - r}% 0 0)`);
  const left = useTransform(reveal, (r) => `${r}%`);
  const lineOpacity = useTransform(reveal, [0, 3, 97, 100], [0, 1, 1, 0]);
  return (
    <div className="relative h-full w-full">
      <SketchFrame src={pair.sketch.src} alt={pair.sketch.alt} pencil={!pair.product} sizes="45vw" />
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <SketchFrame
          src={pair.product?.src ?? pair.sketch.src}
          alt={pair.product?.alt ?? pair.sketch.alt}
          sizes="45vw"
        />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 w-px bg-gold"
        style={{ left, opacity: lineOpacity }}
      />
    </div>
  );
}
