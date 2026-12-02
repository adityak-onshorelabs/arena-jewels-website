"use client";
// Small motion pieces: smooth scroll, parallax, velocity marquee.
import { useEffect, useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity, useAnimationFrame, useMotionValue } from "motion/react";
import Lenis from "lenis";

/** Lenis smooth wheel scrolling, laptop pointers only. Recorded in DESIGN.md (2 Dec 2026). */
export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (min-width: 64rem)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: true, anchors: true });
    const stopIfMenu = new MutationObserver(() => {
      if (document.documentElement.dataset.menu === "open") lenis.stop(); else lenis.start();
    });
    stopIfMenu.observe(document.documentElement, { attributes: true, attributeFilter: ["data-menu"] });
    return () => { stopIfMenu.disconnect(); lenis.destroy(); };
  }, []);
  return null;
}

/** Hairline gold scroll progress on the right edge, in place of the hidden scrollbar. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.4 });
  return (
    <div className="scroll-progress" aria-hidden="true">
      <motion.span style={{ scaleY }} />
    </div>
  );
}

/** Moves its child at a different speed from the page while the section crosses the screen. */
export function Parallax({ children, amount = 80, className }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div className="absolute -inset-y-[12%] inset-x-0 motion-reduce:!transform-none" style={{ y }}>{children}</motion.div>
    </div>
  );
}

/** Endless line of piece names; scroll speed and direction gently push it. */
export function Marquee({ items, baseSpeed = 28 }: { items: string[]; baseSpeed?: number }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const boost = useTransform(vel, [-3000, 0, 3000], [-3, 1, 4], { clamp: true });
  const dir = useRef(1);
  const row = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = boost.get();
    if (b < 0) dir.current = -1; else if (b > 1.2) dir.current = 1;
    const w = (row.current?.scrollWidth ?? 0) / 2;
    if (!w) return;
    let next = x.get() - dir.current * baseSpeed * (delta / 1000) * Math.max(1, Math.abs(b));
    if (next <= -w) next += w;
    if (next > 0) next -= w;
    x.set(next);
  });

  const line = items.map((t, i) => (
    <span key={i} className="marquee-item">
      {t}
      <svg viewBox="0 0 20 20" className="marquee-star" aria-hidden="true"><path d="M10 0 Q11.6 8.4 20 10 Q11.6 11.6 10 20 Q8.4 11.6 0 10 Q8.4 8.4 10 0Z" fill="currentColor" /></svg>
    </span>
  ));

  return (
    <div className="marquee" aria-hidden="true">
      <motion.div ref={row} className="marquee-row" style={{ x }}>
        {line}
        {line}
      </motion.div>
    </div>
  );
}
