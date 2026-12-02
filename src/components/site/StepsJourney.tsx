"use client";
// Bespoke page: the five steps, driven by scroll. On laptops the velvet sheet pins and
// scrolling opens the panels one after another (a cousin of the home showcase), each
// with its real material: the sketch, the approval drawing, the finished piece. A
// segmented rail fills step by step; its labels jump to a step. On phones (and with
// reduced motion) the steps become a deck of cards that stack as you scroll.
import Image from "next/image";
import { useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { DiamondProfile, DiamondTop, StepIcon } from "@/components/site/illustrations";

type Step = { name: string; line: string; long: string };
type Media =
  | { kind: "image"; src: string; alt: string; pos?: string; paper?: boolean; aspect: string }
  | { kind: "art"; Ill: ComponentType<{ className?: string; delay?: number }>; size: string };

const ConversationArt: ComponentType<{ className?: string; delay?: number }> = (p) => <StepIcon name="Conversation" {...p} />;

// Real material where it exists; gold drawings where it does not (never stock).
const media: Record<string, Media> = {
  Conversation: { kind: "art", Ill: ConversationArt, size: "w-40" },
  Sketch: { kind: "image", src: "/media/sketches/sketch-1.jpg", alt: "The designer's coloured pencil sketch of a triangle necklace", pos: "50% 62%", paper: true, aspect: "4/5" },
  Approval: { kind: "art", Ill: DiamondTop, size: "w-56" },
  Craft: { kind: "art", Ill: DiamondProfile, size: "w-64" },
  Delivery: { kind: "image", src: "/media/catalogue/catalogue-05.jpg", alt: "Finished cushion-cut diamond necklace on a black velvet bust", aspect: "1/1" },
};
const notes: Record<string, string> = {
  Conversation: "a message, or a visit",
  Sketch: "pencil and colour",
  Approval: "nothing made until you are sure",
  Craft: "shaped and set by hand",
  Delivery: "with its certificate",
};

const ease = [0.16, 1, 0.3, 1] as const;

export function StepsJourney({ steps }: { steps: Step[] }) {
  const reduced = useReducedMotion();
  return (
    <>
      {!reduced && <Pinned steps={steps} />}
      <Deck steps={steps} className={reduced ? "" : "lg:hidden"} />
    </>
  );
}

/* ---------------- laptop: pinned, scroll-driven panels ---------------- */
function Pinned({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = steps.length;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.5 });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.9999)))));

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const dist = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / n) * dist, behavior: "smooth" });
  };

  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${100 + n * 75}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden" style={{ paddingTop: "calc(var(--header-h) + 20px)", paddingBottom: 28 }}>
        <div className="wrap flex min-h-0 flex-1 flex-col">
          {/* rail */}
          <div className="grid grid-cols-5 gap-3">
            {steps.map((s, i) => (
              <button key={s.name} onClick={() => jump(i)} className="group grid cursor-pointer gap-3 bg-transparent pb-2 text-left" aria-label={`Go to step ${i + 1}: ${s.name}`}>
                <span className="relative block h-[2px] overflow-hidden bg-[color-mix(in_oklch,var(--color-paper-on-velvet)_12%,transparent)]">
                  <Segment p={p} i={i} n={n} />
                </span>
                <span className={`t-label flex items-center gap-2 transition-colors duration-500 ${i === active ? "text-ochre-light" : "soft group-hover:text-paper-on-velvet"}`}>
                  {String(i + 1).padStart(2, "0")} · {s.name}
                </span>
              </button>
            ))}
          </div>

          {/* panels */}
          <div className="mt-6 flex min-h-0 flex-1 gap-3">
            {steps.map((s, i) => {
              const open = i === active;
              const done = i < active;
              return (
                <div key={s.name}
                  className={`relative min-w-0 overflow-hidden rounded-[6px] border transition-[flex-grow,background-color,border-color] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "border-[color-mix(in_oklch,var(--color-ochre-light)_35%,transparent)] bg-velvet-2" : "border-[color-mix(in_oklch,var(--color-paper-on-velvet)_10%,transparent)]"}`}
                  style={{ flexGrow: open ? 6 : 1, flexBasis: 0 }}>
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                    style={{ opacity: open ? 1 : 0, background: "radial-gradient(55% 55% at 72% 45%, oklch(80% 0.09 82 / 0.1), transparent 70%)" }} />

                  {/* spine */}
                  <button onClick={() => jump(i)} tabIndex={open ? -1 : 0} aria-label={`Go to step ${i + 1}: ${s.name}`}
                    className="absolute inset-0 flex cursor-pointer flex-col items-center justify-between bg-transparent py-7 transition-opacity duration-500"
                    style={{ opacity: open ? 0 : 1, pointerEvents: open ? "none" : "auto", transitionDelay: open ? "0s" : "0.3s" }}>
                    <span className="t-label text-ochre-light">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`t-serif ${done ? "text-ochre-light" : "text-paper-on-velvet"}`}
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: "clamp(1.75rem, 1.2rem + 1vw, 2.5rem)", lineHeight: 1 }}>{s.name}</span>
                    <span className={`grid h-11 w-11 place-items-center rounded-full border text-ochre-light ${done ? "border-ochre-light" : "border-[color-mix(in_oklch,var(--color-paper-on-velvet)_16%,transparent)]"}`}>
                      {done ? (
                        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true"><path d="M3.5 10.5 L8 15 L16.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      ) : (
                        <StepIcon name={s.name} className="h-5 w-5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence>
                    {open && (
                      <motion.div key={s.name} className="absolute inset-0 grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-10 p-10 xl:p-12"
                        initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.35, duration: 0.5 } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                        <div className="flex min-w-0 flex-col justify-between">
                          <span className="t-label text-ochre-light">Step {i + 1} of {n}</span>
                          <div>
                            <motion.p className="t-serif leading-none text-ochre-light" style={{ fontSize: "clamp(5rem, 2.5rem + 6vw, 10rem)", letterSpacing: "-0.04em" }}
                              initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 1, ease }}>
                              {String(i + 1).padStart(2, "0")}
                            </motion.p>
                            <motion.h2 className="t-h1 mt-3 text-paper-on-velvet" initial={{ y: 24, opacity: 0, filter: "blur(6px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.5, duration: 0.9, ease }}>
                              {s.name}
                            </motion.h2>
                            <motion.p className="t-lead soft mt-5 max-w-[26em]" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.9, ease }}>
                              {s.long}
                            </motion.p>
                            <motion.p className="t-note mt-6 flex items-center gap-3 text-ochre-light" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.8, ease }}>
                              <span className="inline-block h-px w-8 bg-ochre-light" />{notes[s.name]}
                            </motion.p>
                          </div>
                        </div>
                        <MediaBlock step={s} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <p className="t-label soft mt-4 flex items-center justify-between">
            <span>Scroll to move through the steps</span>
            <span className="t-serif normal-case tracking-normal text-paper-on-velvet" style={{ fontSize: 22 }}>
              <span className="text-ochre-light">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Segment({ p, i, n }: { p: MotionValue<number>; i: number; n: number }) {
  const scaleX = useTransform(p, (v) => Math.max(0, Math.min(1, v * n - i)));
  return <motion.span className="absolute inset-0 origin-left bg-ochre-light" style={{ scaleX }} />;
}

