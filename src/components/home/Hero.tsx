'use client';

import { motion, useReducedMotion } from 'motion/react';
import { BackgroundVideo } from '@/components/media/BackgroundVideo';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { media } from '@/content/media';
import { heroCopy } from '@/content/copy';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ beginHref }: { beginHref: string }) {
  const reduce = useReducedMotion();
  const rise = (delay: number, y = 32) =>
    reduce ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.2, ease, delay } };

  return (
    <section className="on-dark relative h-svh min-h-[560px] w-full overflow-hidden bg-black text-ivory" aria-label="Introduction">
      <BackgroundVideo {...media.hero} priority />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(14_14_14/0.72)_0%,rgb(14_14_14/0.35)_45%,rgb(14_14_14/0)_60%)]"
        aria-hidden="true"
      />
      <div className="gutter container-luxe relative flex h-full flex-col justify-end pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-28">
        <h1 className="text-display max-w-[14ch] [text-shadow:0_2px_24px_rgb(14_14_14/0.45)]">
          {heroCopy.headline.map((line, i) => (
            <motion.span key={line} className="block" {...rise(0.2 + i * 0.12)}>
              {line}
            </motion.span>
          ))}
        </h1>
        <motion.p className="mt-5 max-w-[30ch] text-lead text-ivory [text-shadow:0_1px_12px_rgb(14_14_14/0.8)]" {...rise(0.6, 16)}>
          {heroCopy.line}
        </motion.p>
        <motion.div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" {...rise(0.8, 16)}>
          <Button href={beginHref} whatsapp>
            {heroCopy.primary}
          </Button>
          <TextLink href="/collections" tone="light" arrow>
            {heroCopy.secondary}
          </TextLink>
        </motion.div>
      </div>
      <div className="absolute bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="relative h-10 w-px bg-gold-light/40">
          <span className="absolute -left-[2px] top-0 h-[5px] w-[5px] rounded-full bg-gold-light motion-safe:animate-[scroll-cue_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}
