import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Words } from "@/components/site/Words";
import { Frame } from "@/components/site/Plate";
import { Arrow, Eyebrow, MarginNote, Sparkle, WhatsAppIcon } from "@/components/site/marks";
import { DiamondTop, StepIcon, Swash } from "@/components/site/illustrations";
import { ScrollText } from "@/components/site/scroll-motion";
import { messages, waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About",
  description: "Arena Jewels is a house built on drawings. Every piece begins with a person and a drawing, and is made once.",
};

const pillars = [
  { icon: "Sketch", title: "Drawn by hand", line: "Every piece is sketched in pencil and colour before anything else happens." },
  { icon: "Craft", title: "Made by karigars", line: "Our in-house karigars shape the metal and set every stone by hand." },
  { icon: "Approval", title: "Certified", line: "Every diamond, natural or lab-grown, comes with its certificate." },
];

export default function AboutPage() {
  return (
    <>
      <section className="sheet in relative overflow-hidden" style={{ paddingTop: "calc(var(--header-h) + clamp(56px, 8vw, 120px))" }}>
        <div className="wrap grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="hero-in"><Eyebrow>About Arena</Eyebrow></div>
            <Words as="h1" className="t-display hero-words mt-8 max-w-[8em]" accent="drawings" text="A house built on drawings" />
            <p className="t-lead soft hero-in mt-10 max-w-[30em]" style={{ "--d": "0.6s" } as CSSProperties}>
              Nothing is mass-produced and nothing is made twice. Each piece belongs to the one who imagined it.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-4 lg:col-start-9">
            <DiamondTop className="pointer-events-none absolute -top-12 -right-10 z-20 w-28 text-ochre md:w-36" delay={0.8} />
            <div className="hero-frame">
              <Frame src="/media/sketches/sketch-2.jpg" alt="The designer's coloured pencil sketch of a serpent cuff" aspect="3/4" arch sketch reveal={false} priority objectPosition="50% 42%" sizes="(min-width: 1024px) 32vw, 90vw" className="border border-rule" />
            </div>
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-label="Our way">
        <div className="wrap grid justify-items-center text-center">
          <Sparkle size={16} className="rise text-ochre" />
          <ScrollText className="t-statement mt-10 max-w-[19em]" text="Every piece at Arena Jewels begins with a person and a drawing. We listen first, then we draw, and only then do we make." />
        </div>
      </section>

      <section className="sheet" aria-labelledby="craft">
        <div className="wrap">
          <div className="mb-16 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <Eyebrow className="rise">The craft</Eyebrow>
              <Words as="h2" className="t-h1 mt-6" accent="hand" text="Made the old way, by hand" />
              <span id="craft" className="sr-only">The craft</span>
            </div>
            <p className="t-lead soft rise measure lg:col-span-5 lg:col-start-8">Our designer sketches every piece in pencil and colour, the way fine jewellery has always been drawn. Our karigars then make it in 9K, 14K or 18K gold.</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[4px] border border-rule bg-rule md:grid-cols-3">
            {pillars.map((p, i) => (
              <li key={p.title} className="rise grid content-start gap-5 bg-paper p-8 md:p-10" style={{ "--d": i * 120 } as CSSProperties}>
                <span className="grid h-14 w-14 place-items-center rounded-full border border-rule text-ochre">
                  <StepIcon name={p.icon} className="h-7 w-7" delay={0.2 + i * 0.2} />
                </span>
                <h3 className="t-h3 mt-4">{p.title}</h3>
                <p className="soft">{p.line}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-3">
            <li className="rise"><MarginNote text="drawn by hand" tone="ochre" /></li>
            <li className="rise" style={{ "--d": 100 } as CSSProperties}><MarginNote text="made by karigars" tone="rose" /></li>
            <li className="rise" style={{ "--d": 200 } as CSSProperties}><MarginNote text="certified diamonds" tone="aqua" /></li>
          </ul>
        </div>
      </section>

      <section className="sheet on-velvet" aria-label="A finished piece">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none">
            <Frame src="/media/catalogue/catalogue-15.jpg" alt="Bloom Medallion necklace on a black velvet bust" aspect="1/1" sizes="(min-width: 1024px) 44vw, 92vw" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Eyebrow className="rise">Bloom Medallion · AJ-NK-0014</Eyebrow>
            <Words as="h2" className="t-h1 mt-6" accent="once," text="Made once, for one person." />
            <p className="t-lead soft rise mt-8 measure">Two rows of round stones lead to a medallion shaped like a flower in full bloom. Each petal is set so the centre seems to glow from within.</p>
            <div className="rise mt-10"><Link className="link" href="/collections/bloom-medallion">View the piece <Arrow /></Link></div>
          </div>
        </div>
      </section>

      <section className="sheet" style={{ background: "var(--color-tracing)" }}>
        <div className="wrap grid justify-items-center text-center">
          <Swash className="w-[min(320px,76vw)] text-ochre" />
          <Words as="h2" className="t-h1 mt-10 max-w-[14em]" accent="message." text="Come and see us at Charni Road, or begin with a message." />
          <div className="rise mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <a className="btn btn-primary" href={waLink(messages.general)} target="_blank" rel="noopener"><WhatsAppIcon size={17} />Enquire</a>
            <Link className="link" href="/visit">Visit us <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
