/**
 * Copy for the whole site — home, about and contact.
 *
 * Structure, section order and field shapes follow the Artists & More extraction
 * bundle (home / about / contact) — only the copy and the numbers are ENP's.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * POSITIONING — read before editing any CTA.
 *
 * ENP is a **distributor and retailer**, not an agency taking pitches. Inbound
 * traffic is stores, buyers and existing retail customers. Brand partnerships
 * are ENP-initiated and selective: the site never invites a brand to apply.
 * Keep every call to action pointed at stockists, supply and after-sales.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * ⚠️  PLACEHOLDERS — replace before this goes live. Everything else is either
 *     verifiable from `brands.ts` or standard ENP copy.
 *       · PHONE_BEIRUT / PHONE_WHATSAPP — invented, formatted as Lebanese numbers
 *       · The `500+ SKUs` and `120+ retail doors` stats
 *       · Every year in `journey` (ENP's real founding/expansion dates unknown)
 *       · The second office card (Warehouse & Distribution)
 *       · SOCIAL urls
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ---------------------------------------------------------------- contact */

export const EMAIL = "info@enp-brands.com";

/** ⚠️ PLACEHOLDER — swap for the real line. */
export const PHONE_BEIRUT = "+961 1 480 921";
/** ⚠️ PLACEHOLDER — swap for the real WhatsApp number. */
export const PHONE_WHATSAPP = "+961 70 480 921";

/** Strips spaces so a display number can be used in `tel:` / `wa.me` links. */
export const dial = (n: string) => n.replace(/[^\d+]/g, "");

export const SOCIAL = [
  { name: "Instagram", url: "https://instagram.com/", icon: "instagram" },
  { name: "Facebook", url: "https://facebook.com/", icon: "facebook" },
  { name: "LinkedIn", url: "https://linkedin.com/", icon: "linkedin" },
  { name: "YouTube", url: "https://youtube.com/", icon: "youtube" },
] as const;

/* ------------------------------------------------------------- navigation */

