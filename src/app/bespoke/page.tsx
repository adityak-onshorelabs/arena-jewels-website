import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Words } from "@/components/site/Words";
import { Eyebrow, MarginNote, WhatsAppIcon } from "@/components/site/marks";
import { DiamondProfile, DiamondTop, EarringDrawing, Swash } from "@/components/site/illustrations";
import { ScrollText } from "@/components/site/scroll-motion";
import { StepsJourney } from "@/components/site/StepsJourney";
import { faq, journey, purity } from "@/content/copy";
import { messages, waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "The bespoke journey",
  description: "How an Arena piece is made: conversation, sketch, approval, craft and delivery. Natural or lab-grown diamonds, 9K to 18K gold, and old gold exchange.",
};


export default function BespokePage() {
  return (
    <>
      <section className="sheet in relative overflow-hidden" style={{ paddingTop: "calc(var(--header-h) + clamp(56px, 8vw, 120px))" }}>
        <div className="wrap grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="hero-in"><Eyebrow>The bespoke journey</Eyebrow></div>
            <Words as="h1" className="t-display hero-words mt-8 max-w-[9em]" accent="made" text="How your piece is made" />
          </div>
          <div className="hidden justify-end lg:col-span-3 lg:col-start-10 lg:flex">
            <EarringDrawing className="w-32 text-ochre" delay={0.6} />
          </div>
        </div>
        <div className="wrap mt-16 lg:mt-24">
          <ScrollText className="t-statement max-w-[20em]" text="Every Arena piece is made once, for one person. This is how an idea becomes an heirloom, in five unhurried steps." />
        </div>
      </section>

      {/* The five steps: pinned and scroll-driven on laptops, a stacking deck on phones */}
      <section className="on-velvet relative" aria-labelledby="steps">
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[60svh]" style={{ background: "radial-gradient(50% 60% at 50% 0%, oklch(80% 0.09 82 / 0.08), transparent 70%)" }} />
        <div className="sheet wrap relative" style={{ paddingBottom: "clamp(40px, 5vw, 64px)" }}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow className="rise">Five steps</Eyebrow>
              <Words as="h2" className="t-h1 mt-6" accent="heirloom" text="From your first message to your heirloom" />
              <span id="steps" className="sr-only">Five steps</span>
            </div>
            <p className="t-lead soft rise lg:col-span-4 lg:col-start-9">Each step opens as you scroll. Nothing is made until you have seen it and said yes.</p>
          </div>
        </div>
        <StepsJourney steps={journey} />
        <div className="h-[clamp(64px,10vw,140px)]" aria-hidden="true" />
      </section>

      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="materials">
        <div className="wrap">
          <div className="mb-16 max-w-[40rem]">
            <Eyebrow className="rise">Materials</Eyebrow>
            <Words as="h2" className="t-h1 mt-6" accent="gold" text="Diamonds and gold, chosen with you" />
            <span id="materials" className="sr-only">Materials</span>
          </div>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-end gap-6">
                <DiamondProfile className="h-24 w-auto text-ochre" />
                <DiamondTop className="h-24 w-auto text-ochre" delay={0.3} />
              </div>
              <h3 className="t-h2 mt-10">Natural or lab-grown</h3>
              <p className="rise mt-5 measure soft">Both are real diamonds and both come certified. We help you choose what feels right for your piece.</p>
              <ul className="mt-8 grid gap-3">
                <li className="rise"><MarginNote text="natural, certified" tone="aqua" /></li>
                <li className="rise" style={{ "--d": 120 } as CSSProperties}><MarginNote text="lab-grown, certified" tone="aqua" /></li>
              </ul>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h3 className="t-h2">Gold purity</h3>
              <dl className="mt-8">
                {purity.map((g, i) => (
                  <div key={g.k} className="rise grid grid-cols-[5.5rem_1fr] items-baseline gap-6 border-t border-rule py-7 last:border-b md:grid-cols-[8rem_1fr]" style={{ "--d": i * 120 } as CSSProperties}>
                    <dt className="t-h1 text-ochre" style={{ fontVariantNumeric: "lining-nums" }}>{g.k}</dt>
                    <dd className="soft">{g.line}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="t-h3 mt-12">Your old gold</h3>
              <p className="soft mt-3 measure">Old gold can be exchanged towards a new piece, valued at the day’s gold rate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sheet" aria-labelledby="questions">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow className="rise">Questions</Eyebrow>
            <Words as="h2" className="t-h1 mt-6" text="Asked often" />
            <span id="questions" className="sr-only">Questions</span>
          </div>
          <div className="faq rise lg:col-span-7 lg:col-start-6">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<span className="pm" aria-hidden="true" /></summary>
                <p className="soft pb-8 measure">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-tracing)" }}>
        <div className="wrap grid justify-items-center text-center">
          <Swash className="w-[min(320px,76vw)] text-ochre" />
          <Words as="h2" className="t-display mt-10" accent="conversation." text="Begin with a conversation." />
          <a className="btn btn-primary rise mt-12" href={waLink(messages.begin)} target="_blank" rel="noopener"><WhatsAppIcon size={17} />Begin your piece</a>
        </div>
      </section>
    </>
  );
}
