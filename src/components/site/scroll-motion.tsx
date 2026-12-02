"use client";
// Scroll-linked text that inks in as you read. Static with reduced motion.
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

/** Paragraph whose words go from faint to full ink as it scrolls through the screen. */
export function ScrollText({ text, className, as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(" ");
  const MTag = Tag === "h2" ? motion.h2 : motion.p;
  return (
    <MTag ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} from={i / words.length} to={(i + 1) / words.length} still={!!reduced}>
          {w}
        </Word>
      ))}
    </MTag>
  );
}

function Word({ children, p, from, to, still }: { children: string; p: MotionValue<number>; from: number; to: number; still: boolean }) {
  const opacity = useTransform(p, [from, to], [0.14, 1]);
  return (
    <>
      <motion.span style={still ? undefined : { opacity }}>{children}</motion.span>{" "}
    </>
  );
}
