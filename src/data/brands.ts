/**
 * Single source of truth for every brand ENP Brands represents.
 *
 * Facts here were taken from each brand's own website / official channels.
 * Image slots are intentionally explicit: swap the paths below to change
 * artwork anywhere on the site. `null` renders a labelled placeholder.
 */

export type BrandImage = string | null;

export interface Brand {
  slug: string;
  name: string;
  /** Legal / full name, shown on the detail page when it differs. */
  fullName?: string;
  tagline: string;
  /** One line used on cards and in the portfolio grid. */
  summary: string;
  /** Two to three paragraphs for the brand detail page. */
  story: string[];
  /** Verbatim quote from the brand, with attribution. */
  quote?: { text: string; source: string };
  origin: string;
  founded: string;
  /** Short pill labels — product areas. */
  categories: string[];
  /** Headline numbers for the detail page. */
  facts: { label: string; value: string }[];
  /** Named ranges / collections / signature products. */
  highlights: { title: string; description: string }[];
  /** Hex accent sampled from the brand's own identity. */
  color: string;
  /** true when `color` is light enough to need dark text on top. */
  colorIsLight?: boolean;
  website: string;
  logo: BrandImage;
  /** Wide image used as the card and detail-page banner. */
  cover: BrandImage;
  /** Supporting imagery — detail page gallery. Nulls render placeholders. */
  gallery: BrandImage[];
}

