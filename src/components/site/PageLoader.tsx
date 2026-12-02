"use client";
// Loader between screens. An internal link click is held for a moment while a velvet
// curtain rises with the gold wordmark and a drawing line; the route changes under it,
// then the curtain lifts away. Back/forward, same-page links, new tabs and reduced
// motion are left alone.
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/brand/Logo";

const ease = [0.76, 0, 0.24, 1] as const;
const COVER_MS = 650;

export function PageLoader() {
  const router = useRouter();
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.hasAttribute("download")) return;
      if (a.target && a.target !== "_self") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      const href = url.pathname + url.search + url.hash;
      pending.current = href;
      setShow(true);
      router.prefetch(href);
      window.setTimeout(() => router.push(href), COVER_MS);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // The new page has rendered under the curtain: lift it.
  useEffect(() => {
    if (!pending.current) return;
    pending.current = null;
    const t = window.setTimeout(() => setShow(false), 250);
    return () => clearTimeout(t);
  }, [pathname]);

  // Safety: never leave the curtain down.
  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(() => { pending.current = null; setShow(false); }, 5000);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          aria-hidden="true"
          className="on-velvet fixed inset-0 z-[90] grid place-items-center"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.6, ease }}
        >
          <motion.div
            className="grid w-[min(220px,52vw)] justify-items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.3 } }}
          >
            <Logo className="h-auto w-full text-ochre-light" />
            <span className="relative block h-px w-full overflow-hidden bg-[color-mix(in_oklch,var(--color-paper-on-velvet)_14%,transparent)]">
              <span className="loader-bar absolute inset-y-0 left-0 w-1/3 bg-ochre-light" />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
