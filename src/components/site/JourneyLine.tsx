"use client";
// One pencil line with five ticks; the active step's words slide along it.
// Mechanic adapted from Watermelon `step-indicator`. Replaces v1's five numbered tiles.
import { useState } from "react";
import { Tick } from "@/components/site/marks";

export type Step = { name: string; line: string };

export function JourneyLine({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const pos = (i: number) => (i / (steps.length - 1)) * 100;
  return (
    <div>
      <div className="relative mx-[22px]" style={{ height: 48 }}>
        <span aria-hidden="true" className="absolute top-1/2 right-0 left-0 h-px bg-rule" />
        <span aria-hidden="true" className="absolute top-1/2 left-0 h-[1.5px] bg-ochre"
          style={{ width: `${pos(active)}%`, transition: "width 0.5s var(--ease-pencil)" }} />
        <div role="tablist" aria-label="The bespoke journey" className="absolute inset-0">
          {steps.map((s, i) => (
            <button key={s.name} role="tab" aria-selected={i === active} aria-controls="journey-panel"
              onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              className="absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-paper"
              style={{ left: `${pos(i)}%` }}>
              <span className={`grid h-7 w-7 place-items-center rounded-full border ${i <= active ? "border-ochre" : "border-rule"}`}>
                {i <= active ? <Tick className="h-3.5 w-3.5" /> : <span className="t-label soft" style={{ fontSize: 13 }}>{i + 1}</span>}
              </span>
              <span className="sr-only">{`Step ${i + 1}: ${s.name}`}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-1 max-md:hidden">
        {steps.map((s, i) => (
          <span key={s.name} className={`t-label text-center ${i === active ? "text-ochre" : "soft"}`}>{s.name}</span>
        ))}
      </div>
      <div id="journey-panel" role="tabpanel" aria-live="polite" className="mt-8 grid gap-1 md:mt-10">
        <span className="t-label soft">Step {active + 1} of {steps.length}</span>
        <p className="t-h3">{steps[active].name}</p>
        <p className="measure">{steps[active].line}</p>
      </div>
    </div>
  );
}
