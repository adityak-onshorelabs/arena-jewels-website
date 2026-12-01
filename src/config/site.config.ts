/** The one place for business details. See docs/04-database.md#siteconfigts. */
export const siteConfig = {
  name: 'Arena Jewels',
  tagline: 'Bespoke fine jewellery, made only for you',
  siteUrl: 'https://arena-jewels-website.vercel.app', // no trailing slash; change if a custom domain is used

  whatsapp: {
    business: { e164: '918866998108', display: '+91 88669 98108' },
    // TEST VALUE: replace with a team member's own WhatsApp number before QA,
    // so test enquiries never reach the client. Until then it points at the business number.
    test: { e164: '918866998108', display: '+91 88669 98108' }, // TEST
    useTest: true, // set to false at handover (implementation step 16)
  },

  address: {
    lines: ['Arena Jewels', 'The Jewels Building', 'Next to Roxy Theatre', 'Charni Road, Mumbai'],
    oneLine: 'The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai',
    mapsQuery: 'Arena Jewels, The Jewels Building, next to Roxy Theatre, Charni Road, Mumbai',
    // The embed centres on the landmark; check the pin on a phone before handover (docs/05-api.md §3)
    mapsEmbedQuery: 'Roxy Cinema, Charni Road, Mumbai',
  },

  // Unknown until the client confirms. null hides the hours row (docs/01-prd.md Q1).
  hours: null as null | { days: string; time: string }[],

  instagram: 'https://www.instagram.com/arenajewels_',

  // OnShore Labs website (docs/01-prd.md Q5). Confirm before QA.
  credit: { label: 'Crafted by OnShore Labs', url: 'https://onshorelabs.co.in' },

  copyright: '© 2026 Arena Jewels',
} as const;
