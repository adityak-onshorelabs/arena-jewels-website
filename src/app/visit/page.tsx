import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Words } from "@/components/site/Words";
import { Arrow, Eyebrow, Sparkle, WhatsAppIcon } from "@/components/site/marks";
import { RingDrawing } from "@/components/site/illustrations";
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
      <section className="sheet in" style={{ paddingTop: "calc(var(--header-h) + clamp(56px, 8vw, 120px))" }}>
        <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="hero-in"><Eyebrow>Visit us</Eyebrow></div>
            <Words as="h1" className="t-display hero-words mt-8 max-w-[8em]" accent="Charni" text="Come and see us at Charni Road" />
            <address className="t-lead hero-in mt-10 not-italic" style={{ "--d": "0.5s" } as CSSProperties}>
              {siteConfig.address.lines.map((l, i) => (
                <span key={l} className={`flex items-center gap-3 ${i === 0 ? "t-serif text-[1.5rem]" : "soft"}`}>
                  {i === 0 && <Sparkle size={10} className="text-ochre" />}{l}
                </span>
              ))}
            </address>
            {siteConfig.hours ? (
              <dl className="mt-6">{siteConfig.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}</dl>
            ) : (
              <p className="soft hero-in mt-6 measure" style={{ "--d": "0.6s" } as CSSProperties}>Message us on WhatsApp to plan your visit.</p>
            )}
            <div className="hero-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--d": "0.7s" } as CSSProperties}>
              <a className="btn btn-primary" href={waLink(messages.general)} target="_blank" rel="noopener"><WhatsAppIcon size={17} />Chat on WhatsApp</a>
              <a className="link" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener">Open in Google Maps <Arrow /></a>
            </div>
          </div>
          <div className="hero-in lg:col-span-6 lg:col-start-7" style={{ "--d": "0.4s" } as CSSProperties}>
            <div className="frame relative border border-rule" style={{ aspectRatio: "4/5", background: "var(--color-tracing)" }}>
              <iframe title="Map showing Arena Jewels at Charni Road" src={`https://www.google.com/maps?q=${q}&output=embed`}
                className="absolute inset-0 h-full w-full" style={{ border: 0, filter: "grayscale(1) sepia(0.25) contrast(0.95) brightness(1.03)" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="enquire">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <RingDrawing className="w-24 text-ochre" />
            <Eyebrow className="rise mt-10">Begin a piece</Eyebrow>
            <Words as="h2" className="t-h1 mt-6" accent="piece" text="Tell us about your piece" />
            <span id="enquire" className="sr-only">Tell us about your piece</span>
            <p className="soft rise mt-6 measure">Three short answers. We will reply on WhatsApp, usually with a question or two and, soon after, a drawing.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <VisitForm />
          </div>
        </div>
      </section>
    </>
  );
}