export const brands: Brand[] = [
  {
    slug: "infantino",
    name: "Infantino",
    tagline: "Smart design for the everyday moments of parenting.",
    summary:
      "US baby and parenting lifestyle brand — carriers, play, feeding and gear designed around real developmental milestones.",
    story: [
      "Founded in 1978 and headquartered in San Diego, California, Infantino has spent more than four decades designing baby and toddler products that solve the small, daily problems of parenting. The range spans convertible carriers, developmental toys, teethers, feeding tools and travel gear.",
      "The brand's design approach is deliberately practical: products are built to grow with the child and to be used every single day rather than sit in a cupboard. Signature items include the Flip 4-in-1 convertible carrier and the Squeeze Station, which lets parents make and pouch their own baby food at home.",
      "Infantino also puts inclusion into its marketing directly — the brand supports Changing the Face of Beauty by featuring models of all abilities in its campaigns and on its packaging.",
    ],
    quote: {
      text:
        "We design smartly, we have fun, and we're overjoyed when an idea evolves full circle; into a product loved & used daily by parents, like you, everywhere.",
      source: "Infantino",
    },
    origin: "San Diego, California · USA",
    founded: "1978",
    categories: ["Baby carriers", "Play & development", "Feeding", "Teethers", "Bath & care", "Travel gear"],
    facts: [
      { label: "Founded", value: "1978" },
      { label: "Home", value: "San Diego, CA" },
      { label: "Focus", value: "0–24 months" },
    ],
    highlights: [
      {
        title: "Flip 4-in-1 convertible carrier",
        description:
          "One carrier covering four carry positions, from newborn facing-in through to toddler back-carry.",
      },
      {
        title: "Squeeze Station",
        description:
          "A home system for making and pouching fresh baby food, cutting cost and packaging waste versus shop-bought pouches.",
      },
      {
        title: "Developmental play",
        description:
          "Teethers, sensory toys and activity gyms mapped to the milestones babies hit in their first two years.",
      },
    ],
    color: "#008C95",
    website: "https://infantino.com/",
    logo: "/lovable-uploads/b4f9da2a-2872-474e-9f22-0f7ea540e892.png",
    cover: "/lovable-uploads/9f976a2b-ac9a-4a4f-b977-9cd4ab090c6e.png",
    gallery: [
      "/lovable-uploads/49710c6d-d9d0-4a23-9469-98562b904904.png",
      "/lovable-uploads/8ede48e7-2afc-4717-a209-6ad2831b996d.png",
      "/lovable-uploads/d54656d5-b796-4a73-bce3-295fb5ed91a5.png",
      "/lovable-uploads/fff7021e-a66f-4398-8b9e-6e638c4c72e3.png",
    ],
  },
  {
    slug: "vital-baby",
    name: "Vital Baby",
    tagline: "Made by parents, for parents.",
    summary:
      "Family-run British brand covering the whole feeding journey — breast and bottle, weaning, hydration, healthcare and soothing.",
    story: [
      "Vital Baby is a family-run UK business with over 50 years' experience in the baby industry. Much of the team are parents themselves, and the brand's products are built around simplifying the parts of early parenting that are genuinely hard.",
      "The range is organised into clear stages so parents can follow one system from newborn through to toddler: NURTURE for breast and bottle feeding, NOURISH for weaning, HYDRATE for cups and drinking, PROTECT for healthcare, and SOOTHE for teething and comfort.",
      "Sustainability runs through the range via EarthSmart — a technology that allows plastic to biodegrade in landfill conditions without changing the look, feel or functionality of the product.",
    ],
    quote: {
      text:
        "To empower every parent with simple, innovative and affordable parenting solutions, to cultivate a bright future for both our littlest customers and the planet.",
      source: "Vital Baby — our vision",
    },
    origin: "United Kingdom",
    founded: "Family-run · 50+ years in the industry",
    categories: ["Breast & bottle feeding", "Weaning", "Hydration", "Healthcare", "Soothing & teething", "Sterilising"],
    facts: [
      { label: "Experience", value: "50+ years" },
      { label: "Parent-voted awards since 2019", value: "519" },
      { label: "Home", value: "United Kingdom" },
    ],
    highlights: [
      {
        title: "NURTURE™",
        description:
          "Breast-like teats designed to mimic breastfeeding, helping avoid bottle confusion when transitioning between breast and bottle.",
      },
      {
        title: "NOURISH™ & HYDRATE™",
        description:
          "Weaning pots, first cutlery and stage-by-stage cups that carry a child from first tastes to independent drinking.",
      },
      {
        title: "EarthSmart",
        description:
          "Plastic that biodegrades in landfill conditions, with no compromise on look, feel or functionality.",
      },
    ],
    color: "#1A1E29",
    website: "https://vitalbaby.com/",
    logo: "/lovable-uploads/f8b16008-fcd4-42c5-a7b8-13cf2338ad40.png",
    cover: "/lovable-uploads/eaf9aca9-67d4-4c0f-8c16-ed24c58ccfef.png",
    gallery: [
      "/lovable-uploads/6cd66727-48bb-40cf-a586-82b68fa5d1fe.png",
      "/lovable-uploads/a3eef069-8728-4faf-a91b-07add9b3134e.png",
      null,
      null,
    ],
  },
  {
    slug: "huffy",
    name: "Huffy",
    tagline: "130 years of making fun.",
    summary:
      "One of America's most recognisable bicycle brands — kids' bikes, BMX, cruisers, mountain bikes and e-bikes.",
    story: [
      "Huffy's story starts in 1892, when a sewing machine manufacturer with roots tracing back to the Davis Sewing Machine Company of 1868 moved into bicycle production during America's first bicycle boom. Huffman Manufacturing formally emerged on 4 December 1924.",
      "The brand has been responsible for a string of firsts and milestones: the first bicycle sold with training wheels in 1949, bicycle production supporting the war effort in the 1940s, a battery-powered radio bike in 1955, and the 30-millionth Huffy bicycle rolling off the line by 1979.",
      "More recently Huffy has focused on making bikes easier to live with — EZ Build bikes that cut assembly time dramatically, the Perfect Fit frame, and a growing electric range. The brand also backs a BMX race and freestyle team under #LiveTheRide.",
    ],
    quote: {
      text: "Journey through Huffy's legacy of fun spanning 130 years.",
      source: "Huffy",
    },
    origin: "Ohio · USA",
    founded: "1892",
    categories: ["Kids' bikes", "BMX", "Cruisers", "Mountain bikes", "Electric bikes", "Ride-ons"],
    facts: [
      { label: "Making bikes since", value: "1892" },
      { label: "Bikes built by 1979", value: "30 million" },
      { label: "Anniversary", value: "130 years" },
    ],
    highlights: [
      {
        title: "First with training wheels",
        description:
          "In 1949 Huffy became the first to sell a bicycle fitted with training wheels — now the default way children learn to ride.",
      },
      {
        title: "EZ Build™ bikes",
        description:
          "Launched in 2016 to take the pain out of unboxing day, cutting home assembly down to a fraction of the usual time.",
      },
      {
        title: "BMX race & freestyle team",
        description:
          "A sponsored rider roster competing at national level, keeping the brand rooted in real riding culture.",
      },
    ],
    color: "#E81F2F",
    website: "https://www.huffy.com/",
    logo: "/lovable-uploads/55ca8a76-1213-4ee1-ab1f-07379a94c94b.png",
    cover: "/lovable-uploads/a08fa6ad-1a86-41d0-a7a6-2e863cd3717a.png",
    gallery: [
      "/lovable-uploads/a1ad8be3-8c2a-43b4-9bdd-165e6541e8a4.png",
      "/lovable-uploads/9a73e0e4-4d3c-4265-bb45-b431ae53f09b.png",
      "/lovable-uploads/1d85af8f-4c2f-4226-8cdf-a0f2154e2174.png",
      null,
    ],
  },
  {
    slug: "cam",
    name: "CAM",
    fullName: "CAM — Il Mondo del Bambino",
    tagline: "Made in Italy since 1969.",
    summary:
      "Italian nursery specialist — strollers, i-Size car seats, high chairs, co-sleeping cribs and nursery essentials.",
    story: [
      "CAM — Il Mondo del Bambino has been producing articles for infants and newborns in Italy since 1969. It remains a family company, and its products cover children from birth through to around twelve years old.",
      "The catalogue is broad and system-led: travel systems and lightweight strollers, i-Size certified car seats, high chairs, co-sleeping cribs, changing and bathing units, and hygiene and wellness lines. Design and safety testing are handled in-house at the company's own laboratory.",
      "From an Italian manufacturing base, CAM has grown into a brand distributed across 64 countries while keeping Made in Italy design and family values at the centre of the business.",
    ],
    quote: {
      text:
        "Since 1969, we have been producing articles for infants and newborns: strollers, car seats, changing tables, and much more.",
      source: "CAM Spa",
    },
    origin: "Italy",
    founded: "1969",
    categories: ["Strollers & travel systems", "Car seats", "High chairs & feeding", "Sleep & co-sleeping", "Bath & changing", "Hygiene & care"],
    facts: [
      { label: "Founded", value: "1969" },
      { label: "Countries", value: "64" },
      { label: "Ages covered", value: "0–12 years" },
    ],
    highlights: [
      {
        title: "i-Size car seats",
        description:
          "A full ladder of car seats from 40cm through to 150cm, including rotating models, tested to current European i-Size regulation.",
      },
      {
        title: "Travel systems",
        description:
          "Trio systems such as Zac and Modus pairing chassis, carrycot and infant carrier, alongside lightweight everyday strollers.",
      },
      {
        title: "In-house laboratory",
        description:
          "Products are developed and stress-tested in CAM's own laboratory rather than being outsourced wholesale.",
      },
    ],
    color: "#14306B",
    website: "https://www.camspa.it/en",
    logo: null,
    cover: "/brands/cam-hero.png",
    gallery: [null, null, null, null],
  },
  {
    slug: "baby-trend",
    name: "Baby Trend",
    tagline: "Quality. Comfort. Style.",
    summary:
      "American juvenile products brand behind category-defining strollers, travel systems, car seats and playards.",
    story: [
      "Founded in 1988 in California, Baby Trend has spent more than three decades building baby gear that gives parents genuinely useful features at accessible prices — without cutting corners on quality, comfort or style.",
      "The brand is the inventor and exclusive manufacturer of several juvenile products that went on to define their categories: it was first to produce the Snap-N-Go® infant car seat carrier frame and the Sit N' Stand® stroller for families with two children of different ages.",
      "Safety is the non-negotiable. Baby Trend states that all of its products meet and exceed US safety standards, and the brand backs the range with product registration, manuals and long-running customer support.",
    ],
    quote: {
      text:
        "Baby Trend offers baby gear products at affordable prices without sacrificing on quality, comfort, or style.",
      source: "Baby Trend",
    },
    origin: "California · USA",
    founded: "1988",
    categories: ["Travel systems", "Strollers", "Car seats", "Playards", "High chairs", "Nursery"],
    facts: [
      { label: "Founded", value: "1988" },
      { label: "In juvenile products", value: "35+ years" },
      { label: "Safety", value: "Meets & exceeds US standards" },
    ],
    highlights: [
      {
        title: "Snap-N-Go®",
        description:
          "The original lightweight frame that turns an infant car seat into a stroller — a category Baby Trend created.",
      },
      {
        title: "Sit N' Stand®",
        description:
          "Tandem strollers built for a baby and an older sibling, letting the toddler ride or walk without a second pushchair.",
      },
      {
        title: "Complete travel systems",
        description:
          "Matched stroller and infant car seat combinations that click together straight out of the box.",
      },
    ],
    color: "#FF5100",
    website: "https://babytrend.com/en-lb",
    logo: "/brands/baby-trend-logo.png",
    cover: null,
    gallery: [null, null, null, null],
  },
  {
    slug: "headu",
    name: "Headu",
    tagline: "Games that grow children's natural intelligences.",
    summary:
      "Italian educational publisher creating teacher-tested didactic games — Montessori, STEM and multiple-intelligence learning through play.",
    story: [
      "Headu is an Italian brand of professional teaching games, created to promote children's natural intelligences with a quality recognised by leading education professionals. Everything in the catalogue is organised by age, from the first months of life through to eight years and beyond.",
      "The range is built on the ICP method — Intelligences, Competences, Play — which stimulates and mobilises children's multiple intelligences through structured play so they build the skills they will actually need later. The method draws directly on Howard Gardner's theory of multiple intelligences: personal, linguistic, musical, bodily-kinaesthetic, spatial, logical-mathematical and naturalistic.",
      "Headu is Teacher Tested: new games only reach the market after a period of testing and trialling in real schools with real classes.",
    ],
    quote: {
      text:
        "Catch the intelligences, stimulate the competences and let the children play to their hearts' content.",
      source: "Headu — the ICP method",
    },
    origin: "Italy",
    founded: "Made in Italy",
    categories: ["Montessori", "STEM", "Flashcards", "Puzzles", "Early learning", "Reading & maths"],
    facts: [
      { label: "Method", value: "ICP — Intelligences, Competences, Play" },
      { label: "Validation", value: "Teacher tested in schools" },
      { label: "Ages", value: "0–8+ years" },
    ],
    highlights: [
      {
        title: "The ICP method",
        description:
          "Games engineered against seven multiple intelligences rather than a single 'right answer' style of learning.",
      },
      {
        title: "Montessori line",
        description:
          "Flashcards and tactile materials covering colours, first words, numbers and emotional intelligence.",
      },
      {
        title: "STEM range",
        description:
          "Science, technology, engineering and maths games that make abstract concepts physical and playable.",
      },
    ],
    color: "#FFCE00",
    colorIsLight: true,
    website: "https://www.headu.com/en/",
    logo: "/lovable-uploads/d88170b8-87bd-4c39-bd45-78f3ace9680f.png",
    cover: "/lovable-uploads/48e986d2-7df4-4a57-b8c0-33d9aa7b45ff.png",
    gallery: ["/lovable-uploads/b0ca1f16-d8fd-4d72-a5ba-b87011e6fd24.png", null, null, null],
  },
];

export const getBrand = (slug?: string) => brands.find((b) => b.slug === slug);

/** Broad product territories ENP covers, derived from the portfolio. */
export const categories = [
  {
    title: "Baby gear & mobility",
    description: "Strollers, travel systems, car seats, carriers and playards.",
    brands: ["CAM", "Baby Trend", "Infantino"],
  },
  {
    title: "Feeding & nursery care",
    description: "Bottles and teats, weaning, hydration, sterilising, healthcare and bath.",
    brands: ["Vital Baby", "CAM", "Infantino"],
  },
  {
    title: "Learning & play",
    description: "Educational games, Montessori and STEM materials, developmental toys.",
    brands: ["Headu", "Infantino"],
  },
  {
    title: "Outdoor & active",
    description: "Bicycles, BMX, ride-ons and electric bikes for every age.",
    brands: ["Huffy"],
  },
];
