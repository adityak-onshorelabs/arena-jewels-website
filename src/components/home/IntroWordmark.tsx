'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { duration, ease } from '@/lib/motion';

interface IntroWordmarkProps {
  /** false once the headline takes over */
  visible: boolean;
  tagline: string;
}

/**
 * The opening moment on Home: the ivory wordmark writes on from left to right,
 * a gold rule and a short line settle under it, then it softly dissolves.
 */
export function IntroWordmark({ visible, tagline }: IntroWordmarkProps) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6"
      initial={false}
      animate={
        visible ? { opacity: 1, filter: 'blur(0px)', scale: 1 } : { opacity: 0, filter: 'blur(12px)', scale: 0.98 }
      }
      transition={{ duration: duration.d2, ease: ease.luxe }}
    >
      <motion.div
        className="w-[min(72vw,440px)]"
        initial={{ clipPath: 'inset(0 100% 0 0)', filter: 'blur(6px)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)', filter: 'blur(0px)' }}
        transition={{ duration: 1.4, ease: ease.inout, delay: 0.2 }}
      >
        <Image
          src="/brand/logo-ivory.svg"
          alt=""
          width={829}
          height={340}
          priority
          unoptimized
          className="h-auto w-full"
        />
      </motion.div>
      <div className="flex flex-col items-center gap-4">
        <motion.span
          className="block h-px w-16 origin-center bg-gold-light"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: duration.d2, ease: ease.luxe, delay: 1.1 }}
        />
        <motion.span
          className="eyebrow text-ivory/80"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.d2, ease: ease.luxe, delay: 1.3 }}
        >
          {tagline}
        </motion.span>
      </div>
    </motion.div>
  );
}
