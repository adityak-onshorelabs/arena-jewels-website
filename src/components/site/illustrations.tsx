"use client";
// Hairline gold drawings in the manner of a jeweller's design sheet: facet diagrams,
// a necklace, a ring, a drop earring, the logo's swash and sparkle. Each one draws itself
// in (SVG pathLength) the first time it is seen. Decorative only (aria-hidden).
import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { starPath } from "@/components/site/marks";

type Stroke = { d: string; w?: number; fill?: boolean; twinkle?: boolean };

const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

export function Drawing({ viewBox, strokes, className, style, duration = 1.8, stagger = 0.05, delay = 0, amount = 0.3 }: {
  viewBox: string; strokes: Stroke[]; className?: string; style?: CSSProperties;
  duration?: number; stagger?: number; delay?: number; amount?: number;
}) {
  const reduced = useReducedMotion();
  // On the home page the intro overlay plays first; wait for it.
  const [base] = useState(() =>
    typeof document !== "undefined" && document.documentElement.dataset.intro === "play" ? 1.9 : 0,
  );
  const d0 = base + delay;
  let line = 0;
  return (
    <motion.svg
      viewBox={viewBox}
      className={className}
      style={style}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {strokes.map((s, i) => {
        if (s.fill) {
          const dot = (
            <motion.path
              d={s.d}
              fill="currentColor"
              stroke="none"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              variants={{
                hidden: { opacity: 0, scale: 0.2 },
                show: { opacity: 1, scale: 1, transition: { delay: d0 + duration * 0.7 + (i % 6) * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
              }}
            />
          );
          return s.twinkle ? (
            <g key={i} className="twinkle" style={{ "--tw": `${(i % 5) * 0.7}s` } as CSSProperties}>{dot}</g>
          ) : (
            <g key={i}>{dot}</g>
          );
        }
        const k = line++;
        return (
          <motion.path
            key={i}
            d={s.d}
            strokeWidth={s.w ?? 1}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              show: {
                pathLength: 1,
                opacity: 1,
                transition: {
                  pathLength: { delay: d0 + k * stagger, duration, ease: [0.65, 0, 0.35, 1] },
                  opacity: { delay: d0 + k * stagger, duration: 0.01 },
                },
              },
            }}
          />
        );
      })}
    </motion.svg>
  );
}

type Props = { className?: string; style?: CSSProperties; delay?: number };

/** Side view of a round brilliant: table, crown, girdle, pavilion. */
export function DiamondProfile(p: Props) {
  const strokes: Stroke[] = [
    { d: "M60 32H140" },
    { d: "M60 32L20 66M140 32L180 66" },
    { d: "M20 66H180M20 72H180M20 66V72M180 66V72" },
    { d: "M60 32L46 66M60 32L78 66M86 32L78 66M86 32L100 66M114 32L100 66M114 32L122 66M140 32L122 66M140 32L154 66", w: 0.8 },
    { d: "M20 72L100 158L180 72" },
    { d: "M46 72L100 158M78 72L100 158M100 72V158M122 72L100 158M154 72L100 158", w: 0.8 },
    { d: starPath(172, 20, 9), fill: true, twinkle: true },
    { d: starPath(30, 130, 5), fill: true, twinkle: true },
  ];
  return <Drawing viewBox="0 0 200 170" strokes={strokes} {...p} />;
}

/** Top view of a round brilliant: octagonal table, star and kite facets. */
export function DiamondTop(p: Props) {
  const c = 100, R = 80, T = 38, S = 60;
  const pt = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return [+(c + r * Math.cos(a)).toFixed(2), +(c + r * Math.sin(a)).toFixed(2)];
  };
  const tbl = Array.from({ length: 8 }, (_, k) => pt(T, k * 45 + 22.5));
  const table = `M${tbl.map((q) => q.join(" ")).join("L")}Z`;
  let stars = "", kites = "";
  for (let k = 0; k < 8; k++) {
    const a = tbl[k], b = tbl[(k + 1) % 8];
    const s = pt(S, k * 45 + 45);
    stars += `M${a.join(" ")}L${s.join(" ")}L${b.join(" ")}`;
    const g = pt(R, k * 45 + 22.5);
    kites += `M${a.join(" ")}L${g.join(" ")}`;
    const g1 = pt(R, k * 45 + 22.5), g2 = pt(R, k * 45 + 67.5);
    kites += `M${g1.join(" ")}L${s.join(" ")}L${g2.join(" ")}`;
  }
  const strokes: Stroke[] = [
    { d: circle(c, c, R) },
    { d: table },
    { d: stars, w: 0.8 },
    { d: kites, w: 0.8 },
    { d: starPath(178, 24, 8), fill: true, twinkle: true },
  ];
  return <Drawing viewBox="0 0 200 200" strokes={strokes} duration={2} stagger={0.15} {...p} />;
}

