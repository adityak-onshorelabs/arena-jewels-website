// Names, codes, lines and stories match the v1 names register so the website and
// the system stay aligned. Catalogue pages 6, 7, 10 and 18 are listed without images
// and with websiteAllowed: false; no file from them exists in public/.

export type PieceType = "necklace" | "earrings" | "bangle" | "ring" | "set";
export type FilterCategory = "necklaces" | "sets" | "earrings" | "bangles-rings";

export interface PieceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export interface Piece {
  slug: string;
  name: string;
  code: string;
  type: PieceType;
  category: FilterCategory;
  fromSketch: boolean;
  line: string;
  story: string;
  images: PieceImage[];
  sketch?: PieceImage;
  /** Approval render made from the sketch (review fix #1). null until it exists. */
  render?: PieceImage | null;
  /** Margin notes: only what the sketch itself shows. */
  notes?: { text: string; tone: "ochre" | "aqua" | "rose" | "peridot" }[];
  tile: "tall" | "square";
  featured: boolean;
  websiteAllowed: boolean;
  order: number;
}

const cat = (n: string, alt: string, h = 1080, objectPosition?: string): PieceImage => ({
  src: `/media/catalogue/catalogue-${n}.jpg`,
  alt,
  width: n === "20" ? 1393 : 1080,
  height: n === "20" ? 1600 : h,
  objectPosition,
});

const banned = (code: string, order: number): Piece => ({
  slug: `withheld-${order}`,
  name: "Withheld",
  code,
  type: "necklace",
  category: "necklaces",
  fromSketch: false,
  line: "",
  story: "",
  images: [],
  tile: "square",
  featured: false,
  websiteAllowed: false,
  order,
});