/** Only routes that actually exist. The portfolio item opens a brand mega-menu. */
export const navItems = [
  { label: "Home", path: "/" },
  { label: "Portfolio", path: "/portfolio", hasMenu: true },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

/**
 * The ENP mark, used in the nav and as the home hero wordmark.
 *
 * This is the uploaded logo with its white plate knocked out so it can sit on
 * the dark theme — the white sticker outline around each letter is part of the
 * artwork and is preserved. The original opaque-white version is still at
 * `/lovable-uploads/e65fdc14-…png` and remains the og:image.
 */
export const LOGO = "/brands/enp-logo.png";

/* ------------------------------------------------------------------- home */

/**
 * Home hero — a 10-layer cross-fade slideshow in the source. ENP has eight
 * usable lifestyle frames; the component cycles whatever length this array is.
 */
export const homeHero = {
  slides: [
    "/lovable-uploads/9f976a2b-ac9a-4a4f-b977-9cd4ab090c6e.png",
    "/lovable-uploads/a08fa6ad-1a86-41d0-a7a6-2e863cd3717a.png",
    "/lovable-uploads/eaf9aca9-67d4-4c0f-8c16-ed24c58ccfef.png",
    "/lovable-uploads/48e986d2-7df4-4a57-b8c0-33d9aa7b45ff.png",
    "/lovable-uploads/c6ee9e99-b8e3-4e3d-8036-453f2ebe9c93.png",
    "/lovable-uploads/74757dff-8110-475b-a409-4cf70a29a793.png",
    "/lovable-uploads/cb222603-7002-47f1-a3a0-7b834e8c5637.png",
    "/lovable-uploads/49710c6d-d9d0-4a23-9469-98562b904904.png",
  ],
  /** Two `span.block` lines — the break is structural, not wrapping. */
  headline: ["The brands families", "grow up with"],
  subhead:
    "Six international names in baby gear, feeding, learning and outdoor play — imported, warehoused and supported end to end, then placed on shelves across the region.",
  buttons: [
    { label: "Explore the portfolio", to: "/portfolio", variant: "solid" as const },
    { label: "Become a stockist", to: "/contact", variant: "outline" as const },
  ],
  /** Pipe-separated strip under the CTAs. */
  awards: ["Authorised regional distributor", "Six international brands", "Beirut, Lebanon"],
  badge: { eyebrow: "Distribution", value: "Import to after-sales" },
};

export const homeNumbers = {
  headline: ["Numbers That", "Speak"],
  subhead: "Six brands, four territories, and every stage of childhood from birth to twelve.",
};

export const homeBrands = {
  heading: "The Brands We Carry",
  sub: "Specialists in their own categories, chosen so they complement rather than compete.",
  cta: { label: "View all", to: "/portfolio" },
};

export const homeStory = {
  heading: "Our Story",
  sub: "A curated portfolio, backed end to end — from customs clearance to spare parts",
  eyebrow: "About us",
  title: "Distribution, done properly",
  body: "ENP Brands represents six internationally recognised names in baby gear, feeding, learning and outdoor play. We handle sourcing, shipping, customs and warehousing ourselves, place and replenish across pharmacies, department stores, specialist baby retail and modern trade, and stand behind every line with registration, warranty, spare parts and after-sales support.",
  cta: { label: "Learn more", to: "/about" },
  image: "/lovable-uploads/eaf9aca9-67d4-4c0f-8c16-ed24c58ccfef.png",
};

/**
 * Global-sourcing band. Replaces the source's WebGL globe with a CSS one —
 * see `components/dark/Globe.tsx` for why.
 */
export const sourcing = {
  eyebrow: "Global sourcing",
  heading: "Made abroad. Supported here.",
  sub: "Brands built in the United States, the United Kingdom and Italy — landed, cleared and serviced locally.",
  /** Each brand and where it comes from, in portfolio order. */
  origins: [
    { brand: "Infantino", place: "San Diego, USA" },
    { brand: "Vital Baby", place: "United Kingdom" },
    { brand: "Huffy", place: "Ohio, USA" },
    { brand: "CAM", place: "Italy" },
    { brand: "Baby Trend", place: "California, USA" },
    { brand: "Headu", place: "Italy" },
  ],
  cta: { label: "Explore the portfolio", to: "/portfolio" },
};

export const capabilities = {
  heading: "What We Do",
  sub: "Everything between a brand's factory and your shelf.",
  items: [
    {
      icon: "store" as const,
      title: "Retail distribution",
      body: "Placement and replenishment across pharmacies, department stores, specialist baby retail and modern trade.",
    },
    {
      icon: "truck" as const,
      title: "Import & logistics",
      body: "Sourcing, shipping, customs clearance and warehousing handled in house, so stock lands ready to sell.",
    },
    {
      icon: "sparkles" as const,
      title: "Brand marketing",
      body: "Local campaigns, content, in-store activation and digital retail that keep each brand's identity intact.",
    },
    {
      icon: "shield" as const,
      title: "Compliance & after-sales",
      body: "Registration, labelling, warranty handling, spare parts and customer support behind every product line.",
    },
  ],
};

/** Two large linked cards — the source's "Our Channel" band, retailer-facing. */
export const workingWithUs = {
  heading: "Working With Us",
  sub: "Two ways stores and buyers deal with ENP.",
  cta: { label: "Talk to us", to: "/contact" },
  cards: [
    {
      title: "Become a stockist",
      body: "Open a trade account and get the current catalogue, pricing, minimums and lead times for the lines you want to carry.",
      image: "/lovable-uploads/48e986d2-7df4-4a57-b8c0-33d9aa7b45ff.png",
      to: "/contact",
    },
    {
      title: "After-sales & spare parts",
      body: "Warranty claims, replacement parts and product support for stock already on your floor — handled by us, not sent abroad.",
      image: "/lovable-uploads/a08fa6ad-1a86-41d0-a7a6-2e863cd3717a.png",
      to: "/contact",
    },
  ],
};

export const tradeSignup = {
  heading: "Trade Updates",
  sub: "New arrivals, price lists and stock alerts — sent to retail partners only.",
  placeholder: "Enter your work email",
  button: "Subscribe",
  finePrint: "Trade only. No spam. Unsubscribe at any time.",
};

export const homeCta = {
  heading: "Ready to stock brands parents already ask for?",
  sub: "Tell us about your store and we'll come back with the range, terms and lead times.",
  button: { label: "Get in touch >", to: "/contact" },
};

/* ------------------------------------------------------- about — hero + stats */

export const aboutHero = {
  eyebrow: "About us",
  /** Rendered as two separate lines, exactly like the source headline. */
  headline: ["Building brands", "families trust"],
  subhead: "The distribution partner behind six international family and children's brands",
  cta: { label: "Talk to us", to: "/contact" },
  trustBar: ["Six international brands", "0–12 years covered", "Beirut, Lebanon"],
  image: "/lovable-uploads/a08fa6ad-1a86-41d0-a7a6-2e863cd3717a.png",
};

/**
 * `suffix` renders in gold, split off from the value — matching the source,
 * where the `+` (and the `M` in `5M+`) are a separate gold span.
 *
 * Shared by the About stat cards and the home "Numbers That Speak" row, so the
 * two can't drift apart.
 */
export const stats = [
  { value: "6", suffix: "", label: "Brands represented" },
  { value: "4", suffix: "", label: "Product territories" },
  { value: "35", suffix: "+", label: "Product categories", count: true },
  { value: "0–12", suffix: "", label: "Years of childhood covered" },
  /** A year, not a quantity — `count` stays off so it neither ticks nor
   *  picks up a thousands separator. */
  { value: "1969", suffix: "", label: "Oldest brand in the portfolio" },
  /** ⚠️ PLACEHOLDER figure. */
  { value: "500", suffix: "+", label: "SKUs in distribution", count: true },
];

/* ------------------------------------------------------- about — who we are */

export const MISSION =
  "To give internationally proven family brands a proper home in this market — the right range on the right shelves, backed by the service that keeps parents coming back.";

export const whoWeAre = {
  eyebrow: "Our story",
  /** Second word renders in gold. */
  headline: ["Who We", "Are"],
  paragraphs: [
    "ENP Brands — Entertainment & Nursery Products — represents and distributes six internationally recognised names in baby gear, feeding, learning and outdoor play. Every brand we carry arrived here with a reputation already earned somewhere else: in San Diego, in Italy, in the UK, in Ohio.",
    "Our job is to make sure it arrives intact. We handle sourcing, shipping, customs and warehousing end to end, place and replenish across pharmacies, department stores, specialist baby retail and modern trade, and run the local marketing that keeps each brand's identity its own. Registration, labelling, warranty, spare parts and after-sales support sit with us too.",
    "The portfolio stays deliberately small. We approach the brands we want to represent rather than the other way round, and we only add a line when we can back it properly — which is why six brands get the attention that twenty would not.",
  ],
  quote: MISSION,
  quoteLabel: "Our mission",
  badge: "Six international brands",
  image: "/lovable-uploads/eaf9aca9-67d4-4c0f-8c16-ed24c58ccfef.png",
  partnersLabel: "Brands we represent",
  partners: ["Infantino", "Vital Baby", "Huffy", "CAM", "Baby Trend", "Headu"],
};

/* -------------------------------------------------- about — mission / vision */

export const purposePanels = [
  {
    eyebrow: "Our purpose",
    heading: "Our Mission",
    body: MISSION,
    tag: "Since 2016",
    icon: "zap" as const,
  },
  {
    eyebrow: "Looking forward",
    heading: "Our Vision",
    body: "To be the distribution partner international family brands ask for by name across the region — measured not by how many brands we carry, but by how well each one performs once we carry it.",
    tag: "The future",
    icon: "eye" as const,
  },
];

/* ---------------------------------------------------- about — 12 core values */

export const coreValues = [
  { icon: "star", title: "Quality", description: "Only brands we would put in our own homes." },
  { icon: "flame", title: "Commitment", description: "We take on fewer brands and back each one properly." },
  { icon: "users", title: "Partnership", description: "Long-term relationships, not one-season listings." },
  { icon: "check", title: "Retailer Service", description: "Reliable supply, clean paperwork, no surprises." },
  { icon: "gem", title: "Curation", description: "Six brands that complement rather than compete." },
  { icon: "lightbulb", title: "Local Insight", description: "We know what moves in this market and what doesn't." },
  { icon: "sparkles", title: "Everyday Use", description: "Products built to be used daily, not stored away." },
  { icon: "globe", title: "Global Standards", description: "European and US safety standards, kept intact." },
  { icon: "leaf", title: "Responsibility", description: "Backing brands that take packaging and waste seriously." },
  { icon: "heart", title: "Family First", description: "Every decision measured against the parent buying it." },
  { icon: "rocket", title: "Brand Building", description: "Campaigns, content and activation that grow demand." },
  { icon: "handshake", title: "After-Sales", description: "Warranty, spare parts and support behind every line." },
] as const;

/* ------------------------------------------------------- about — the journey */

/** ⚠️ Every year here is a PLACEHOLDER — supply the real dates. */
export const journey = [
  {
    year: "2016",
    badge: "Company founded",
    title: "The Beginning",
    description: "ENP Brands established in Beirut to bring international family brands to the region.",
  },
  {
    year: "2018",
    badge: "First portfolio",
    title: "Baby & Nursery",
    description: "Signed our first nursery and feeding brands and built the retail distribution base.",
  },
  {
    year: "2020",
    badge: "Logistics",
    title: "End-to-End Supply",
    description: "Brought sourcing, shipping, customs clearance and warehousing fully in house.",
  },
  {
    year: "2022",
    badge: "Learning & play",
    title: "Category Expansion",
    description: "Added educational play and developmental toys alongside the core nursery range.",
  },
  {
    year: "2024",
    badge: "Outdoor & active",
    title: "Beyond the Nursery",
    description: "Extended into bicycles and ride-ons, covering childhood from birth to twelve.",
  },
  {
    year: "2026",
    badge: "Six brands",
    title: "A Full Portfolio",
    description: "Six international brands across four product territories, all under one roof.",
  },
];

/* ---------------------------------------------------------- about — final CTA */

export const aboutCta = {
  /** Second line renders in gold, with the trailing `?` left white. */
  headline: ["Ready to stock", "brands parents know"],
  subhead: "Tell us about your store and we'll put together the right range.",
  buttons: [
    { label: "Become a stockist", to: "/contact", variant: "solid" as const },
    { label: "Explore the portfolio", to: "/portfolio", variant: "outline" as const },
  ],
  trustedLabel: "Brands in our portfolio",
  trusted: ["Infantino", "Vital Baby", "Huffy", "CAM"],
};

/* ------------------------------------------------------------ contact page */

export const contactHero = {
  eyebrow: "Contact us",
  headline: ["Get in", "touch"],
  subhead: "Stock the brands parents already trust",
  cta: { label: "Send a message", to: "#contact-form" },
  trustBar: ["Six international brands", "0–12 years covered", "Beirut, Lebanon"],
  image: "/lovable-uploads/9f976a2b-ac9a-4a4f-b977-9cd4ab090c6e.png",
};

export const responseNote = "We typically respond within 2 business days";

export const nextSteps = [
  { number: "01", title: "Submit", description: "Send us your store details and the lines you want to carry." },
  { number: "02", title: "We Call", description: "One of our team reaches out to understand what you need." },
  { number: "03", title: "Get Proposal", description: "Receive a tailored range, pricing and supply proposal." },
];

export const contactMethods = [
  { icon: "phone" as const, label: "Phone", value: PHONE_BEIRUT, href: `tel:${dial(PHONE_BEIRUT)}` },
  { icon: "mail" as const, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: "whatsapp" as const,
    label: "Phone & WhatsApp",
    value: PHONE_WHATSAPP,
    href: `https://wa.me/${dial(PHONE_WHATSAPP).replace("+", "")}`,
  },
];

export const offices = [
  {
    city: "Beirut, Lebanon",
    badge: "HQ",
    phone: PHONE_BEIRUT,
    whatsapp: PHONE_WHATSAPP,
    email: EMAIL,
  },
  {
    /** ⚠️ PLACEHOLDER card — replace with your real second location or delete. */
    city: "Warehouse & Distribution",
    badge: null,
    phone: PHONE_BEIRUT,
    whatsapp: PHONE_WHATSAPP,
    email: EMAIL,
  },
];

/** Same 26-option list as the source — it is already region-appropriate. */
export const countries = [
  "United Arab Emirates",
  "Lebanon",
  "Saudi Arabia",
  "Qatar",
  "Bahrain",
  "Kuwait",
  "Oman",
  "Jordan",
  "Egypt",
  "Morocco",
  "Iraq",
  "Tunisia",
  "Algeria",
  "United Kingdom",
  "United States",
  "France",
  "Germany",
  "India",
  "China",
  "Australia",
  "Canada",
  "Italy",
  "Spain",
  "Netherlands",
  "Other",
];

/** Retail-facing only — ENP does not take inbound brand representation pitches. */
export const subjects = [
  "New stockist enquiry",
  "Existing trade account",
  "Product & spare parts",
  "Warranty & after-sales",
  "Marketing & activation",
  "Careers",
  "Press",
  "Other",
];

export const faqs = [
  {
    question: "How quickly will I hear back?",
    answer:
      "Our team typically responds within 2 business days. For urgent stock or after-sales matters, reach out on WhatsApp for a faster response.",
  },
  {
    question: "What information should I include?",
    answer:
      "Your store type, locations, and which of our brands or categories you're interested in carrying. If you already hold an account with us, include the account name so we can route you straight to the right person.",
  },
  {
    question: "Do you take on new brands?",
    answer:
      "Rarely, and always on our initiative. We approach the brands we want to represent rather than reviewing inbound proposals, and we only add a line when we can support it end to end — which is why the portfolio stays at six.",
  },
  {
    question: "Do you handle import and customs yourselves?",
    answer:
      "Yes. Sourcing, shipping, customs clearance and warehousing are handled end to end, so stock reaches your shelves without you needing a second logistics partner.",
  },
  {
    question: "Is there a minimum order for retailers?",
    answer:
      "Minimums vary by brand and category. Tell us which lines you want to stock and we'll come back with terms, pricing and lead times.",
  },
];

export const preferToTalk = {
  heading: "Prefer to Talk?",
  body: "Schedule a call with our team to discuss retail supply, new listings or after-sales support in detail.",
  button: "Book a call",
};

/* ------------------------------------------------------------------ footer */

export const footerColumns = [
  {
    heading: "Brands",
    links: [
      { label: "Infantino", to: "/portfolio/infantino" },
      { label: "Vital Baby", to: "/portfolio/vital-baby" },
      { label: "Huffy", to: "/portfolio/huffy" },
      { label: "CAM", to: "/portfolio/cam" },
      { label: "Baby Trend", to: "/portfolio/baby-trend" },
      { label: "Headu", to: "/portfolio/headu" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Portfolio", to: "/portfolio" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    heading: "Territories",
    links: [
      { label: "Baby gear & mobility", to: "/portfolio" },
      { label: "Feeding & nursery care", to: "/portfolio" },
      { label: "Learning & play", to: "/portfolio" },
      { label: "Outdoor & active", to: "/portfolio" },
    ],
  },
  {
    heading: "For retailers",
    links: [
      { label: "Become a stockist", to: "/contact" },
      { label: "Trade account & pricing", to: "/contact" },
      { label: "After-sales & spare parts", to: "/contact" },
    ],
  },
];

export const footerCta = {
  eyebrow: "Ready to talk?",
  line: "Tell us about your store and we'll point you to the right person.",
  button: "Get in touch",
};