/** A fine chain with graduated stones and a pear drop. */
export function NecklaceDrawing(p: Props) {
  const P0 = [24, 14], P1 = [44, 206], P2 = [276, 206], P3 = [296, 14];
  const at = (t: number) => {
    const u = 1 - t;
    const x = u ** 3 * P0[0] + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t ** 3 * P3[0];
    const y = u ** 3 * P0[1] + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t ** 3 * P3[1];
    return [+x.toFixed(2), +y.toFixed(2)];
  };
  let stones = "";
  for (let t = 0.26; t <= 0.745; t += 0.0405) {
    const [x, y] = at(t);
    const r = 2.2 + 2.4 * (1 - Math.abs(t - 0.5) / 0.25);
    if (Math.abs(t - 0.5) > 0.02) stones += circle(x, y, +r.toFixed(2));
  }
  const [cx, cy] = at(0.5);
  const strokes: Stroke[] = [
    { d: `M${P0.join(" ")}C${P1.join(" ")} ${P2.join(" ")} ${P3.join(" ")}` },
    { d: stones, w: 0.9 },
    { d: circle(cx, cy + 5, 3.4) },
    { d: `M${cx} ${cy + 9}C${cx - 13} ${cy + 26} ${cx - 17} ${cy + 46} ${cx} ${cy + 56}C${cx + 17} ${cy + 46} ${cx + 13} ${cy + 26} ${cx} ${cy + 9}Z` },
    { d: `M${cx} ${cy + 16}C${cx - 7} ${cy + 28} ${cx - 9} ${cy + 41} ${cx} ${cy + 48}C${cx + 9} ${cy + 41} ${cx + 7} ${cy + 28} ${cx} ${cy + 16}Z`, w: 0.7 },
    { d: starPath(cx + 34, cy + 26, 6), fill: true, twinkle: true },
    { d: starPath(cx - 40, cy + 44, 4), fill: true, twinkle: true },
    { d: starPath(276, 60, 5), fill: true, twinkle: true },
  ];
  return <Drawing viewBox="0 0 320 230" strokes={strokes} duration={2.2} stagger={0.12} {...p} />;
}

/** A solitaire ring, front view. */
export function RingDrawing(p: Props) {
  const strokes: Stroke[] = [
    { d: circle(100, 140, 62) },
    { d: circle(100, 140, 52), w: 0.8 },
    { d: "M84 56H116M84 56L74 66M116 56L126 66M74 66H126M74 66L100 92L126 66" },
    { d: "M92 56L88 66M100 56V66M108 56L112 66M88 66L100 92M112 66L100 92", w: 0.7 },
    { d: "M80 68L86 80M120 68L114 80", w: 0.8 },
    { d: starPath(146, 46, 7), fill: true, twinkle: true },
  ];
  return <Drawing viewBox="0 0 200 215" strokes={strokes} duration={1.8} stagger={0.1} {...p} />;
}

/** A drop earring: stud, bar and a tapering frame filled with stones. */
export function EarringDrawing(p: Props) {
  const stones = [[70, 118, 6], [60, 136, 5], [80, 136, 5], [70, 152, 6], [58, 162, 4.5], [82, 162, 4.5], [70, 176, 5], [70, 192, 3.5]]
    .map(([x, y, r]) => circle(x, y, r)).join("");
  const strokes: Stroke[] = [
    { d: circle(70, 24, 10) },
    { d: circle(70, 24, 5), w: 0.7 },
    { d: "M70 34V72" },
    { d: "M70 72C44 112 38 162 70 210C102 162 96 112 70 72Z" },
    { d: stones, w: 0.8 },
    { d: starPath(108, 40, 6), fill: true, twinkle: true },
  ];
  return <Drawing viewBox="0 0 140 220" strokes={strokes} duration={1.8} stagger={0.12} {...p} />;
}

/** The swash and stone from the Arena wordmark, drawn as one gesture. */
export function Swash(p: Props) {
  const strokes: Stroke[] = [
    { d: "M8 96C70 88 132 38 220 26C282 18 320 34 332 70C338 88 358 100 392 102", w: 1.1 },
    { d: circle(52, 84, 6), w: 0.9 },
    { d: circle(52, 84, 2.2), fill: true },
    { d: starPath(372, 40, 9), fill: true, twinkle: true },
  ];
  return <Drawing viewBox="0 0 400 116" strokes={strokes} duration={2} {...p} />;
}

/* ---------- Step icons (the bespoke journey) ---------- */
const icons: Record<string, Stroke[]> = {
  Conversation: [
    { d: "M9 11H31A4 4 0 0 1 35 15V25A4 4 0 0 1 31 29H19L12 35V29H9A4 4 0 0 1 5 25V15A4 4 0 0 1 9 11Z" },
    { d: "M35 18H39A4 4 0 0 1 43 22V31A4 4 0 0 1 39 35H37V40L31 35H24" },
    { d: "M13 20H27M13 24H22", w: 0.8 },
  ],
  Sketch: [
    { d: "M12 36L33 9L38 13L17 40L11 42Z" },
    { d: "M30 13L35 17", w: 0.8 },
    { d: "M6 44C14 40 22 46 30 42C34 40 38 40 42 42", w: 0.8 },
  ],
  Approval: [
    { d: circle(24, 24, 17) },
    { d: "M16 24.5L22 30.5L33 17.5", w: 1.2 },
  ],
  Craft: [
    { d: "M14 16H34L42 24L24 42L6 24Z" },
    { d: "M6 24H42M19 16L24 24L29 16M24 24V42M14 16L16 24M34 16L32 24", w: 0.8 },
  ],
  Delivery: [
    { d: "M9 20H39V41H9Z" },
    { d: "M6 14H42V20H6Z" },
    { d: "M24 14V41", w: 0.8 },
    { d: "M24 14C18 5 9 9 15 13C18 15 24 14 24 14C24 14 30 15 33 13C39 9 30 5 24 14", w: 0.8 },
  ],
};

export function StepIcon({ name, className, delay = 0 }: { name: string; className?: string; delay?: number }) {
  return <Drawing viewBox="0 0 48 48" strokes={icons[name] ?? icons.Approval} className={className} duration={1.2} stagger={0.15} delay={delay} amount={0.6} />;
}
