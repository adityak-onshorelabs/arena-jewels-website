"use client";
// Home intro: the wordmark is drawn in behind a pencil edge, holds, then blurs away
// while the hero headline rises word by word. Choreography adapted from the studio's
// Vision Blend intro (timings only); everything visual is Arena's.
// Plays once per session, home only, never with reduced motion (decided by the inline
// script in layout.tsx before first paint, so there is no flash). Tap to skip.
import { useEffect } from "react";
import { Logo } from "@/components/brand/Logo";

const TOTAL_MS = 2000;

export function Intro() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play") return;
    const t = setTimeout(() => (html.dataset.intro = "done"), TOTAL_MS + 900);
    return () => clearTimeout(t);
  }, []);

  const skip = () => {
    document.documentElement.dataset.intro = "done";
  };

  return (
    <div className="intro" aria-hidden="true" onClick={skip}>
      <div className="intro-stage">
        <div className="intro-mark">
          <Logo className="h-auto w-full" />
        </div>
        <span className="intro-pencil" />
        <span className="intro-cap t-label">Charni Road · Mumbai</span>
      </div>
    </div>
  );
}

/** Headline whose words rise from behind their own line, one after another. */
export function RisingHeadline({ lines, className }: { lines: string[]; className?: string }) {
  let i = 0;
  return (
    <h1 className={className}>
      {lines.map((line, li) => {
        const words = line.split(" ");
        const last = li === lines.length - 1;
        return (
          <span key={li} className="block">
            {words.map((w, wi) => {
              const isFinal = last && wi === words.length - 1 && w.endsWith(".");
              const text = isFinal ? w.slice(0, -1) : w;
              const idx = i++;
              return (
                <span key={wi}>
                  <span className="w"><span style={{ "--i": idx } as React.CSSProperties}>{text}</span></span>
                  {isFinal && <span className="stop" style={{ "--i": idx + 2 } as React.CSSProperties}>.</span>}
                  {wi < words.length - 1 && " "}
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
