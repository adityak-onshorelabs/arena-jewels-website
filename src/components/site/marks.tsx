// The designer's approval tick, pencil centre lines, and small icons.
import type { CSSProperties } from "react";

export function Tick({ on = true, className = "" }: { on?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`tick ${className}`} data-on={on} aria-hidden="true">
      <path d="M3.5 10.5 L8 15 L16.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Centre lines crossing at the sheet's focal point (x, y as CSS lengths/percentages). */
export function CentreLines({ x = "50%", y, ox = "50%", oy = "50%" }: { x?: string | null; y?: string; ox?: string; oy?: string }) {
  return (
    <>
      {x && <span aria-hidden="true" className="cl cl-v" style={{ "--x": x, "--o": oy } as CSSProperties} />}
      {y && <span aria-hidden="true" className="cl cl-h" style={{ "--y": y, "--o": ox } as CSSProperties} />}
    </>
  );
}

export function SheetLabel({ n, title }: { n: string; title: string }) {
  return (
    <p className="sheet-label t-label">
      <b>Sheet {n}</b>
      <span aria-hidden="true">·</span>
      <span>{title}</span>
    </p>
  );
}

const tones = {
  ochre: "var(--color-ochre)",
  aqua: "var(--color-aqua)",
  rose: "var(--color-rose)",
  peridot: "var(--color-peridot)",
};

export function MarginNote({ text, tone = "ochre" }: { text: string; tone?: keyof typeof tones }) {
  return (
    <span className="t-note inline-flex items-center gap-3">
      <span aria-hidden="true" className="inline-flex items-center">
        <span style={{ width: 9, height: 9, borderRadius: 9, background: tones[tone], display: "inline-block" }} />
        <span style={{ width: 28, height: 1, background: tones[tone], display: "inline-block" }} />
      </span>
      {text}
    </span>
  );
}

export function Arrow() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M1 6h15M11 1l5 5-5 5" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.15-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.06.89.9-2.98-.2-.31a8.2 8.2 0 1 1 6.86 3.73Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.77.96-.14.17-.28.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.24-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.13.17 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.6.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