export const pieces: Piece[] = [
  { slug: "silken-twist", name: "Silken Twist", code: "AJ-NK-0001", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Two ribbons of light, turned around each other.",
    story: "Two pavé ribbons wind around each other like silk drawn through the fingers. Worn close to the collarbone, it catches light from every angle. A piece for every day that never feels everyday.",
    images: [cat("01", "Twisted pavé diamond necklace on a black velvet bust")], tile: "square", featured: false, websiteAllowed: true, order: 1 },
  { slug: "saffron-collar", name: "Saffron Collar", code: "AJ-NK-0002", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Polished gold, set with coloured stones and diamonds.",
    story: "A smooth collar of yellow gold, with coloured stones and diamonds set flush into its surface. The polish does the talking; the stones keep time along it. Quietly regal, it sits close to the neck.",
    images: [cat("02", "Polished yellow gold collar set with coloured stones and diamonds on a black velvet bust")], tile: "square", featured: false, websiteAllowed: true, order: 2 },
  { slug: "blush-lace", name: "Blush Lace", code: "AJ-NK-0003", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Rose gold lacework with falling pear drops.",
    story: "Rose gold is worked like lace, arch upon arch, each edged in small diamonds. Pear-shaped drops fall from the lower edge and move as you do. Made for the evenings that are remembered.",
    images: [cat("03", "Rose gold lace-pattern diamond necklace with pear drops on a velvet bust")], tile: "tall", featured: true, websiteAllowed: true, order: 3 },
  { slug: "marigold", name: "Marigold", code: "AJ-NK-0004", type: "necklace", category: "necklaces", fromSketch: false,
    line: "White and yellow light, with a single golden drop.",
    story: "Rows of white and yellow stones fan out like petals around the neck. At the centre, a single golden pear drop holds the eye. Bright, generous and full of celebration.",
    images: [cat("04", "White and yellow diamond necklace with a yellow pear drop on a black velvet bust")], tile: "square", featured: true, websiteAllowed: true, order: 4 },
  { slug: "still-water", name: "Still Water", code: "AJ-NK-0005", type: "necklace", category: "necklaces", fromSketch: false,
    line: "A single line of cushion stones, graduated to the centre.",
    story: "A single line of cushion-cut stones grows gently towards the centre. Nothing interrupts it, and nothing needs to. The kind of piece that becomes part of you.",
    images: [cat("05", "Graduated cushion-cut diamond rivière necklace on a black velvet bust")], tile: "square", featured: false, websiteAllowed: true, order: 5 },
  banned("AJ-NK-0006", 6),
  banned("AJ-NK-0007", 7),
  { slug: "dawn-torque", name: "Dawn Torque", code: "AJ-NK-0008", type: "necklace", category: "necklaces", fromSketch: false,
    line: "An open circle of gold, closed by two pear diamonds.",
    story: "A clean circle of polished gold, open at the front. Two pear-shaped diamonds meet where the ends almost touch. Simple in shape and certain in feeling.",
    images: [cat("08", "Open yellow gold torque with two pear-shaped diamonds on a black velvet bust")], tile: "tall", featured: false, websiteAllowed: true, order: 8 },
  { slug: "swan-wing", name: "Swan Wing", code: "AJ-ST-0001", type: "set", category: "sets", fromSketch: false,
    line: "A sculpted collar with earrings, bangle and ring to match.",
    story: "Two polished curves rise towards each other like wings about to close. The matching earrings, bangle and ring carry the same line. A set for someone who prefers form to sparkle.",
    images: [cat("09", "Sculpted white gold collar with matching earrings, bangle and ring on black velvet", 1440, "50% 40%")], tile: "tall", featured: true, websiteAllowed: true, order: 9 },
  banned("AJ-NK-0009", 10),
  { slug: "promenade", name: "Promenade", code: "AJ-NK-0010", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Baguettes above, round stones below, joined by two bows.",
    story: "A row of baguettes sits above a row of round stones, joined at each side by a small bow. The two lines move together like a slow walk by the sea. Formal, and never stiff.",
    images: [cat("11", "Two-row diamond necklace of baguettes and round stones joined by bows, on a velvet bust")], tile: "square", featured: false, websiteAllowed: true, order: 11 },
  { slug: "sunlit-drop", name: "Sunlit Drop", code: "AJ-NK-0011", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Pear-shaped stones leading to a single golden cushion.",
    story: "A chain of pear-shaped stones narrows to a single drop. At its end, a golden cushion stone holds the light like late sun. Made to be worn with an open neckline.",
    images: [cat("12", "Pear-shaped diamond necklace ending in a yellow cushion stone on a black velvet bust")], tile: "tall", featured: false, websiteAllowed: true, order: 12 },
  { slug: "double-veil", name: "Double Veil", code: "AJ-NK-0012", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Two fine strands of baguettes, meeting at a pear.",
    story: "Two fine strands of baguettes fall one above the other, like a veil folded twice. They meet at a small pear-shaped stone at the centre. Light, layered and endlessly wearable.",
    images: [cat("13", "Double-strand baguette diamond necklace on a black velvet bust")], tile: "square", featured: false, websiteAllowed: true, order: 13 },
  { slug: "golden-hour", name: "Golden Hour", code: "AJ-NK-0013", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Marquise stones and a golden centre stone.",
    story: "Marquise stones are set end to end, like light between leaves. A golden centre stone, framed in white, hangs at the heart. Warm and bright at once.",
    images: [cat("14", "Marquise diamond necklace with a yellow centre stone on a black velvet bust")], tile: "square", featured: false, websiteAllowed: true, order: 14 },
  { slug: "bloom-medallion", name: "Bloom Medallion", code: "AJ-NK-0014", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Two rows of light and a flower in full bloom.",
    story: "Two rows of round stones lead to a medallion shaped like a flower in full bloom. Each petal is set so the centre seems to glow from within. A piece that is noticed across a room.",
    images: [cat("15", "Two-row diamond necklace with a flower medallion on a black velvet bust")], tile: "square", featured: true, websiteAllowed: true, order: 15 },
  { slug: "monsoon-line", name: "Monsoon Line", code: "AJ-NK-0015", type: "necklace", category: "necklaces", fromSketch: false,
    line: "A long lariat, falling like rain on glass.",
    story: "A collar of mixed-cut stones gives way to a long, single line that falls past the neckline. It moves like rain running down glass. Elegant with evening wear, striking with something simple.",
    images: [cat("16", "Long diamond lariat necklace on a black velvet bust", 1440)], tile: "tall", featured: false, websiteAllowed: true, order: 16 },
  { slug: "woven-gold", name: "Woven Gold", code: "AJ-ST-0002", type: "set", category: "sets", fromSketch: false,
    line: "Gold and diamonds woven like silk, with matching earrings.",
    story: "Gold and white stones are set in a woven pattern that recalls fine silk. The front falls in a bold, tapering panel; the earrings repeat the weave. Confident and unlike anything else.",
    images: [cat("17", "Woven gold and diamond necklace with a tapering front panel and matching earrings", 1440)], tile: "tall", featured: true, websiteAllowed: true, order: 17 },
  banned("AJ-ST-0003", 18),
  { slug: "rose-cascade", name: "Rose Cascade", code: "AJ-NK-0016", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Strands of blush stones that knot and fall.",
    story: "Several strands of blush-toned stones gather at the front, loop once and fall in loose lengths. It looks effortless, and every strand is placed by hand. Soft, romantic and full of movement.",
    images: [cat("19", "Knotted multi-strand necklace of blush stones on a velvet bust")], tile: "square", featured: false, websiteAllowed: true, order: 19 },
  { slug: "evening-line", name: "Evening Line", code: "AJ-NK-0017", type: "necklace", category: "necklaces", fromSketch: false,
    line: "Rose gold and round stones, ending in a slender drop.",
    story: "Round stones in rose gold settings follow the neckline and meet in a slender double drop. Fine enough for every day, bright enough for the evening. A quiet signature.",
    images: [cat("20", "Rose gold necklace of round stones ending in a double drop, on a black background")], tile: "tall", featured: false, websiteAllowed: true, order: 20 },

  { slug: "prism-collar", name: "Prism Collar", code: "AJ-NK-0018", type: "necklace", category: "necklaces", fromSketch: true,
    line: "Triangles of brushed and polished gold on a flat link chain.",
    story: "Drawn by hand in our studio: triangles of brushed and polished gold, with white gold accents, gathered at the front of a flat link chain. Each triangle is angled slightly differently, so the piece never looks the same twice.",
    images: [],
    sketch: { src: "/media/sketches/sketch-1.jpg", alt: "Coloured pencil sketch of a necklace of gold and white gold triangles on a flat link chain", width: 1380, height: 2000, objectPosition: "50% 55%" },
    render: { src: "/media/renders/prism-collar.jpg", alt: "Approval render of the Prism Collar: polished, brushed and diamond pavé triangles on a flat gold link chain", width: 1856, height: 2304 },
    notes: [{ text: "brushed gold", tone: "ochre" }, { text: "white gold pavé", tone: "aqua" }],
    tile: "tall", featured: true, websiteAllowed: true, order: 21 },
  { slug: "naga-cuff", name: "Naga Cuff", code: "AJ-BG-0001", type: "bangle", category: "bangles-rings", fromSketch: true,
    line: "A wide cuff with a coiled serpent and a blue stone.",
    story: "A wide cuff, half textured gold and half white, crossed by a coiled serpent set with stones. A blue cabochon sits where the two halves meet. Drawn by hand, to be made by hand.",
    images: [],
    sketch: { src: "/media/sketches/sketch-2.jpg", alt: "Coloured pencil sketch of a wide cuff with a coiled pink serpent and a blue stone", width: 1387, height: 2000, objectPosition: "50% 42%" },
    render: { src: "/media/renders/naga-cuff.jpg", alt: "Approval render of the Naga Cuff: hammered gold and channel-set white gold halves, a pink sapphire serpent and an oval aquamarine", width: 1856, height: 2304 },
    notes: [{ text: "textured gold", tone: "ochre" }, { text: "pink pavé serpent", tone: "rose" }],
    tile: "tall", featured: false, websiteAllowed: true, order: 22 },
  { slug: "prism-drops", name: "Prism Drops", code: "AJ-ER-0001", type: "earrings", category: "earrings", fromSketch: true,
    line: "A tapering frame of gold, filled with settled stones.",
    story: "A single stone at the ear leads to a slim bar and a tapering frame of yellow gold. Inside, round stones are clustered as if they had settled there. Bold in outline, delicate inside.",
    images: [],
    sketch: { src: "/media/sketches/sketch-3-drops.jpg", alt: "Coloured pencil sketch of a drop earring with a tapering gold frame filled with round stones", width: 680, height: 780 },
    render: { src: "/media/renders/prism-drops.jpg", alt: "Approval render of the Prism Drops earring: an oval diamond, a diamond bar and a tapering gold frame filled with bezel-set diamonds", width: 1856, height: 2304 },
    notes: [{ text: "yellow gold frame", tone: "ochre" }, { text: "round stones", tone: "aqua" }],
    tile: "square", featured: false, websiteAllowed: true, order: 23 },
];
