import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Swash } from "@/components/site/illustrations";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/marks";
import { siteConfig } from "@/config/site.config";
import { messages, waLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="on-velvet relative isolate overflow-hidden" style={{ paddingBottom: "calc(32px + env(safe-area-inset-bottom))" }}>
      <div className="wrap pt-24 lg:pt-32">
        <div className="grid justify-items-center text-center">
          <Swash className="w-[min(320px,70vw)] text-ochre-light opacity-80" />
          <Logo className="mt-6 h-auto w-[min(420px,78vw)] text-ochre-light" />
          <p className="t-lead soft mt-8 max-w-[26em]">Drawn by hand and made to order at Charni Road, Mumbai.</p>
          <a className="btn btn-primary mt-10" href={waLink(messages.general)} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Begin a conversation</a>
        </div>

        <hr className="hair mt-24" />

        <div className="grid gap-10 py-12 md:grid-cols-3 md:items-start">
          <address className="t-small soft not-italic">
            {siteConfig.address.lines.slice(1).map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1 md:justify-center">
            {[["/collections", "Collections"], ["/bespoke", "Bespoke"], ["/about", "About"], ["/visit", "Visit"]].map(([h, l]) => (
              <Link key={h} href={h} className="t-small py-2 text-paper-on-velvet no-underline transition-colors hover:text-ochre-light">{l}</Link>
            ))}
          </nav>
          <div className="flex gap-1 md:justify-end">
            <a className="icon-btn text-paper-on-velvet transition-colors hover:text-ochre-light" href={waLink(messages.general)} target="_blank" rel="noopener" aria-label="Chat with Arena Jewels on WhatsApp"><WhatsAppIcon size={20} /></a>
            <a className="icon-btn text-paper-on-velvet transition-colors hover:text-ochre-light" href={siteConfig.instagram} target="_blank" rel="noopener" aria-label="Arena Jewels on Instagram"><InstagramIcon size={20} /></a>
          </div>
        </div>

        <div className="t-label soft flex flex-col gap-2 border-t border-[color-mix(in_oklch,var(--color-paper-on-velvet)_12%,transparent)] pt-6 md:flex-row md:justify-between">
          <span>© 2026 Arena Jewels</span>
          <a href={siteConfig.credit.url} target="_blank" rel="noopener" className="text-inherit no-underline hover:text-ochre-light">{siteConfig.credit.label}</a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a className="wa-float" href={waLink(messages.general)} target="_blank" rel="noopener" aria-label="Chat with Arena Jewels on WhatsApp">
      <WhatsAppIcon size={24} />
    </a>
  );
}
