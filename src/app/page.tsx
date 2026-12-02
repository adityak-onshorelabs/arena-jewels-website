import Image from "next/image";
import Link from "next/link";
import { ButterPaperReveal } from "@/components/site/ButterPaperReveal";
import { CatalogueReel } from "@/components/site/CatalogueReel";
import { Marquee, Parallax } from "@/components/site/motion-bits";
import { Words } from "@/components/site/Words";
import { Intro, RisingHeadline } from "@/components/site/Intro";
import { JourneyLine } from "@/components/site/JourneyLine";
import { Arrow, CentreLines, MarginNote, SheetLabel, WhatsAppIcon } from "@/components/site/marks";
import { journey } from "@/content/copy";
import { siteConfig } from "@/config/site.config";
import { getFeatured, getSketchPieces, getWebsitePieces } from "@/lib/pieces";
import { messages, waLink } from "@/lib/whatsapp";

export default function Home() {
  const featured = getFeatured();
  const sketches = getSketchPieces();
  const names = getWebsitePieces().map((p) => p.name);

  return (
    <>
      <Intro />
      {/* H1 · Hero: a velvet plate. Placeholder for the hero film (real craft footage, N3). */}
      <section className="on-velvet in relative isolate overflow-hidden" style={{ minHeight: "100svh" }} aria-label="Introduction">
        <div className="hero-film hero-mask absolute inset-x-0 top-0 h-[58svh] md:inset-y-0 md:left-[38%] md:h-auto">
          <Image src="/media/catalogue/catalogue-08.jpg" alt="" fill priority sizes="(min-width: 768px) 62vw, 100vw"
            style={{ objectFit: "cover", objectPosition: "50% 62%" }} />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[58svh] md:hidden" style={{ background: "linear-gradient(to top, var(--color-velvet) 0%, transparent 30%)" }} />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[140px]" style={{ background: "linear-gradient(to bottom, oklch(16% 0.012 300 / 0.55), transparent)" }} />
        <span aria-hidden="true" className="cl cl-v" style={{ left: "69%", top: 0, bottom: 0, zIndex: 0, opacity: 0.7, background: "color-mix(in oklch, var(--color-paper-on-velvet) 18%, transparent)" }} />
        <div className="wrap relative z-10 flex flex-col justify-end md:justify-center" style={{ minHeight: "100svh", paddingTop: 120, paddingBottom: 56 }}>
          <div className="max-w-[34rem] lg:max-w-[46rem]">
            <p className="t-label hero-in d1" style={{ color: "var(--color-ochre-light)" }}>Sheet 00 · Charni Road, Mumbai</p>
            <RisingHeadline className="t-display mt-5" lines={["Imagined by you.", "Crafted by hand."]} />
            <p className="t-lead soft hero-in d2 mt-6">{siteConfig.tagline}</p>
            <div className="hero-in d3 mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a className="btn btn-primary" href={waLink(messages.begin)} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Begin your piece</a>
              <Link className="link" href="/collections">Explore the collection <Arrow /></Link>
            </div>
          </div>
          <p className="t-label soft absolute right-[var(--gutter)] bottom-6 hidden md:block">Dawn Torque · AJ-NK-0008</p>
        </div>
      </section>

      {/* H2 · Brand statement */}
      <section className="sheet">
        <CentreLines x="86%" />
        <div className="wrap">
          <SheetLabel n="01" title="The house" />
          <Words as="p" className="t-statement" accent="you" text="Every Arena piece begins with a person and a drawing on paper. We make it only once, and only for you." />
        </div>
      </section>

      <Marquee items={names} />

      {/* H3 · Sketch to heirloom: the signature */}
      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="s2h">
        <CentreLines x="77%" />
        <div className="wrap">
          <SheetLabel n="02" title="Sketch to heirloom" />
          <span id="s2h" className="sr-only">Sketch to heirloom</span>
          <div className="mb-12 grid gap-4 lg:grid-cols-12">
            <Words as="h2" className="t-h2 lg:col-span-6" text="From pencil to precious metal" />
            <p className="soft rise lg:col-span-5 lg:col-start-1 measure">Every Arena piece begins as a drawing on paper. Lift the butter paper to see a drawing become the piece it was made for.</p>
          </div>
          <ButterPaperReveal items={sketches} />
        </div>
      </section>

      {/* H4 · The collection: pinned horizontal reel */}
      <CatalogueReel
        pieces={featured}
        header={
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-label text-ochre-light">Sheet 03 · The collection</p>
              <h2 className="t-h2 mt-3">Pieces we have made</h2>
            </div>
            <Link className="link" href="/collections">All {names.length} pieces <Arrow /></Link>
          </div>
        }
        endCard={
          <Link href="/collections" className="group grid justify-items-center gap-4 text-center no-underline">
            <span className="t-h1 text-paper-on-velvet transition-colors group-hover:text-ochre-light">See all {names.length}</span>
            <span className="link">Explore the collection <Arrow /></span>
          </Link>
        }
      />

      {/* H5 · Bespoke journey teaser */}
      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="journey">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SheetLabel n="04" title="The bespoke journey" />
            <Words as="h2" className="t-h2" text="Five steps from your idea to your heirloom" />
            <span id="journey" className="sr-only">The bespoke journey</span>
            <Link className="link rise mt-6" href="/bespoke">How a piece is made <Arrow /></Link>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 lg:pt-16">
            <JourneyLine steps={journey} />
          </div>
        </div>
      </section>

      {/* H6 · Video break: placeholder still until craft footage arrives (N3) */}
      <section className="on-velvet relative isolate overflow-hidden" style={{ minHeight: "min(88svh, 820px)" }} aria-label="Craft">
        <Parallax amount={110} className="absolute inset-0">
          <Image src="/media/catalogue/catalogue-16.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to top, oklch(16% 0.012 300 / 0.72) 0%, oklch(16% 0.012 300 / 0.3) 45%, transparent 62%)" }} />
        <div className="sheet wrap relative flex items-end" style={{ minHeight: "min(88svh, 820px)", paddingBottom: 56, paddingTop: 0 }}>
          <Words as="p" className="t-h1 max-w-[12em]" text="Shaped and set by hand, one stone at a time." />
        </div>
      </section>

      {/* H7 · Natural and lab-grown: one sentence, two margin notes */}
      <section className="sheet" aria-labelledby="diamonds">
        <CentreLines x="66%" />
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SheetLabel n="05" title="Natural or lab-grown" />
            <Words as="h2" className="t-h2" accent="certified" text="Both are real diamonds, and both come certified. We help you choose what feels right for your piece." />
            <span id="diamonds" className="sr-only">Natural or lab-grown</span>
          </div>
          <ul className="grid content-end gap-4 lg:col-span-4 lg:col-start-9">
            <li className="rise"><MarginNote text="natural, certified" tone="aqua" /></li>
            <li className="rise"><MarginNote text="lab-grown, certified" tone="aqua" /></li>
          </ul>
        </div>
      </section>

      {/* H8 · Closing call */}
      <section className="sheet" style={{ background: "var(--color-tracing)" }} aria-labelledby="close">
        <CentreLines x={null} y="calc(var(--sheet-pad) * 0.5)" />
        <div className="wrap grid justify-items-center text-center">
          <Words as="h2" className="t-h1 max-w-[12em]" accent="draw" text="Have a piece in mind? Let us draw it for you." />
          <span id="close" className="sr-only">Begin</span>
          <a className="btn btn-primary rise mt-10" href={waLink(messages.closing)} target="_blank" rel="noopener"><WhatsAppIcon size={18} />Enquire on WhatsApp</a>
          <p className="t-small soft rise mt-6">{siteConfig.address.short}</p>
        </div>
      </section>
    </>
  );
}
