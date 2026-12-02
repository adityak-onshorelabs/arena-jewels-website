"use client";
// Signature interaction: "Lift the butter paper". The hand-drawn sketch lies on tracing
// paper over the approval render; drag the edge (or use the range input / arrow keys)
// to lift it. Until real approval renders exist, the layer underneath says so honestly,
// with a gold line drawing of the piece type instead of a fake photograph.
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Piece } from "@/content/pieces";
import { MarginNote, Sparkle, Tick, WhatsAppIcon } from "@/components/site/marks";
import { EarringDrawing, NecklaceDrawing, RingDrawing } from "@/components/site/illustrations";
import { messages, waLink } from "@/lib/whatsapp";

type Item = Pick<Piece, "slug" | "name" | "code" | "type" | "sketch" | "render" | "notes" | "line">;
const ease = [0.16, 1, 0.3, 1] as const;

export function ButterPaperReveal({ items, showTabs = true, cta = true, frameOnly = false }: { items: Item[]; showTabs?: boolean; cta?: boolean; frameOnly?: boolean }) {
  const [idx, setIdx] = useState(0);
  const [v, setV] = useState(0);
  const [dragging, setDragging] = useState(false);
  const reduced = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const peeked = useRef(false);
  const item = items[idx];
  const done = v >= 99;

  // One gentle peek the first time the frame is seen, so people know the paper moves.
  useEffect(() => {
    if (reduced || !frame.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !peeked.current) {
        peeked.current = true;
        setTimeout(() => setV(22), 700);
        setTimeout(() => setV((x) => (x === 22 ? 0 : x)), 1900);
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(frame.current);
    return () => io.disconnect();
  }, [reduced]);

  const fromPointer = useCallback((clientX: number) => {
    const r = frame.current!.getBoundingClientRect();
    setV(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const choose = (i: number) => { setIdx(i); setV(0); };
  const settle = () => { setDragging(false); setV((x) => (x > 50 ? 100 : 0)); };

  const Drawing = item.type === "earrings" ? EarringDrawing : item.type === "necklace" ? NecklaceDrawing : RingDrawing;

  const renderLayer = (
    <div className="on-velvet absolute inset-0 grid place-items-center overflow-hidden">
      {item.render ? (
        <Image src={item.render.src} alt={item.render.alt} fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-contain" />
      ) : (
        <div className="grid justify-items-center gap-6 px-8 text-center">
          <Drawing key={item.slug} className="h-auto w-[min(62%,260px)] text-ochre-light" />
          <div className="grid max-w-[20em] gap-2">
            <span className="t-serif text-paper-on-velvet" style={{ fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)", lineHeight: 1.2 }}>
              The approval render <em>comes next</em>
            </span>
            <span className="t-small soft">Before any gold is touched, you see a realistic image of the finished piece.</span>
          </div>
        </div>
      )}
      <span className="t-label absolute top-5 left-5 text-ochre-light">Approval</span>
      {done && (
        <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease }}
          className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full border border-[color-mix(in_oklch,var(--color-ochre-light)_50%,transparent)]" aria-hidden="true">
          <Tick className="h-5 w-5" />
        </motion.span>
      )}
    </div>
  );

  const sketchLayer = item.sketch && (
    <Image src={item.sketch.src} alt={item.sketch.alt} fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover"
      style={{ objectPosition: item.sketch.objectPosition ?? "50% 50%" }} priority={idx === 0} />
  );

  const frameEl = reduced ? (
    <div className="grid grid-cols-2 gap-3">
      <figure className="frame frame-paper relative aspect-[4/5]">{sketchLayer}<figcaption className="sr-only">Sketch</figcaption></figure>
      <figure className="frame relative aspect-[4/5]">{renderLayer}</figure>
    </div>
  ) : (
    <>
      <div
        ref={frame}
        className="frame relative mx-auto aspect-[4/5] w-full max-w-[min(100%,calc((100svh-var(--header-h)-120px)*0.8))] select-none"
        style={{ touchAction: "pan-y", cursor: dragging ? "grabbing" : "grab", boxShadow: "0 40px 80px -40px oklch(15.5% 0.012 300 / 0.35)" }}
        onPointerDown={(e) => { frame.current?.setPointerCapture(e.pointerId); setDragging(true); fromPointer(e.clientX); }}
        onPointerMove={(e) => dragging && fromPointer(e.clientX)}
        onPointerUp={settle}
        onPointerCancel={settle}
      >
        {renderLayer}
        {/* the butter paper */}
        <div className="absolute inset-0 bg-[#fbf9f5]" aria-hidden="true"
          style={{ clipPath: `inset(0 0 0 ${v}%)`, transition: dragging ? "none" : "clip-path 0.7s var(--ease-out-expo)" }}>
          {sketchLayer}
          <span className="t-label absolute top-5 right-5 text-ochre">Sketch</span>
        </div>
        {/* paper edge + handle */}
        <div aria-hidden="true" className="pointer-events-none absolute top-0 bottom-0"
          style={{ left: `${v}%`, transition: dragging ? "none" : "left 0.7s var(--ease-out-expo), opacity 0.4s", opacity: done ? 0 : 1 }}>
          <span className="absolute top-0 bottom-0 -left-px w-px bg-ochre" />
          <span className="absolute top-1/2 grid h-14 w-14 place-items-center rounded-full bg-graphite text-paper shadow-[0_10px_30px_-8px_oklch(15.5%_0.012_300/0.5)]"
            style={{ left: v < 6 ? 6 : v > 94 ? -62 : -28, transform: `translateY(-50%) scale(${dragging ? 0.9 : 1})`, transition: "transform 0.3s var(--ease-out-expo), left 0.4s var(--ease-out-expo)" }}>
            <svg width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"><path d="M5 1 1 5l4 4M17 1l4 4-4 4M8 5h6" /></svg>
          </span>
        </div>
      </div>
      <div className="mx-auto mt-5 flex w-full max-w-[min(100%,calc((100svh-var(--header-h)-120px)*0.8))] items-center justify-between gap-6">
        <label htmlFor={`lift-${item.slug}`} className="t-label soft flex items-center gap-2">
          {done ? <><Tick /> Approved</> : "Drag to lift the paper"}
        </label>
        <input id={`lift-${item.slug}`} type="range" min={0} max={100} step={10} value={Math.round(v)}
          onChange={(e) => setV(+e.target.value)} aria-label="Reveal the finished piece"
          aria-valuetext={`${Math.round(v)} percent revealed`}
          className="h-11 w-36 cursor-pointer accent-[var(--color-ochre)]" />
      </div>
    </>
  );

  if (frameOnly) return frameEl;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
      <div className="max-lg:order-first lg:col-span-6 lg:col-start-7">{frameEl}</div>

      <div className="grid content-start gap-8 lg:col-span-5 lg:col-start-1 lg:row-start-1">
        {showTabs && items.length > 1 && (
          <div role="tablist" aria-label="Designs" className="chips -mx-1 px-1">
            {items.map((it, i) => (
              <button key={it.slug} role="tab" aria-selected={i === idx} onClick={() => choose(i)} className="chip">
                {i === idx && <motion.span layoutId="sketch-tab" className="chip-bg" transition={{ duration: 0.5, ease }} />}
                {it.name}
              </button>
            ))}
          </div>
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={item.slug} initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }} transition={{ duration: 0.5, ease }} className="grid gap-6">
            <div>
              <p className="t-label soft flex items-center gap-2"><Sparkle size={9} className="text-ochre" />{item.code} · drawn by hand</p>
              <h3 className="t-h2 mt-3">{item.name}</h3>
              <p className="t-lead soft mt-4 measure">{item.line}</p>
            </div>
            {item.notes && (
              <ul className="grid gap-2 border-t border-rule pt-6">
                {item.notes.map((n) => (
                  <li key={n.text}><MarginNote text={n.text} tone={n.tone} /></li>
                ))}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
        {cta && (
          <div>
            <a className="btn btn-primary" href={waLink(messages.closing)} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Draw mine</a>
          </div>
        )}
      </div>
    </div>
  );
}
