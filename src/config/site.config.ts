export const siteConfig = {
  name: "Arena Jewels",
  tagline: "Bespoke fine jewellery, made only for you",
  siteUrl: "https://arena-jewels-v2-six.vercel.app",

  whatsapp: {
    business: { e164: "918866998108", display: "+91 88669 98108" },
    // Q4: no team test number yet. Links only prefill a message; nothing is sent
    // unless someone presses send. Swap to a test number before QA.
    test: null as null | { e164: string; display: string },
  },

  address: {
    lines: ["Arena Jewels", "The Jewels Building", "Next to Roxy Theatre", "Charni Road, Mumbai"],
    short: "The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai",
    mapsQuery: "Arena Jewels, The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai",
  },

  // Q1: unknown until the client confirms. null hides the hours row.
  hours: null as null | { days: string; time: string }[],

  instagram: "https://www.instagram.com/arenajewels_",
  credit: { label: "Crafted by OnShore Labs", url: "https://onshorelabs.co.in" }, // Q5: confirm URL
} as const;

export function whatsappNumber() {
  return siteConfig.whatsapp.test ?? siteConfig.whatsapp.business;
}
