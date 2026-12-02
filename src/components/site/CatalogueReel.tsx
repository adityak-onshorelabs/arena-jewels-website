"use client";
// Catalogue reel: vertical scroll pins the section and drives the pieces sideways.
// Mechanic adapted from the studio's Star Asiya fleet reel (pinned sticky viewport,
// scroll progress mapped to a horizontal track, index rail). Visuals are Arena's:
// velvet plates, outline numerals, gold rail. Native scroll + CSS sticky; the track
// follows a spring so the motion stays smooth on stepped mouse wheels.
// Pins on every screen size (requested 2 Dec 2026). With reduced motion the track follows
// the scroll 1:1 (no spring, no parallax or tilt). Before hydration it is a native swipe carousel.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import type { Piece } from "@/content/pieces";
import { coverOf, typeLabel } from "@/lib/pieces";
import { messages, waLink } from "@/lib/whatsapp";
import { Arrow, WhatsAppIcon } from "@/components/site/marks";

export function CatalogueReel({ pieces, header, endCard }: { pieces: Piece[]; header?: ReactNode; endCard?: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [dist, setDist] = useState(0);
  const [panelW, setPanelW] = useState(0);
  const [active, setActive] = useState(0);
  const n = pieces.length;

  useEffect(() => {
    const measure = () => {
      const on = true;
      setPinned(on);
      const t = track.current;
      if (!t) return;
      const first = t.querySelector<HTMLElement>("[data-panel]");
      setPanelW(first ? first.offsetWidth + parseFloat(getComputedStyle(t).columnGap || "0") : 0);
      setDist(on ? Math.max(0, t.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [n]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, (v) => -v * dist);
  const reduced = useReducedMotion();
  const sprung = useSpring(raw, { stiffness: 110, damping: 26, mass: 0.7 });
  const x = reduced ? raw : sprung;
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (pinned) setActive(Math.min(n - 1, Math.max(0, Math.round(v * (n - 1)))));
  });

  const onNativeScroll = () => {
    if (pinned || !track.current || !panelW) return;
    setActive(Math.min(n - 1, Math.round(track.current.scrollLeft / panelW)));
  };

  return (
    <section ref={section} className="reel on-velvet relative" aria-label="Catalogue" style={{ height: pinned ? `calc(100svh + ${dist}px)` : undefined }}>
      <div className={pinned ? "sticky top-0 flex h-[100svh] flex-col overflow-hidden" : "flex flex-col"} style={{ paddingTop: "calc(var(--header-h) + 28px)" }}>
        {header && <div className="wrap w-full">{header}</div>}

        <motion.div
          ref={track}
          className={`reel-track ${pinned ? "" : "reel-native"}`}
          style={pinned ? { x } : undefined}
          onScroll={onNativeScroll}
        >
          {pieces.map((p, i) => (
            <Panel key={p.slug} piece={p} i={i} n={n} x={x} panelW={panelW} pinned={pinned && !reduced} />
          ))}
          {endCard && <div data-end className="reel-end">{endCard}</div>}
        </motion.div>

        <div className="wrap mt-auto w-full pb-4 pt-3 lg:pb-6 lg:pt-4">
          <div className="flex items-end justify-between gap-6">
            <p className="reel-count" aria-live="polite">
              <span className="text-ochre-light">{String(active + 1).padStart(2, "0")}</span>
              <span className="soft"> / {String(n).padStart(2, "0")}</span>
            </p>
            <ol className="hidden gap-5 pr-20 xl:flex" aria-hidden="true">
              {pieces.map((p, i) => (
                <li key={p.slug} className={`t-label transition-colors duration-300 ${i === active ? "text-ochre-light" : "soft"}`}>{p.name}</li>
              ))}
            </ol>
          </div>
          <div className="relative mt-3 h-px bg-[color-mix(in_oklch,var(--color-paper-on-velvet)_18%,transparent)]">
            <motion.span className="absolute inset-0 origin-left bg-ochre-light" style={{ scaleX: pinned ? (reduced ? scrollYProgress : bar) : (n > 1 ? active / (n - 1) : 1) }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Panel({ piece, i, n, x, panelW, pinned }: { piece: Piece; i: number; n: number; x: MotionValue<number>; panelW: number; pinned: boolean }) {
  const img = coverOf(piece);
  const isSketch = !piece.images[0] && !piece.render;
  // offset of this panel from the viewport's left edge, in px
  const rel = useTransform(x, (v) => v + i * panelW);
  const imgX = useTransform(rel, (r) => (pinned ? r * -0.12 : 0));
  const numX = useTransform(rel, (r) => (pinned ? r * 0.22 : 0));
  const tilt = useTransform(rel, (r) => (pinned && panelW ? Math.max(-2.5, Math.min(2.5, (r / panelW) * -2.5)) : 0));

  return (
    <article data-panel className="reel-panel">
      <div className="reel-copy">
        <motion.span aria-hidden="true" className="reel-num" style={{ x: numX }}>{String(i + 1).padStart(2, "0")}</motion.span>
        <p className="t-label text-ochre-light">{piece.code} · {typeLabel[piece.type]}{piece.fromSketch ? " · from sketch" : ""}</p>
        <h3 className="reel-name">{piece.name}</h3>
        <p className="soft mt-4 max-w-[26em]">{piece.line}</p>
        <ul className="mt-6 hidden flex-wrap gap-2 lg:flex" aria-label="Details">
          {["9K · 14K · 18K", "Natural or lab-grown", "Made to order"].map((d) => (
            <li key={d} className="reel-chip">{d}</li>
          ))}
        </ul>
        <div className="reel-actions mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link className="btn btn-primary" href={`/collections/${piece.slug}`}>View piece</Link>
          <a className="link" href={waLink(messages.piece(piece.name, piece.code, piece.slug))} target="_blank" rel="noopener">
            <WhatsAppIcon size={16} /> Enquire <Arrow />
          </a>
        </div>
        <span className="sr-only">{`Piece ${i + 1} of ${n}`}</span>
      </div>
      <Link href={`/collections/${piece.slug}`} className="reel-plate" aria-label={`${piece.name}, view piece`}>
        <motion.div className="absolute inset-0" style={{ rotate: tilt }}>
          <motion.div className="absolute inset-y-0 -left-[10%] w-[120%]" style={{ x: imgX }}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 40vw, 80vw"
              style={{ objectFit: "cover", objectPosition: img.objectPosition ?? "50% 50%" }}
              className={isSketch ? "bg-paper" : ""} />
          </motion.div>
        </motion.div>
      </Link>
    </article>
  );
}
