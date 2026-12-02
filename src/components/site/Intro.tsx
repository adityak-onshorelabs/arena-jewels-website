"use client";
// Home intro: the gold wordmark is drawn in behind a pencil edge on cream paper, then
// the sheet lifts away upward. Once per session, home only, never with reduced motion
// (decided by the inline script in layout.tsx before first paint). Tap to skip.
import { useEffect } from "react";
import { Logo } from "@/components/brand/Logo";

// The overlay hides itself by CSS at ~2.3s. The flag stays on until the hero's own
// delayed animations have finished, so their timing never jumps.
const TOTAL_MS = 4800;

export function Intro() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play") return;
    const t = setTimeout(() => (html.dataset.intro = "done"), TOTAL_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="intro" aria-hidden="true" onClick={() => (document.documentElement.dataset.intro = "done")}>
      <div className="intro-stage">
        <div className="intro-mark">
          <Logo className="h-auto w-full" />
        </div>
        <span className="intro-pencil" />
        <span className="intro-cap t-label">Bespoke fine jewellery · Mumbai</span>
      </div>
    </div>
  );
}
