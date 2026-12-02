import type { Metadata } from "next";
import { Words } from "@/components/site/Words";
import { CentreLines, SheetLabel, WhatsAppIcon, Arrow } from "@/components/site/marks";
import { VisitForm } from "@/components/site/VisitForm";
import { siteConfig } from "@/config/site.config";
import { messages, waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Visit us",
  description: "Arena Jewels, The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai.",
};

export default function VisitPage() {
  const q = encodeURIComponent(siteConfig.address.mapsQuery);
  return (
    <>
      <section className="sheet" style={{ paddingTop: "calc(var(--header-h) + 56px)" }}>
        <CentreLines x="calc(var(--gutter) - 20px)" />
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SheetLabel n="V" title="Visit us" />
            <Words as="h1" className="t-h1" text="Come and see us at Charni Road" />
            <address className="stagger t-lead mt-8 not-italic">
              {siteConfig.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
            {siteConfig.hours ? (
              <dl className="mt-6">{siteConfig.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}</dl>
            ) : (
              <p className="soft mt-6 measure">Message us on WhatsApp to plan your visit.</p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a className="btn btn-primary" href={waLink(messages.general)} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Chat on WhatsApp</a>
              <a className="link" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener">Open in Google Maps <Arrow /></a>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="reveal relative border border-rule bg-tracing" style={{ aspectRatio: "4/3" }}>
              <iframe title="Map showing Arena Jewels at Charni Road" src={`https://www.google.com/maps?q=${q}&output=embed`}
                className="absolute inset-0 h-full w-full" style={{ border: 0, filter: "grayscale(0.6) sepia(0.15)" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="enquire">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Words as="h2" className="t-h2" text="Tell us about your piece" />
            <span id="enquire" className="sr-only">Tell us about your piece</span>
            <p className="soft mt-4 measure">Three short answers. We will reply on WhatsApp, usually with a question or two and, soon after, a drawing.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-6">
            <VisitForm />
          </div>
        </div>
      </section>
    </>
  );
}
