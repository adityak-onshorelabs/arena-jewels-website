import type { Metadata } from "next";
import { Words } from "@/components/site/Words";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CentreLines, MarginNote, SheetLabel, WhatsAppIcon } from "@/components/site/marks";
import { messages, waLink } from "@/lib/whatsapp";
import { Parallax } from "@/components/site/motion-bits";
import { ScaleIn, ScrollText } from "@/components/site/scroll-motion";

export const metadata: Metadata = {
  title: "About",
  description: "Arena Jewels is a house built on drawings. Every piece begins with a person and a drawing, and is made once.",
};

export default function AboutPage() {
  return (
    <>
      <section className="sheet" style={{ paddingTop: "calc(var(--header-h) + 56px)" }}>
        <CentreLines x="80%" />
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SheetLabel n="A" title="About" />
            <Words as="h1" className="t-display" accent="drawings" text="A house built on drawings" />
            <ScrollText className="t-statement mt-10 max-w-[17em]" text="Every piece at Arena Jewels begins with a person and a drawing. We listen first, then we draw, and only then do we make." />
            <p className="rise mt-8 measure soft">Nothing is mass-produced and nothing is made twice. Each piece belongs to the one who imagined it.</p>
          </div>
        </div>
      </section>

      {/* The craft: one sheet with notes in the margin, not three identical columns */}
      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="craft">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="plate reveal sketch-plate relative" style={{ aspectRatio: "4/5" }}>
              <Parallax amount={40} className="absolute inset-0">
                <Image src="/media/sketches/sketch-2.jpg" alt="The designer's coloured pencil sketch of a serpent cuff" fill sizes="(min-width: 1024px) 40vw, 92vw" style={{ objectFit: "cover", objectPosition: "50% 42%" }} />
              </Parallax>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Words as="h2" className="t-h2" text="The craft" />
            <span id="craft" className="sr-only">The craft</span>
            <p className="rise mt-6 measure">Our designer sketches every piece in pencil and colour, the way fine jewellery has always been drawn. Our in-house karigars then shape the metal and set each stone by hand. Every diamond, natural or lab-grown, comes with its certificate.</p>
            <ul className="stagger mt-8 grid gap-3">
              <li><MarginNote text="drawn by hand" tone="ochre" /></li>
              <li><MarginNote text="made by karigars" tone="rose" /></li>
              <li><MarginNote text="certified diamonds" tone="aqua" /></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="on-velvet relative" aria-label="A finished piece">
        <ScaleIn className="mx-auto" style={{ maxWidth: 1440, aspectRatio: "16/9", maxHeight: "86svh" }}>
          <Image src="/media/catalogue/catalogue-15.jpg" alt="Bloom Medallion necklace on a black velvet bust" fill sizes="100vw" style={{ objectFit: "contain" }} />
        </ScaleIn>
      </section>

      <section className="sheet" style={{ background: "var(--color-tracing)" }}>
        <CentreLines x={null} y="calc(var(--sheet-pad) * 0.5)" />
        <div className="wrap grid justify-items-center text-center">
          <Words as="h2" className="t-h2 max-w-[16em]" accent="message." text="Come and see us at Charni Road, or begin with a message." />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a className="btn btn-primary" href={waLink(messages.general)} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Enquire</a>
            <Link className="link" href="/visit">Visit us <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
