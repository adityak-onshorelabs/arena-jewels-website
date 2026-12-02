import { Rozha_One, Manrope, Bodoni_Moda } from "next/font/google";

// Display: Rozha One, a heavy high-contrast Didone from Indian Type Foundry.
// Bold and eye-catching for the young-audience direction (DESIGN.md, 2 Dec 2026),
// and a fat-face cousin of the logo's hairline Didone. Single weight (400 = heavy).
export const serif = Rozha_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

// Text and interface: Manrope, a clean geometric sans with a variable weight axis.
export const sans = Manrope({
  subsets: ["latin"],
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
