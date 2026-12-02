"use client";
// The five bespoke steps as the centrepiece of a velvet sheet. Laptop: five tall panels;
// the open one widens to show its large gold drawing, numeral and story while the others
// fold into slim spines. It advances by itself, story-style, with a progress line; hover,
// focus or click takes over. Phone: an accordion with the same content.
// Reduced motion: no autoplay, no drawing animation.
import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { DiamondProfile, DiamondTop, NecklaceDrawing, RingDrawing, StepIcon } from "@/components/site/illustrations";

type Step = { name: string; line: string; long: string };
type Ill = ComponentType<{ className?: string; delay?: number }>;

const ConversationArt: Ill = ({ className, delay }) => <StepIcon name="Conversation" className={className} delay={delay} />;
const art: Record<string, { Ill: Ill; size: string; note: string }> = {
  Conversation: { Ill: ConversationArt, size: "w-36", note: "a message, or a visit" },
  Sketch: { Ill: NecklaceDrawing, size: "w-72", note: "pencil and colour" },
  Approval: { Ill: DiamondTop, size: "w-48", note: "a realistic image first" },
  Craft: { Ill: DiamondProfile, size: "w-60", note: "set by hand" },
  Delivery: { Ill: RingDrawing, size: "w-40", note: "with its certificate" },
};

const DURATION = 6;
const ease = [0.16, 1, 0.3, 1] as const;

