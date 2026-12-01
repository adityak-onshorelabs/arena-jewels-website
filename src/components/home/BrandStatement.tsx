'use client';

import { motion, useReducedMotion } from 'motion/react';

export function BrandStatement({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  return (
    <section className="gutter py-24 lg:py-40" aria-label="Our promise">
      <p className="mx-auto max-w-[20em] text-center font-serif text-statement">
        {lines.map((line, i) =>
          reduce ? (
            <span key={line} className="md:block">
              {line}{' '}
            </span>
          ) : (
            <motion.span
              key={line}
              className="inline md:block"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
            >
              {line}{' '}
            </motion.span>
          ),
        )}
      </p>
    </section>
  );
}
