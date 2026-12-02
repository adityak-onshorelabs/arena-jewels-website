"use client";
// Signature interaction: "Lift the butter paper" (DESIGN.md §4).
// Mechanic adapted from Watermelon `scrub-slider`: a scrubbed value drives a clip.
// The sketch sits on tracing over the approval render, both on the same centre lines.
// Keyboard and screen readers use the native range input; pointers drag the paper edge.
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Piece } from "@/content/pieces";
import { MarginNote, Tick, WhatsAppIcon } from "@/components/site/marks";
import { messages, waLink } from "@/lib/whatsapp";

type Item = Pick<Piece, "slug" | "name" | "code" | "sketch" | "render" | "notes" | "line">;

export function ButterPaperReveal({ items, showTabs = true, cta = true, frameOnly = false }: { items: Item[]; showTabs?: boolean; cta?: boolean; frameOnly?: boolean }) {
  const [idx, setIdx] = useState(0);
  const [v, setV] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const peeked = useRef(false);
  const item = items[idx];
  const done = v >= 99;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // One gentle peek the first time the frame is seen, so people know the paper moves.
  useEffect(() => {
    if (reduced || !frame.current) return;
    const el = frame.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !peeked.current) {
        peeked.current = true;
        setTimeout(() => setV(16), 500);
        setTimeout(() => setV((x) => (x === 16 ? 0 : x)), 1500);
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const fromPointer = useCallback((clientX: number) => {
    const r = frame.current!.getBoundingClientRect();
    setV(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const choose = (i: number) => {
    setIdx(i);
    setV(0);
  };

  const settle = () => {
    setDragging(false);
    setV((x) => (x > 50 ? 100 : 0));
  };

  const renderLayer = (
    <div className="plate absolute inset-0 grid place-items-center on-velvet">
      {item.render ? (
        <Image src={item.render.src} alt={item.render.alt} fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
      ) : (
        <div className="grid max-w-[16em] gap-2 px-6 text-center">
          <span className="t-label" style={{ color: "var(--color-ochre-light)" }}>Approval render</span>
          <span className="t-small soft">The finished image of this design is being made from the sketch (review fix #1). It will appear here.</span>
        </div>
      )}
      <span className="t-label absolute bottom-3 left-4" style={{ color: "var(--color-ochre-light)" }}>Approval render · {item.code}</span>
    </div>
  );

  const sketchLayer = item.sketch && (
    <Image src={item.sketch.src} alt={item.sketch.alt} fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover"
      style={{ objectPosition: item.sketch.objectPosition ?? "50% 50%" }} priority={idx === 0} />
  );

  return (
    <div className={frameOnly ? "" : "grid gap-10 lg:grid-cols-12 lg:items-center"}>
      <div className={frameOnly ? "hidden" : "lg:col-span-5 lg:col-start-1 grid content-start gap-6"}>
        {showTabs && items.length > 1 && (
          <div role="tablist" aria-label="Designs" className="flex flex-wrap gap-x-5 gap-y-1">
            {items.map((it, i) => (
              <button key={it.slug} role="tab" aria-selected={i === idx} onClick={() => choose(i)}
                className={`t-label inline-flex min-h-11 cursor-pointer items-center gap-1.5 bg-transparent ${i === idx ? "text-graphite" : "soft hover:text-graphite"}`}>
                <Tick on={i === idx} />
                {it.name}
              </button>
            ))}
          </div>
        )}
        <div>
          <h3 className="t-h3">{item.name}</h3>
          <p className="t-label soft mt-1">{item.code} · drawn by hand</p>
          <p className="mt-4 measure">{item.line}</p>
        </div>
        {item.notes && (
          <ul className="grid gap-2">
            {item.notes.map((n) => (
              <li key={n.text}><MarginNote text={n.text} tone={n.tone} /></li>
            ))}
          </ul>
        )}
        {cta && (
          <div className="flex flex-wrap items-center gap-4">
            <a className="btn btn-primary" href={waLink(messages.closing)} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Draw mine</a>
          </div>
        )}
      </div>

      <div className={frameOnly ? "" : "max-lg:order-first lg:col-span-6 lg:col-start-7"}>
        {reduced ? (
          <div className="grid grid-cols-2 gap-3">
            <figure className="relative aspect-[4/5] sketch-plate">{sketchLayer}<figcaption className="sr-only">Sketch</figcaption></figure>
            <figure className="relative aspect-[4/5]">{renderLayer}</figure>
          </div>
        ) : (
          <>
            <div
              ref={frame}
              className="relative aspect-[4/5] select-none overflow-hidden border border-rule"
              style={{ touchAction: "pan-y", cursor: dragging ? "grabbing" : "grab" }}
              onPointerDown={(e) => { frame.current?.setPointerCapture(e.pointerId); setDragging(true); fromPointer(e.clientX); }}
              onPointerMove={(e) => dragging && fromPointer(e.clientX)}
              onPointerUp={settle}
              onPointerCancel={settle}
            >
              {renderLayer}
              {/* the butter paper */}
              <div className="absolute inset-0 bg-tracing" aria-hidden="true"
                style={{ clipPath: `inset(0 0 0 ${v}%)`, transition: dragging ? "none" : "clip-path 0.4s var(--ease-paper)" }}>
                {sketchLayer}
                <span className="absolute inset-0" style={{ background: "color-mix(in oklch, var(--color-tracing) 22%, transparent)" }} />
              </div>
              {/* paper edge + handle */}
              <div aria-hidden="true" className="pointer-events-none absolute top-0 bottom-0"
                style={{ left: `${v}%`, transition: dragging ? "none" : "left 0.4s var(--ease-paper)", opacity: done ? 0 : 1 }}>
                <span className="absolute top-0 bottom-0 -left-px w-px bg-graphite-soft" />
                <span className="absolute top-1/2 -left-[22px] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ochre bg-paper text-ochre">
                  <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 1 1 5l4 4M13 1l4 4-4 4" /></svg>
                </span>
              </div>
              {done && (
                <span className="absolute top-4 right-4 h-9 w-9 on-velvet bg-transparent" aria-hidden="true"><Tick className="h-9 w-9" /></span>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <label htmlFor={`lift-${item.slug}`} className="t-label soft">
                {done ? "Approved: the piece as it will be made" : "Drag the paper aside"}
              </label>
              <input id={`lift-${item.slug}`} type="range" min={0} max={100} step={10} value={Math.round(v)}
                onChange={(e) => setV(+e.target.value)} aria-label="Reveal the finished piece"
                aria-valuetext={`${Math.round(v)} percent revealed`}
                className="w-32 accent-[var(--color-ochre)]" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
