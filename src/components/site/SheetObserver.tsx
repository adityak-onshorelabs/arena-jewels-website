"use client";
// Adds `.in` to each .sheet, .rise and .reveal when it enters view, once. Content is
// server-rendered visible; the `js` class on <html> is what enables the reveal.
// A MutationObserver also picks up elements that mount later (client navigation,
// Suspense boundaries). Elements React has not hydrated yet are left alone until it has,
// so the class never causes a hydration mismatch.
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SEL = ".sheet, .rise, .reveal";
const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber"));

export function SheetObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(SEL).forEach((el) => el.classList.add("in"));
      return;
    }
    const timers = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          io.unobserve(el);
          if (hydrated(el)) {
            el.classList.add("in");
          } else {
            // Not hydrated yet: look again shortly (re-observing fires a fresh entry).
            const t = window.setTimeout(() => { timers.delete(t); io.observe(el); }, 120);
            timers.add(t);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>(`.sheet:not(.in), .rise:not(.in), .reveal:not(.in)`).forEach((el) => {
        if (!seen.has(el)) { seen.add(el); io.observe(el); }
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); timers.forEach(clearTimeout); };
  }, [pathname]);
  return null;
}
