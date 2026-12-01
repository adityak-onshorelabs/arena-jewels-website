'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { BackgroundVideo } from '@/components/media/BackgroundVideo';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { media } from '@/content/media';
import { heroCopy, introCopy } from '@/content/copy';
import { duration, ease, introTimeline, stagger } from '@/lib/motion';
import { IntroWordmark } from './IntroWordmark';

interface HeroProps {
  beginHref: string;
}

type Phase = 'logo' | 'message' | 'done';

/**
 * Home hero with its opening intro: wordmark, then the headline, then the page.
 * Any tap, key or scroll skips straight to the end. Reduce motion skips the intro.
 */
export function Hero({ beginHref }: HeroProps) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('logo');
  const current: Phase = reduce ? 'done' : phase;

  useEffect(() => {
    if (reduce) return;
    const toMessage = window.setTimeout(() => setPhase((p) => (p === 'logo' ? 'message' : p)), introTimeline.messageAt);
    const toDone = window.setTimeout(() => setPhase('done'), introTimeline.doneAt);
    const skip = () => setPhase('done');
    const opts = { once: true, passive: true } as const;
    window.addEventListener('pointerdown', skip, opts);
    window.addEventListener('keydown', skip, opts);
    window.addEventListener('wheel', skip, opts);
    window.addEventListener('touchmove', skip, opts);
    return () => {
      window.clearTimeout(toMessage);
      window.clearTimeout(toDone);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchmove', skip);
    };
  }, [reduce]);

  const showMessage = current !== 'logo';
  const done = current === 'done';

  return (
    <section
      className="on-dark relative h-svh min-h-140 w-full overflow-hidden bg-black text-ivory"
      aria-label="Introduction"
      data-intro-playing={done ? undefined : ''}
    >
      <div
        className={`absolute inset-0 transition-[filter,transform] duration-[1400ms] ease-(--ease-luxe) ${
          done ? 'blur-0 scale-100' : 'scale-110 blur-xl'
        }`}
      >
        <BackgroundVideo {...media.hero} priority />
      </div>
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-[1400ms] ease-(--ease-luxe) ${done ? 'opacity-0' : 'opacity-60'}`}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-black/72 via-black/35 via-45% to-transparent to-60%"
        aria-hidden="true"
      />

      {!reduce && <IntroWordmark visible={current === 'logo'} tagline={introCopy.tagline} />}

      <div className="relative container-luxe flex h-full flex-col justify-end gutter pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-28">
        <h1 className="max-w-[14ch] text-display text-shadow-black/40 text-shadow-lg">
          {heroCopy.headline.map((line, i) => (
            <motion.span
              key={line}
              className="block"
              initial={false}
              animate={
                showMessage ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 32, filter: 'blur(12px)' }
              }
              transition={{
                duration: duration.d4,
                ease: ease.luxe,
                delay: showMessage && !done ? i * stagger.lines : 0,
              }}
            >
              {line}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mt-5 max-w-[30ch] text-lead text-ivory text-shadow-black/80 text-shadow-md"
          initial={false}
          animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: duration.d4, ease: ease.luxe, delay: done ? 0.1 : 0 }}
        >
          {heroCopy.line}
        </motion.p>
        <motion.div
          className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
          initial={false}
          animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: duration.d4, ease: ease.luxe, delay: done ? 0.25 : 0 }}
          style={{ pointerEvents: done ? 'auto' : 'none' }}
        >
          <Button href={beginHref} whatsapp>
            {heroCopy.primary}
          </Button>
          <TextLink href="/collections" tone="light" arrow>
            {heroCopy.secondary}
          </TextLink>
        </motion.div>
      </div>
      <div
        className={`absolute bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 transition-opacity duration-1000 ${
          done ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <div className="relative h-10 w-px bg-gold-light/40">
          <span className="absolute top-0 -left-0.5 size-1.25 rounded-full bg-gold-light motion-safe:animate-[scroll-cue_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}
