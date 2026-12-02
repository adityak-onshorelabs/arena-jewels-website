import type { Metadata } from "next";
import { Words } from "@/components/site/Words";
import { CentreLines, MarginNote, SheetLabel, WhatsAppIcon } from "@/components/site/marks";
import { Marquee } from "@/components/site/motion-bits";
import { ScrollText, StepSequence } from "@/components/site/scroll-motion";
import { faq, journey, purity } from "@/content/copy";
import { messages, waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "The bespoke journey",
  description: "How an Arena piece is made: conversation, sketch, approval, craft and delivery. Natural or lab-grown diamonds, 9K to 18K gold, and old gold exchange.",
};

// Step images only where real material exists; others stay type-only rather than stock.
const stepImages = {
  1: { src: "/media/sketches/sketch-1.jpg", alt: "The designer's coloured pencil sketch of a triangle necklace", pos: "50% 58%", sketch: true },
  2: { src: "/media/sketches/sketch-2.jpg", alt: "Coloured pencil sketch of a serpent cuff, refined before approval", pos: "50% 45%", sketch: true },
  4: { src: "/media/catalogue/catalogue-05.jpg", alt: "Finished cushion-cut diamond necklace on a black velvet bust" },
};

export default function BespokePage() {
  return (
    <>
      <section className="sheet" style={{ paddingTop: "calc(var(--header-h) + 56px)" }}>
        <CentreLines x="calc(var(--gutter) - 20px)" />
        <div className="wrap max-w-[1440px]">
          <SheetLabel n="B" title="The bespoke journey" />
          <Words as="h1" className="t-display max-w-[10em]" accent="made" text="How your piece is made" />
          <ScrollText className="t-statement mt-10 max-w-[18em] text-graphite" text="Every Arena piece is made once, for one person. This is how an idea becomes an heirloom, in five unhurried steps." />
        </div>
      </section>

      <StepSequence steps={journey} images={stepImages} />

      <Marquee items={journey.map((s) => s.name)} baseSpeed={55} />

      <section className="sheet" aria-labelledby="diamonds">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Words as="h2" className="t-h2" text="Natural or lab-grown diamonds" />
            <span id="diamonds" className="sr-only">Natural or lab-grown diamonds</span>
            <p className="rise mt-5 measure">Both are real diamonds and both come certified. We help you choose what feels right for your piece.</p>
            <ul className="stagger mt-6 grid gap-3">
              <li><MarginNote text="natural, certified" tone="aqua" /></li>
              <li><MarginNote text="lab-grown, certified" tone="aqua" /></li>
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Words as="h2" className="t-h2" text="Gold purity" />
            <dl className="stagger mt-6">
              {purity.map((g) => (
                <div key={g.k} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-t border-rule py-5 last:border-b">
                  <dt className="t-h1 text-ochre" style={{ fontVariantNumeric: "lining-nums" }}>{g.k}</dt>
                  <dd>{g.line}</dd>
                </div>
              ))}
            </dl>
            <h2 className="t-h3 mt-12">Your old gold</h2>
            <p className="mt-3 measure">Old gold can be exchanged towards a new piece, valued at the day’s gold rate.</p>
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="questions">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Words as="h2" className="t-h2" text="Questions" />
            <span id="questions" className="sr-only">Questions</span>
          </div>
          <div className="faq stagger lg:col-span-7 lg:col-start-6">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<span className="pm" aria-hidden="true" /></summary>
                <p className="pb-6 measure">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-tracing)" }}>
        <CentreLines x={null} y="calc(var(--sheet-pad) * 0.5)" />
        <div className="wrap grid justify-items-center text-center">
          <Words as="h2" className="t-h1" accent="conversation." text="Begin with a conversation." />
          <a className="btn btn-primary rise mt-10" href={waLink(messages.begin)} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Begin your piece</a>
        </div>
      </section>
    </>
  );
}
