'use client';

import { useReducedMotion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { ScrollLayer } from './ScrollLayer';
import { ScrollProgress } from './ScrollProgress';
import { ScrollWipe } from './ScrollWipe';
import { SketchFrame } from './SketchFrame';
import { SketchIntro } from './SketchIntro';
import { SketchPairName } from './SketchPairName';
import type { SketchCopy, SketchPair } from './types';

interface PinnedRevealProps extends SketchCopy {
  pairs: SketchPair[];
}

/** Laptop (1024 px+): the section pins while scrolling wipes each sketch into its finished image. */
export function PinnedReveal({ pairs, eyebrow, heading, caption }: PinnedRevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  if (reduce) {
    return (
      <div className="container-luxe hidden gutter py-32 lg:block">
        <SketchIntro eyebrow={eyebrow} heading={heading} />
        <div className="mt-16 grid grid-cols-3 gap-10">
          {pairs.map((p) => (
            <div key={p.slug}>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative aspect-4/5">
                  <SketchFrame src={p.sketch.src} alt={p.sketch.alt} pencil={!p.product} />
                </div>
                <div className="relative aspect-4/5">
                  <SketchFrame src={p.product?.src ?? p.sketch.src} alt={p.product?.alt ?? p.sketch.alt} />
                </div>
              </div>
              <SketchPairName pair={p} />
            </div>
          ))}
        </div>
        <p className="mt-16 font-serif text-h3 italic">{caption}</p>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${pairs.length * 100 + 60}vh` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="container-luxe grid grid-cols-[1fr_minmax(0,0.9fr)] items-center gap-16 gutter xl:gap-24">
          <div>
            <SketchIntro eyebrow={eyebrow} heading={heading} />
            <div className="relative mt-14 h-28">
              {pairs.map((p, i) => (
                <ScrollLayer key={p.slug} i={i} n={pairs.length} progress={scrollYProgress}>
                  <SketchPairName pair={p} index={i} total={pairs.length} />
                </ScrollLayer>
              ))}
            </div>
            <p className="mt-10 max-w-[26ch] font-serif text-h3 text-black/80 italic">{caption}</p>
            <ScrollProgress n={pairs.length} progress={scrollYProgress} />
          </div>
          <div className="relative mx-auto aspect-4/5 h-[min(78svh,760px)] max-w-full">
            {pairs.map((p, i) => (
              <ScrollLayer key={p.slug} i={i} n={pairs.length} progress={scrollYProgress}>
                <ScrollWipe pair={p} i={i} n={pairs.length} progress={scrollYProgress} />
              </ScrollLayer>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
