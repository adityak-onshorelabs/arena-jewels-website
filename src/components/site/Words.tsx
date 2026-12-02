// Splits text into words that fade, lift and un-blur when their sheet enters view
// (`.in` is added by SheetObserver). Words in `accent` are set in gold italic.
// No overflow clipping, so italics and descenders are never cut. Server component.
import type { CSSProperties, ElementType } from "react";

export function Words({ text, as: Tag = "span", className, accent, delay = 0 }: {
  text: string; as?: ElementType; className?: string; accent?: string | string[]; delay?: number;
}) {
  const words = text.split(" ");
  const marks = new Set((Array.isArray(accent) ? accent : accent ? [accent] : []).map((a) => a.replace(/[.,?!:;]/g, "").toLowerCase()));
  return (
    <Tag className={className}>
      {words.map((w, i) => {
        const bare = w.replace(/[.,?!:;]/g, "").toLowerCase();
        const style = { "--i": i, "--d": delay } as CSSProperties;
        return (
          <span key={i}>
            <span className="wr" style={style}>{marks.has(bare) ? <em>{w}</em> : w}</span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </Tag>
  );
}