export function StepsShowcase({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [wide, setWide] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.45 });
  const reduced = useReducedMotion();
  const playing = inView && !hold && !reduced && wide;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const next = () => setActive((a) => (a + 1) % steps.length);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(steps.length - 1, a + 1)); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
  };

  return (
    <div ref={ref} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      {/* laptop: expanding panels */}
      <div role="tablist" aria-label="The five steps" onKeyDown={onKey} className="hidden h-[min(600px,74svh)] min-h-[520px] gap-3 lg:flex">
        {steps.map((s, i) => {
          const open = i === active;
          const { Ill, size, note } = art[s.name] ?? art.Approval;
          return (
            <div key={s.name}
              className={`group relative min-w-0 overflow-hidden rounded-[6px] border transition-[flex-grow,background-color,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "border-[color-mix(in_oklch,var(--color-ochre-light)_35%,transparent)] bg-velvet-2" : "border-[color-mix(in_oklch,var(--color-paper-on-velvet)_10%,transparent)] bg-transparent hover:bg-velvet-2"}`}
              style={{ flexGrow: open ? 5.2 : 1, flexBasis: 0 }}
              onMouseEnter={() => setActive(i)}
            >
              {/* soft gold light behind the open drawing */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                style={{ opacity: open ? 1 : 0, background: "radial-gradient(60% 50% at 70% 38%, oklch(80% 0.09 82 / 0.12), transparent 70%)" }} />

              <button role="tab" aria-selected={open} aria-controls={`step-panel-${i}`} id={`step-tab-${i}`} tabIndex={open ? 0 : -1}
                onClick={() => setActive(i)} className="absolute inset-0 z-10 cursor-pointer bg-transparent text-left" aria-label={`Step ${i + 1}: ${s.name}`} />

              {/* spine (closed) */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-8 transition-opacity duration-500"
                style={{ opacity: open ? 0 : 1, transitionDelay: open ? "0s" : "0.25s" }} aria-hidden="true">
                <span className="t-label text-ochre-light">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-serif text-paper-on-velvet transition-colors group-hover:text-ochre-light"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: "clamp(1.75rem, 1.2rem + 1vw, 2.25rem)", lineHeight: 1 }}>{s.name}</span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-[color-mix(in_oklch,var(--color-paper-on-velvet)_16%,transparent)] text-ochre-light">
                  <StepIcon name={s.name} className="h-5 w-5" />
                </span>
              </div>

              {/* open content */}
              <AnimatePresence>
                {open && (
                  <motion.div key={s.name} id={`step-panel-${i}`} role="tabpanel" aria-labelledby={`step-tab-${i}`}
                    className="absolute inset-0 grid gap-8 p-9 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:p-12"
                    initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.3, duration: 0.5 } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                    <div className="flex min-w-0 flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="t-label text-ochre-light">Step {i + 1} of {steps.length}</span>
                        <Ill className="h-auto w-24 text-ochre-light xl:hidden" delay={0.35} />
                      </div>
                      <div>
                        <motion.p className="t-serif leading-none text-ochre-light" style={{ fontSize: "clamp(5rem, 3rem + 5vw, 8.5rem)", letterSpacing: "-0.04em" }}
                          initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35, duration: 0.9, ease }}>
                          {String(i + 1).padStart(2, "0")}
                        </motion.p>
                        <motion.h3 className="t-h1 mt-4 text-paper-on-velvet" initial={{ y: 24, opacity: 0, filter: "blur(6px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.45, duration: 0.9, ease }}>
                          {s.name}
                        </motion.h3>
                        <motion.p className="t-lead soft mt-5 max-w-[26em]" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.55, duration: 0.9, ease }}>
                          {s.long}
                        </motion.p>
                      </div>
                    </div>
                    <div className="relative hidden min-w-0 place-items-center xl:grid">
                      <Ill className={`${size} h-auto max-w-full text-ochre-light`} delay={0.35} />
                      <motion.span className="t-note absolute bottom-2 right-0 flex items-center gap-3 text-paper-on-velvet"
                        initial={{ opacity: 0, x: 12 }} animate={{ opacity: 0.8, x: 0 }} transition={{ delay: 1.6, duration: 0.8, ease }}>
                        <span className="inline-block h-px w-8 bg-ochre-light" />{note}
                      </motion.span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* progress line */}
              {open && (
                <span className="absolute inset-x-0 bottom-0 z-20 h-[2px] bg-[color-mix(in_oklch,var(--color-paper-on-velvet)_10%,transparent)]" aria-hidden="true">
                  {playing ? (
                    <motion.span key={`p-${active}`} className="block h-full origin-left bg-ochre-light"
                      initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: DURATION, ease: "linear" }} onAnimationComplete={next} />
                  ) : (
                    <span className="block h-full bg-ochre-light" />
                  )}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* phone and tablet: accordion */}
      <ol className="grid gap-3 lg:hidden">
        {steps.map((s, i) => {
          const open = i === active;
          const { Ill, size, note } = art[s.name] ?? art.Approval;
          return (
            <li key={s.name} className={`overflow-hidden rounded-[6px] border transition-colors duration-500 ${open ? "border-[color-mix(in_oklch,var(--color-ochre-light)_35%,transparent)] bg-velvet-2" : "border-[color-mix(in_oklch,var(--color-paper-on-velvet)_12%,transparent)]"}`}>
              <button aria-expanded={open} aria-controls={`step-m-${i}`} onClick={() => setActive(i)}
                className="flex min-h-[72px] w-full cursor-pointer items-center gap-4 bg-transparent px-5 text-left text-paper-on-velvet">
                <span className="t-label w-7 text-ochre-light">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-serif flex-1" style={{ fontSize: 26, lineHeight: 1.1 }}>{s.name}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-[color-mix(in_oklch,var(--color-paper-on-velvet)_16%,transparent)] text-ochre-light">
                  <StepIcon name={s.name} className="h-5 w-5" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div id={`step-m-${i}`} key="c" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease }} className="overflow-hidden">
                    <div className="grid gap-6 px-5 pt-2 pb-7">
                      <div className="grid place-items-center py-4">
                        <Ill className={`${size} h-auto max-w-[70%] text-ochre-light`} delay={0.2} />
                      </div>
                      <p className="soft">{s.long}</p>
                      <span className="t-note flex items-center gap-3 text-ochre-light"><span className="inline-block h-px w-8 bg-ochre-light" />{note}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
