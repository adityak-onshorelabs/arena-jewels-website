import type { Transition, Variants } from 'motion/react';

/** Motion tokens from docs/02-design.md §8, for use with motion/react. */
export const ease = {
  luxe: [0.22, 1, 0.36, 1],
  inout: [0.65, 0, 0.35, 1],
} as const;

export const duration = { d1: 0.6, d2: 0.8, d3: 1, d4: 1.2 } as const;

export const stagger = { children: 0.08, lines: 0.12 } as const;

/** Fade and rise: opacity 0 to 1, 24 px up, 1 s. */
export const fadeRise: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0 },
};

export const fadeRiseTransition = (delay = 0): Transition => ({ duration: duration.d3, ease: ease.luxe, delay });

/** Hero entrance: lines rise 32 px over 1.2 s. */
export const heroLine = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: duration.d4, ease: ease.luxe, delay },
});

/** Intro timeline on Home (ms): wordmark writes on, holds, then gives way to the headline. */
export const introTimeline = {
  messageAt: 2300,
  doneAt: 3200,
} as const;
