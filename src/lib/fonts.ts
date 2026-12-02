import { Instrument_Serif, Jost, Bodoni_Moda } from "next/font/google";

// Display: Instrument Serif. A light, high-contrast contemporary serif with hairline
// strokes and a beautiful italic; it sits next to the logo's hairline Didone without
// imitating it. Single weight (400) plus italic. Redesign, 2 Dec 2026.
export const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Text and interface: Jost, a geometric sans in the Futura tradition. Fine, round and
// architectural; the classic companion to a fashion serif, and crisp in tracked capitals.
export const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-text",
  display: "swap",
});

// Logo only: a tracing aid for the rebuilt wordmark until the original file arrives (Q2).
export const logoFace = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-logo",
  display: "swap",
});
