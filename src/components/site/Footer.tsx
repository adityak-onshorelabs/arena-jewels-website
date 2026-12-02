import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CentreLines, InstagramIcon, WhatsAppIcon } from "@/components/site/marks";
import { siteConfig } from "@/config/site.config";
import { messages, waLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="on-velvet relative isolate overflow-hidden" style={{ paddingBottom: "calc(72px + env(safe-area-inset-bottom))" }}>
      <div className="sheet in" style={{ paddingBottom: 48 }}>
        <CentreLines x={null} y="calc(var(--sheet-pad) * 0.45)" />
        <div className="wrap grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo className="h-auto w-40 text-paper-on-velvet lg:w-52" />
            <address className="t-small soft mt-6 not-italic">
              {siteConfig.address.lines.slice(1).map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
          <nav aria-label="Footer" className="grid content-start gap-1">
            {[["/", "Home"], ["/collections", "Collections"], ["/bespoke", "Bespoke"], ["/about", "About"], ["/visit", "Visit us"]].map(([h, l]) => (
              <Link key={h} href={h} className="py-1.5 text-paper-on-velvet no-underline hover:text-ochre-light">{l}</Link>
            ))}
          </nav>
          <div className="flex content-start gap-2 md:justify-end">
            <a className="icon-btn text-ochre-light" href={waLink(messages.general)} target="_blank" rel="noopener" aria-label="Chat with Arena Jewels on WhatsApp"><WhatsAppIcon size={24} /></a>
            <a className="icon-btn text-ochre-light" href={siteConfig.instagram} target="_blank" rel="noopener" aria-label="Arena Jewels on Instagram"><InstagramIcon size={24} /></a>
          </div>
        </div>
        <div className="wrap t-small soft mt-16 flex flex-col gap-2 md:flex-row md:justify-between">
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
      <WhatsAppIcon size={26} />
    </a>
  );
}
