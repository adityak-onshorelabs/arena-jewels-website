"use client";
// Collections: a sticky row of filter chips over a calm gallery wall. The filter lives
// in the URL (?filter=sets) so Back from a piece returns to it. Switching filters
// cross-fades the wall; the selected chip's dark pill glides to its new place.
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { Piece } from "@/content/pieces";
import { filters, matchesFilter, type Filter } from "@/lib/pieces";
import { Gallery } from "@/components/site/Gallery";
import { Arrow } from "@/components/site/marks";

const ease = [0.16, 1, 0.3, 1] as const;

export function Collection({ pieces }: { pieces: Piece[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const raw = params.get("filter") as Filter | null;
  const active: Filter = filters.some((f) => f.id === raw) ? (raw as Filter) : "all";
  const visibleFilters = filters.filter((f) => pieces.some((p) => matchesFilter(p, f.id)));
  const shown = pieces.filter((p) => matchesFilter(p, active));

  const pick = (f: Filter) => {
    router.replace(f === "all" ? "/collections" : `/collections?filter=${f}`, { scroll: false });
  };

  return (
    <section className="sheet" style={{ paddingTop: 0 }} aria-label="All pieces">
      <div className="stick-under-header sticky z-20 border-y border-rule bg-[color-mix(in_oklch,var(--color-paper)_90%,transparent)] backdrop-blur-md">
        <div className="wrap flex items-center justify-between gap-6 py-3">
          <div className="chips -mx-1 px-1" role="group" aria-label="Filter pieces">
            {visibleFilters.map((f) => (
              <button key={f.id} onClick={() => pick(f.id)} aria-pressed={f.id === active} className="chip">
                {f.id === active && <motion.span layoutId="filter-pill" className="chip-bg" transition={{ duration: 0.55, ease }} />}
                {f.label}
              </button>
            ))}
          </div>
          <p className="t-label soft hidden shrink-0 md:block" aria-live="polite">{shown.length} {shown.length === 1 ? "piece" : "pieces"}</p>
        </div>
      </div>

      <div className="wrap pt-14 md:pt-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6, ease }}>
            <Gallery pieces={shown} parallax={shown.length > 5} />
          </motion.div>
        </AnimatePresence>

        <div className="mt-24 grid justify-items-center gap-4 border-t border-rule pt-16 text-center">
          <p className="t-h2 max-w-[16em]">Have something else <em>in mind?</em></p>
          <Link href="/visit" className="link">Tell us about it <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
