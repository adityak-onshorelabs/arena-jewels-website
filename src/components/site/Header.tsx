"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Tick, WhatsAppIcon } from "@/components/site/marks";
import { messages, waLink } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site.config";

const links = [
  { href: "/collections", label: "Collections" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit us" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const savedY = useRef(0);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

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

  const over = isHome && !scrolled && !open;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3">
        Skip to content
      </a>
      <header className="site-header" data-over={over} data-solid={!over}>
        <div className="wrap flex w-full items-center justify-between gap-4">
          <button ref={burger} className="icon-btn lg:hidden -ml-2.5" aria-label="Open menu" aria-expanded={open} onClick={openMenu}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 8h18M3 16h12" />
            </svg>
          </button>
          <Link href="/" className="block text-inherit max-lg:absolute max-lg:left-1/2 max-lg:-translate-x-1/2" aria-label="Arena Jewels, home">
            <Logo className={`h-10 w-auto lg:h-12 ${over ? "" : "text-ochre"}`} />
          </Link>
          <span className="w-11 lg:hidden" aria-hidden="true" />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} className="nav-link" aria-current={active ? "page" : undefined}>
                  {active && <Tick />}
                  {l.label}
                </Link>
              );
            })}
            <a className="btn btn-primary ml-2" style={{ minHeight: 44, padding: "0 22px" }} href={waLink(messages.general)} target="_blank" rel="noopener">
              Enquire
            </a>
          </nav>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col bg-tracing" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
          <div className="wrap flex h-[60px] w-full items-center justify-between">
            <button className="icon-btn -ml-2.5" aria-label="Close menu" onClick={() => close()} autoFocus>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
            <Logo className="h-10 w-auto text-ochre" />
            <span className="w-11" />
          </div>
          <nav aria-label="Menu" className="wrap relative mt-8 flex flex-1 flex-col gap-4 pl-10">
            <span aria-hidden="true" className="absolute top-2 bottom-24 w-px bg-rule" style={{ left: "calc(var(--gutter) + 8px)" }} />
            {[{ href: "/", label: "Home" }, ...links].map((l) => {
              const active = l.href === "/" ? isHome : pathname.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} onClick={() => close(false)} className="t-h2 flex items-center gap-3 py-1 text-graphite no-underline" style={{ fontSize: 36 }} aria-current={active ? "page" : undefined}>
                  {l.label}
                  {active && <Tick />}
                </Link>
              );
            })}
            <div className="mt-auto grid gap-4 pb-8">
              <a className="btn btn-primary" href={waLink(messages.general)} target="_blank" rel="noopener">
                <WhatsAppIcon size={18} /> Chat on WhatsApp
              </a>
              <p className="t-small soft">{siteConfig.address.short}</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
