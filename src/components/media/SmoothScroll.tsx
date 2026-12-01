'use client';

import Lenis from 'lenis';
import { useEffect } from 'react';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Lenis smooth scroll on laptops only (pointer: fine, 1024 px+), never with reduce motion. */
export function SmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    let lenis: Lenis | undefined;
    let raf = 0;
    const start = () => {
      if (lenis || !mq.matches) return;
      lenis = new Lenis({ lerp: 0.1 });
      window.__lenis = lenis;
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = undefined;
      window.__lenis = undefined;
    };
    start();
    const onChange = () => (mq.matches ? start() : stop());
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      stop();
    };
  }, []);
  return null;
}
