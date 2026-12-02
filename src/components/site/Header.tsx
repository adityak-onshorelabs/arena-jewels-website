"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { Sparkle, WhatsAppIcon } from "@/components/site/marks";
import { messages, waLink } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site.config";

const links = [
  { href: "/collections", label: "Collections" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const savedY = useRef(0);
  const { scrollY } = useScroll();

  // Solid after the first screenful of scroll; slides away going down, returns going up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    if (y < 160) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => setSolid(window.scrollY > 24));
    return () => cancelAnimationFrame(id);
  }, []);

  // Let sticky bars below the header (filters, step counter) slide up when it hides.
  useEffect(() => {
    document.documentElement.dataset.header = hidden && !open ? "hidden" : "shown";
  }, [hidden, open]);

  const close = (restoreFocus = true) => {
    setOpen(false);
    document.documentElement.dataset.menu = "closed";
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, savedY.current);
    if (restoreFocus) burger.current?.focus();
  };

  const openMenu = () => {
    savedY.current = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${savedY.current}px`;
    document.body.style.width = "100%";
    document.documentElement.dataset.menu = "open";
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">
        Skip to content
      </a>
      <header className="site-header" data-solid={solid} data-hidden={hidden && !open}>
        <div className="wrap site-header-inner grid grid-cols-[1fr_auto_1fr] items-center">
          {/* left: nav on laptop, menu button on phone */}
          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            {links.slice(0, 2).map((l) => (
              <Link key={l.href} href={l.href} className="nav-link" aria-current={pathname.startsWith(l.href) ? "page" : undefined}>{l.label}</Link>
            ))}
          </nav>
          <button ref={burger} className="icon-btn -ml-2.5 lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={openMenu}>
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
              <path d="M4 10h18M4 16h12" />
            </svg>
          </button>

          <Link href="/" className="block text-ochre" aria-label="Arena Jewels, home">
            <Logo className="h-10 w-auto lg:h-14" />
          </Link>

          <div className="flex items-center justify-end gap-10">
            <nav aria-label="More" className="hidden items-center gap-10 lg:flex">
              {links.slice(2).map((l) => (
                <Link key={l.href} href={l.href} className="nav-link" aria-current={pathname.startsWith(l.href) ? "page" : undefined}>{l.label}</Link>
              ))}
            </nav>
            <a className="btn btn-ghost btn-sm hidden lg:inline-flex" href={waLink(messages.general)} target="_blank" rel="noopener">Enquire</a>
            <a className="icon-btn -mr-2.5 lg:hidden" href={waLink(messages.general)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
              <WhatsAppIcon size={20} />
            </a>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 flex flex-col bg-paper"
            style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="wrap grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center">
              <button className="icon-btn -ml-2.5" aria-label="Close menu" onClick={() => close()} autoFocus>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <Logo className="h-9 w-auto text-ochre" />
              <span />
            </div>
            <nav aria-label="Menu" className="wrap mt-10 flex flex-1 flex-col">
              {[{ href: "/", label: "Home" }, ...links].map((l, i) => {
                const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <motion.div key={l.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease }}
                    className="border-b border-rule">
                    <Link href={l.href} onClick={() => close(false)} aria-current={active ? "page" : undefined}
                      className="t-serif flex items-center justify-between py-3 text-graphite no-underline" style={{ fontSize: 40, lineHeight: 1.15 }}>
                      {active ? <em>{l.label}</em> : l.label}
                      <span className="t-label soft">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div className="mt-auto grid gap-4 pb-8 pt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
                <a className="btn btn-primary" href={waLink(messages.general)} target="_blank" rel="noopener">
                  <WhatsAppIcon size={18} /> Chat on WhatsApp
                </a>
                <p className="t-small soft flex items-start gap-2"><Sparkle size={10} className="mt-1.5 text-ochre" />{siteConfig.address.short}</p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
