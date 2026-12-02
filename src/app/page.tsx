import Link from "next/link";
import type { CSSProperties } from "react";
import { ButterPaperReveal } from "@/components/site/ButterPaperReveal";
import { Gallery } from "@/components/site/Gallery";
import { Intro } from "@/components/site/Intro";
import { StepsShowcase } from "@/components/site/StepsShowcase";
import { Frame } from "@/components/site/Plate";
import { Words } from "@/components/site/Words";
import { Marquee } from "@/components/site/motion-bits";
import { ScrollText } from "@/components/site/scroll-motion";
import { DiamondProfile, DiamondTop, NecklaceDrawing, Swash } from "@/components/site/illustrations";
import { Arrow, Eyebrow, Sparkle, WhatsAppIcon } from "@/components/site/marks";
import { journey } from "@/content/copy";
import { siteConfig } from "@/config/site.config";
import { getFeatured, getSketchPieces, getWebsitePieces } from "@/lib/pieces";
import { messages, waLink } from "@/lib/whatsapp";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Home() {
  const featured = getFeatured();
  const sketches = getSketchPieces();
  const all = getWebsitePieces();

  return (
    <>
      <Intro />

      {/* 1 · Hero: light paper, thin type, one arch-framed piece */}
      <section className="sheet in relative overflow-hidden" aria-label="Introduction"
        style={{ paddingTop: "calc(var(--header-h) + clamp(32px, 6vw, 72px))", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
        <div className="wrap grid items-center gap-16 lg:grid-cols-12 lg:gap-8" style={{ minHeight: "min(calc(100svh - var(--header-h) - 160px), 760px)" }}>
          <div className="relative z-10 lg:col-span-7">
            <div className="hero-in" style={d(0.05)}><Eyebrow>Bespoke fine jewellery · Mumbai</Eyebrow></div>
            <Words as="h1" className="t-display hero-words mt-8 max-w-[9.5em]" accent="crafted" text="Imagined by you, crafted by hand." />
            <p className="t-lead soft hero-in mt-8 max-w-[28em]" style={d(0.7)}>
              Every Arena piece begins as a drawing on paper. We draw your idea, show you the finished piece, and only then do our karigars make it.
            </p>
            <div className="hero-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={d(0.85)}>
              <a className="btn btn-primary" href={waLink(messages.begin)} target="_blank" rel="noopener"><WhatsAppIcon size={17} />Begin your piece</a>
              <Link className="link" href="/collections">Explore the collection <Arrow /></Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[min(440px,calc((100svh-var(--header-h)-120px)*0.75))] lg:col-span-5 lg:col-start-8 lg:max-w-[min(100%,calc((100svh-var(--header-h)-110px)*0.75))]">
            <DiamondTop className="pointer-events-none absolute -bottom-10 -left-14 z-0 w-36 text-ochre opacity-70 md:-left-24 md:w-48" delay={0.6} />
            <Sparkle size={18} twinkle className="absolute -top-2 right-6 text-ochre" />
            <Sparkle size={10} twinkle delay={1.2} className="absolute top-16 -right-3 text-ochre-light" />
            <div className="hero-frame relative z-10">
              <Frame src="/media/catalogue/catalogue-16.jpg" alt="Monsoon Line, a long diamond lariat necklace on a black velvet bust" aspect="3/4" arch reveal={false} priority sizes="(min-width: 1024px) 38vw, 90vw" />
            </div>
            <Link href="/collections/monsoon-line" className="hero-in group absolute -bottom-6 right-4 z-20 grid gap-0.5 rounded-sm bg-paper px-5 py-3.5 no-underline shadow-[0_20px_40px_-20px_oklch(15.5%_0.012_300/0.35)] md:-right-6" style={d(1.1)}>
              <span className="t-serif text-graphite transition-colors group-hover:text-ochre" style={{ fontSize: 22, lineHeight: 1.1 }}>Monsoon Line</span>
              <span className="t-label soft">AJ-NK-0015</span>
            </Link>
          </div>
        </div>

        <div className="wrap hero-in mt-20 lg:mt-24" style={d(1.2)}>
          <hr className="hair" />
          <ul className="t-label soft flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-6">
            {["Drawn by hand", "9K · 14K · 18K gold", "Natural or lab-grown diamonds", "Made once, for you"].map((t) => (
              <li key={t} className="flex items-center gap-3"><Sparkle size={8} className="text-ochre" />{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 · Statement */}
      <section className="sheet" aria-label="The house">
        <div className="wrap grid justify-items-center text-center">
          <DiamondProfile className="w-28 text-ochre md:w-36" />
          <ScrollText className="t-statement mt-12 max-w-[20em]" text="Every Arena piece begins with a person and a drawing on paper. We make it only once, and only for you." />
          <p className="t-label soft rise mt-10">The Jewels Building · Charni Road</p>
        </div>
      </section>

      <Marquee items={all.map((p) => p.name)} />

      {/* 3 · Sketch to heirloom: the signature */}
      <section className="sheet" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="s2h">
        <div className="wrap">
          <div className="mb-16 grid gap-6 lg:mb-24 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow className="rise">Sketch to heirloom</Eyebrow>
              <Words as="h2" className="t-h1 mt-6" accent="precious" text="From pencil to precious metal" />
              <span id="s2h" className="sr-only">Sketch to heirloom</span>
            </div>
            <p className="t-lead soft rise measure lg:col-span-4 lg:col-start-9">Every design is drawn by hand first. Lift the butter paper to see what happens after the drawing.</p>
          </div>
          <ButterPaperReveal items={sketches} />
        </div>
      </section>

      {/* 4 · The collection: a gallery wall with slow parallax columns */}
      <section className="sheet" aria-labelledby="col">
        <div className="wrap">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-8 lg:mb-20">
            <div>
              <Eyebrow className="rise">The collection</Eyebrow>
              <Words as="h2" className="t-h1 mt-6" accent="made" text="Pieces we have made" />
              <span id="col" className="sr-only">The collection</span>
            </div>
            <p className="t-lead soft rise max-w-[22em]">Each one made to order. Each one can be changed to suit you.</p>
          </div>
          <Gallery pieces={featured} arch />
          <div className="rise mt-20 flex justify-center lg:mt-28">
            <Link className="btn btn-ghost" href="/collections">See all {all.length} pieces <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 5 · The bespoke journey: the five steps as the centrepiece of a velvet sheet */}
      <section className="sheet on-velvet relative overflow-hidden" aria-labelledby="journey">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 40% at 50% 0%, oklch(80% 0.09 82 / 0.08), transparent 70%)" }} />
        <div className="wrap relative">
          <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow className="rise">The bespoke journey</Eyebrow>
              <Words as="h2" className="t-h1 mt-6" accent="heirloom" text="Five steps from your idea to your heirloom" />
              <span id="journey" className="sr-only">The bespoke journey</span>
            </div>
            <div className="rise grid gap-6 lg:col-span-4 lg:col-start-9">
              <p className="t-lead soft">Nothing is made until you have seen it. Every piece moves through the same five unhurried steps.</p>
              <Link className="link w-fit" href="/bespoke">How a piece is made <Arrow /></Link>
            </div>
          </div>
          <div className="rise">
            <StepsShowcase steps={journey} />
          </div>
        </div>
      </section>

      {/* 6 · The craft: velvet, one piece shown whole */}
      <section className="sheet overflow-hidden" style={{ background: "var(--color-sheet-tint)" }} aria-labelledby="craft">
        <div className="wrap grid items-center gap-16 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
            <Frame src="/media/catalogue/catalogue-17.jpg" alt="Woven Gold, a woven gold and diamond necklace with matching earrings, on a black velvet bust" aspect="3/4" arch sizes="(min-width: 1024px) 36vw, 90vw" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <NecklaceDrawing className="w-48 text-ochre md:w-60" />
            <Words as="h2" className="t-h1 mt-10" accent={["by", "hand,"]} text="Shaped and set by hand, one stone at a time." />
            <span id="craft" className="sr-only">The craft</span>
            <p className="t-lead soft rise mt-8 measure">Our in-house karigars shape the metal and set every stone by hand, in 9K, 14K or 18K gold. It takes patience, and every piece is given the time it needs.</p>
            <div className="rise mt-10"><Link className="link" href="/about">About the house <Arrow /></Link></div>
          </div>
        </div>
      </section>

      {/* 7 · Natural and lab-grown */}
      <section className="sheet" aria-labelledby="diamonds">
        <div className="wrap">
          <div className="mx-auto mb-16 max-w-[40rem] text-center">
            <Eyebrow className="rise justify-center">Natural or lab-grown</Eyebrow>
            <Words as="h2" className="t-h1 mt-6" accent="certified." text="Both are real diamonds. Both come certified." />
            <span id="diamonds" className="sr-only">Natural or lab-grown</span>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[4px] border border-rule bg-rule md:grid-cols-2">
            {[
              { k: "Natural", t: "Formed deep in the earth over a very long time, each with its own certificate.", Ill: DiamondProfile },
              { k: "Lab-grown", t: "Grown above ground with the same crystal as a natural diamond, and certified the same way.", Ill: DiamondTop },
            ].map(({ k, t, Ill }, i) => (
              <div key={k} className="rise grid justify-items-center gap-6 bg-paper px-8 py-14 text-center md:py-20" style={{ "--d": i * 140 } as CSSProperties}>
                <Ill className="h-28 w-auto text-ochre" delay={i * 0.2} />
                <h3 className="t-h2">{k}</h3>
                <p className="soft max-w-[22em]">{t}</p>
              </div>
            ))}
          </div>
          <p className="t-small soft rise mt-8 text-center">We help you choose what feels right for your piece.</p>
        </div>
      </section>

      {/* 8 · Closing call */}
      <section className="sheet" style={{ background: "var(--color-tracing)" }} aria-labelledby="close">
        <div className="wrap grid justify-items-center text-center">
          <Swash className="w-[min(440px,84vw)] text-ochre" />
          <Words as="h2" className="t-display mt-10 max-w-[10em]" accent="draw" text="Have a piece in mind? Let us draw it." />
          <span id="close" className="sr-only">Begin</span>
          <a className="btn btn-primary rise mt-12" href={waLink(messages.closing)} target="_blank" rel="noopener"><WhatsAppIcon size={17} />Enquire on WhatsApp</a>
          <p className="t-small soft rise mt-8">{siteConfig.address.short}</p>
        </div>
      </section>
    </>
  );
}
