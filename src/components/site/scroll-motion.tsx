"use client";
// Scroll-linked motion for inner pages: text that fills in as you read, and the Bespoke
// step sequence (sticky counter + progress rail, steps that sharpen as they reach centre).
// Every effect is tied to scroll position, not time, and goes static with reduced motion.
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Tick } from "@/components/site/marks";

/** Paragraph whose words go from faint to full ink as it scrolls through the screen. */
export function ScrollText({ text, className, as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  const MTag = Tag === "h2" ? motion.h2 : motion.p;
  return (
    <MTag ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} from={i / words.length} to={(i + 1) / words.length} still={!!reduced}>
          {w}
        </Word>
      ))}
    </MTag>
  );
}

function Word({ children, p, from, to, still }: { children: string; p: MotionValue<number>; from: number; to: number; still: boolean }) {
  const opacity = useTransform(p, [from, to], [0.16, 1]);
  const y = useTransform(p, [from, to], [6, 0]);
  return (
    <>
      <motion.span style={still ? undefined : { opacity, y, display: "inline-block" }}>{children}</motion.span>{" "}
    </>
  );
}

type Step = { name: string; long: string };
type Img = { src: string; alt: string; pos?: string; sketch?: boolean };

/** Bespoke steps: the counter and rail stay pinned while the steps scroll past. */
export function StepSequence({ steps, images }: { steps: Step[]; images: Record<number, Img> }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const rail = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)))));

  return (
    <section ref={ref} aria-label="Five steps" className="relative" style={{ overflowX: "clip" }}>
      <div className="wrap grid gap-8 lg:grid-cols-12">
        {/* pinned counter */}
        <div className="sticky z-10 lg:col-span-4" style={{ top: "calc(var(--header-h) + 12px)", alignSelf: "start" }}>
          <div className="step-pin">
            <div className="relative h-[1em] overflow-hidden step-big" aria-hidden="true">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={active} className="block"
                  initial={{ y: "100%", rotate: 6 }} animate={{ y: "0%", rotate: 0 }} exit={{ y: "-100%", rotate: -6 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  {String(active + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="min-w-0 flex-1">
              <p className="t-label text-ochre">Step {active + 1} of {steps.length}</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={active} className="t-h3 mt-1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }}>
                  {steps[active].name}
                </motion.p>
              </AnimatePresence>
              <div className="mt-4 h-[2px] w-full bg-rule lg:hidden">
                <motion.span className="block h-full origin-left bg-ochre" style={{ scaleX: rail }} />
              </div>
            </div>
          </div>
          <ol className="mt-10 hidden gap-1 lg:grid" aria-hidden="true">
            {steps.map((s, i) => (
              <li key={s.name} className={`flex items-center gap-3 py-1.5 transition-colors duration-300 ${i === active ? "text-graphite" : "soft"}`}>
                <Tick on={i <= active} />
                <span className="t-label">{s.name}</span>
              </li>
            ))}
          </ol>
          <div className="absolute top-0 -left-6 hidden h-full w-[2px] bg-rule lg:block" aria-hidden="true">
            <motion.span className="block h-full w-full origin-top bg-ochre" style={{ scaleY: rail }} />
          </div>
        </div>

        {/* steps */}
        <ol className="lg:col-span-7 lg:col-start-6">
          {steps.map((s, i) => (
            <StepItem key={s.name} step={s} i={i} img={images[i]} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function StepItem({ step, i, img }: { step: Step; i: number; img?: Img }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const { scrollYProgress: through } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(through, [0, 1], [-50, 50]);

  return (
    <motion.li ref={ref} className="step-item" style={reduced ? undefined : { opacity, x, scale }}>
      <p className="t-label soft">{String(i + 1).padStart(2, "0")} · {step.name}</p>
      <h2 className="t-h2 mt-3">{step.name}</h2>
      <p className="t-lead mt-5 measure">{step.long}</p>
      {img && (
        <div className={`plate relative mt-10 overflow-hidden ${img.sketch ? "sketch-plate" : ""}`} style={{ aspectRatio: "5/4" } as CSSProperties}>
          <motion.div className="absolute -inset-y-[10%] inset-x-0" style={reduced ? undefined : { y: imgY }}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 50vw, 92vw" style={{ objectFit: "cover", objectPosition: img.pos ?? "50% 50%" }} />
          </motion.div>
        </div>
      )}
    </motion.li>
  );
}

/** Full-width image that opens from a narrow window and settles from a zoom as it scrolls in. */
export function ScaleIn({ children, className, style }: { children: React.ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const inset = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const clipPath = useTransform(inset, (v) => `inset(${v}% ${v * 1.4}% ${v}% ${v * 1.4}%)`);
  return (
    <motion.div ref={ref} className={`relative overflow-hidden ${className ?? ""}`} style={reduced ? style : { ...style, clipPath }}>
      <motion.div className="absolute inset-0" style={reduced ? undefined : { scale }}>{children}</motion.div>
    </motion.div>
  );
}
