"use client";
// The collection as a calm gallery wall: masonry columns, each photograph at its own
// proportions (never cropped). On laptops the middle column drifts against the others
// as you scroll, a slow parallax that replaces the old pinned horizontal reel.
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import type { Piece } from "@/content/pieces";
import { PieceCard } from "@/components/site/Plate";

function split<T>(items: T[], n: number) {
  const cols: T[][] = Array.from({ length: n }, () => []);
  items.forEach((it, i) => cols[i % n].push(it));
  return cols;
}

export function Gallery({ pieces, arch = false, parallax = true }: { pieces: Piece[]; arch?: boolean; parallax?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.6 });
  const on = parallax && !reduced;

  return (
    <div ref={ref}>
      {/* laptop: three columns */}
      <div className="hidden gap-[clamp(24px,3vw,56px)] lg:flex">
        {split(pieces, 3).map((col, c) => (
          <Column key={c} p={p} amount={on ? (c === 1 ? 110 : c === 0 ? -24 : 40) : 0} className={c === 1 ? "pt-28" : c === 2 ? "pt-12" : ""}>
            {col.map((piece) => (
              <PieceCard key={piece.slug} piece={piece} arch={arch} i={c} sizes="(min-width: 1440px) 420px, 30vw" />
            ))}
          </Column>
        ))}
      </div>
      {/* phone and tablet: two columns, the second set lower */}
      <div className="flex gap-4 md:gap-6 lg:hidden">
        {split(pieces, 2).map((col, c) => (
          <div key={c} className={`flex min-w-0 flex-1 flex-col gap-10 ${c === 1 ? "pt-16" : ""}`}>
            {col.map((piece) => (
              <PieceCard key={piece.slug} piece={piece} arch={arch} i={c} sizes="(min-width: 768px) 46vw, 46vw" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Column({ p, amount, className, children }: { p: MotionValue<number>; amount: number; className?: string; children: React.ReactNode }) {
  const y = useTransform(p, [0, 1], [amount, -amount]);
  return (
    <motion.div className={`flex min-w-0 flex-1 flex-col gap-[clamp(48px,6vw,96px)] ${className ?? ""}`} style={{ y }}>
      {children}
    </motion.div>
  );
}