function MediaBlock({ step }: { step: Step }) {
  const m = media[step.name];
  if (!m) return <div />;
  if (m.kind === "art") {
    return (
      <div className="relative grid min-w-0 place-items-center">
        <span aria-hidden="true" className="absolute inset-[12%] rounded-full border border-[color-mix(in_oklch,var(--color-ochre-light)_14%,transparent)]" />
        <m.Ill className={`${m.size} relative h-auto max-w-[80%] text-ochre-light`} delay={0.4} />
      </div>
    );
  }
  return (
    <div className="grid min-h-0 min-w-0 place-items-center">
      <motion.div className={`frame relative h-full max-h-full w-auto max-w-full ${m.paper ? "frame-paper" : ""}`} style={{ aspectRatio: m.aspect }}
        initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ delay: 0.35, duration: 1.2, ease }}>
        <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ delay: 0.35, duration: 1.8, ease }}>
          <Image src={m.src} alt={m.alt} fill sizes="(min-width: 1024px) 36vw, 90vw"
            style={{ objectFit: m.paper ? "cover" : "contain", objectPosition: m.pos ?? "50% 50%" }} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ---------------- phones: a deck of cards that stack as you scroll ---------------- */
function Deck({ steps, className }: { steps: Step[]; className: string }) {
  return (
    <ol className={`wrap grid gap-6 pb-10 ${className}`}>
      {steps.map((s, i) => {
        const m = media[s.name];
        return (
          <li key={s.name} className="sticky" style={{ top: `calc(var(--header-h) + 12px + ${i * 14}px)` }}>
            <article className="overflow-hidden rounded-[6px] border border-[color-mix(in_oklch,var(--color-ochre-light)_22%,transparent)] bg-velvet-2 shadow-[0_-20px_40px_-20px_oklch(0%_0_0/0.6)]">
              <header className="flex items-center gap-4 border-b border-[color-mix(in_oklch,var(--color-paper-on-velvet)_10%,transparent)] px-5 py-4">
                <span className="t-serif text-ochre-light" style={{ fontSize: 34, lineHeight: 1 }}>{String(i + 1).padStart(2, "0")}</span>
                <h2 className="t-serif flex-1 text-paper-on-velvet" style={{ fontSize: 28, lineHeight: 1.1 }}>{s.name}</h2>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-[color-mix(in_oklch,var(--color-paper-on-velvet)_16%,transparent)] text-ochre-light">
                  <StepIcon name={s.name} className="h-5 w-5" />
                </span>
              </header>
              <div className="relative grid place-items-center" style={{ aspectRatio: "4/3", background: m?.kind === "image" && m.paper ? "#fbf9f5" : "#050406" }}>
                {m?.kind === "image" ? (
                  <Image src={m.src} alt={m.alt} fill sizes="92vw" style={{ objectFit: m.paper ? "cover" : "contain", objectPosition: m.pos ?? "50% 50%" }} />
                ) : m ? (
                  <m.Ill className={`${m.size} h-auto max-w-[60%] text-ochre-light`} />
                ) : null}
              </div>
              <div className="grid gap-4 px-5 py-6">
                <p className="soft">{s.long}</p>
                <p className="t-note flex items-center gap-3 text-ochre-light"><span className="inline-block h-px w-8 bg-ochre-light" />{notes[s.name]}</p>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}

