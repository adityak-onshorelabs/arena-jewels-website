// Splits text into words that rise from behind their baseline when the sheet enters view
// (`.in` is added by SheetObserver). Server component; content is in the HTML.
import type { CSSProperties, ElementType } from "react";

export function Words({ text, as: Tag = "span", className, accent }: { text: string; as?: ElementType; className?: string; accent?: string }) {
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="wr"><span style={{ "--i": i } as CSSProperties} className={accent && w.replace(/[.,?]/g, "") === accent ? "text-ochre" : undefined}>{w}</span></span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
