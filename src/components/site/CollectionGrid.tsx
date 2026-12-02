"use client";
// Collections: filter chips (adapted from Watermelon `filter-disclosure`; the tick marks the
// selected one) drive the catalogue reel and the index grid below it. The filter lives in
// the URL (?filter=sets) so Back from a piece returns to it.
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { CSSProperties } from "react";
import type { Piece } from "@/content/pieces";
import { filters, matchesFilter, type Filter } from "@/lib/pieces";
import { CatalogueReel } from "@/components/site/CatalogueReel";
import { PiecePlate } from "@/components/site/Plate";
import { Arrow, Tick } from "@/components/site/marks";

export function CollectionGrid({ pieces }: { pieces: Piece[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const raw = params.get("filter") as Filter | null;
  const active: Filter = filters.some((f) => f.id === raw) ? (raw as Filter) : "all";
  const visibleFilters = filters.filter((f) => pieces.some((p) => matchesFilter(p, f.id)));
  const shown = pieces.filter((p) => matchesFilter(p, active));

  const pick = (f: Filter) => {
    router.replace(f === "all" ? "/collections" : `/collections?filter=${f}`, { scroll: false });
  };

  const chips = (
    <div className="relative -mx-[var(--gutter)]">
      <div className="track px-[var(--gutter)]" role="group" aria-label="Filter pieces">
        {visibleFilters.map((f) => (
          <button key={f.id} onClick={() => pick(f.id)} aria-pressed={f.id === active}
            className={`t-label inline-flex h-11 cursor-pointer items-center gap-1.5 bg-transparent px-2 transition-colors ${f.id === active ? "text-ochre-light" : "soft hover:text-paper-on-velvet"}`}>
            <Tick on={f.id === active} />
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <CatalogueReel
        key={active}
        pieces={shown}
        header={
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h1 className="t-h1">The collection</h1>
              <p className="soft max-w-[24em] t-small">Every piece is made to order, and every piece can be changed to suit you. Move through it piece by piece.</p>
            </div>
            {chips}
          </div>
        }
        endCard={
          <a href="#index" className="group grid justify-items-center gap-4 text-center no-underline">
            <span className="t-h2 text-paper-on-velvet transition-colors group-hover:text-ochre-light">See them side by side</span>
            <span className="link">Jump to the index <Arrow /></span>
          </a>
        }
      />
      <p className="sr-only" aria-live="polite">{shown.length} pieces shown</p>

      <section id="index" className="sheet" aria-label="Index of pieces">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-h2">Index</h2>
            <Link href="/visit" className="link">Have something else in mind? <Arrow /></Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4 xl:gap-x-8">
            {shown.map((p, i) => (
              <li key={p.slug} className={i % 4 === 1 ? "md:translate-y-10" : ""} style={{ "--i": i % 4 } as CSSProperties}>
                <PiecePlate piece={p} aspect={p.tile === "tall" ? "4/5" : "1/1"} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
