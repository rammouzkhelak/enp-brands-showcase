# ENP Brands — company website

Corporate portfolio site for **ENP Brands** (Entertainment & Nursery Products), the
distributor behind six international family and children's brands.

Not a shop — this is a company/portfolio site: who we are, what we do, and which brands
we represent.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · shadcn/ui · React Router

```sh
npm i          # install
npm run dev    # local dev server → http://localhost:8080
npm run build  # production build to dist/
npm run lint
```

## Positioning — read before editing any CTA

ENP is a **distributor and retailer**, not an agency taking pitches. Inbound traffic is
stores, buyers and existing retail customers. Brand partnerships are ENP-initiated and
selective, and the site never invites a brand to apply — the "Do you take on new brands?"
FAQ on `/contact` is where that is stated.

Every call to action points at stockists, trade supply or after-sales. Keep it that way.

## Pages

| Route                | File                        | Purpose                                   |
| -------------------- | --------------------------- | ----------------------------------------- |
| `/`                  | `src/pages/Index.tsx`       | Hero slideshow, numbers, brands, story, sourcing, capabilities, trade signup |
| `/about`             | `src/pages/About.tsx`       | Hero, stats, story, values, timeline      |
| `/portfolio`         | `src/pages/Portfolio.tsx`   | Filterable brand grid + summary table     |
| `/portfolio/:slug`   | `src/pages/BrandDetail.tsx` | Full page per brand                       |
| `/contact`           | `src/pages/Contact.tsx`     | Form (mailto), offices, FAQ               |

## One dark theme, site-wide

The whole site runs a dark charcoal system whose structure is cloned section-for-section
from the Artists & More extraction bundle. The earlier light ENP theme is gone, along with
the `Navbar`, `Footer`, `Logo` and `DarkLayout` components that served it.

- **`PageLayout` is the only layout.** It applies the `.enp-dark` wrapper, `DarkNav` and
  `DarkFooter`, resets scroll on navigation, and sets `<title>`/meta.
- Dark tokens and component classes live in `src/index.css` under `.enp-dark`. The class
  is now redundant as a scope (nothing else exists) but is kept as the single hook all
  the dark component styles hang off.
- Dark components live in `src/components/dark/`.
- The light `:root` token block at the top of `index.css` still feeds the shadcn `ui/`
  primitives, which are largely unused. Don't delete it without checking those.

### Re-theming: the accent is four numbers

The source's gold has been replaced by ENP's teal/cyan family. That palette is designed
for light backgrounds, so the working shades are lifted for legibility on near-black and
the deep teal is used only for fills and edges, never for text:

| token | value | role |
| --- | --- | --- |
| `--d-accent` | `#00b7bd` | the workhorse — eyebrows, icons, links, active states |
| `--d-accent-bright` | `#7ee3e7` | button labels, headline highlight |
| `--d-accent-edge` | `#00969e` | button and panel borders |
| `--d-accent-alt` | `#54beb7` | secondary / active |
| `--d-accent-pale` | `#e3f8f9` | gradient highlight only |

**Every accent in the codebase reads these tokens** — inline styles included, via
`rgb(var(--d-accent) / 0.12)`. There are no hardcoded accent literals left, so changing
the whole site's colour is editing the five numbers in `.enp-dark`.

Two Tailwind gotchas, both of which fail **silently** — the class is simply never
generated, so you get no error, just a missing border or invisible line:

- Inside an arbitrary value a bare `/` reads as an opacity modifier, so a colour needs
  the explicit form: `text-[color:rgb(var(--d-accent)/0.4)]`.
- An arbitrary value **cannot contain spaces**. `rgb(var(--d-accent) / 0.3)` is fine in an
  inline `style`, but inside `[...]` it must be closed up to `rgb(var(--d-accent)/0.3)`.

### Type scale

`.d-h1` is the hero size, with two modifiers for longer strings — `.d-h1-long` for the
home headline (three or four words a line) and `.d-h1-sentence` for inner-page headlines
that are full sentences. Without them a sentence runs to four lines of 74px caps.

## Home page

Built from `~/Desktop/artistsandmore extraction/home/`, band for band in the source's
document order, with three deliberate substitutions:

| source band | here | why |
| --- | --- | --- |
| 06 Latest News | **What We Do** | ENP has no news feed; a distributor's capabilities matter more |
| 07 Our Channel | **Working With Us** | Two retailer paths: become a stockist, after-sales |
| 08 Testimonials | **omitted** | The source wall needs ten attributed quotes from named businesses. Supply real ones and the band can be built. |

Two more notes on fidelity:

- **The 05 global-sourcing band is parked**, behind `SHOW_SOURCING` in `Index.tsx` — a
  flag rather than a deletion, so it stays typechecked and comes back in one edit. Its
  globe is CSS, not WebGL: the source drives a three.js canvas, which is a heavy
  dependency for one decorative element, so `components/dark/Globe.tsx` is a lit sphere
  with counter-rotating orbit rings. Same silhouette and motion, no 3D runtime.
- **The hero slideshow** cycles whatever `homeHero.slides` holds — 5s dwell, 2s
  cross-fade, matching the measured source timings. Reduced motion pins slide one.

The brand grid shows **logos on white plates**, not product photography. Brand marks are
drawn for light backgrounds — Vital Baby's is navy and vanishes on near-black — so the
plate is what makes a six-logo wall legible. That's `ShowcaseCard`'s `plate` prop.

## Editing content

Two files, and only two:

**`src/data/brands.ts`** — every brand card, detail page, footer link, filter, table row
and home brand card is generated from it. Each entry carries
`name`, `tagline`, `summary`, `story`, an optional `quote`, `origin`, `founded`,
`categories`, `facts`, `highlights`, brand `color`, `website`, and the image slots below.
The `categories` export at the bottom drives the territory lists.

**`src/data/site.ts`** — all page copy: home bands, about, contact, nav and footer. It
also flags every placeholder value still needing real ENP data with `⚠️`:

- The `500+ SKUs` stat
- Every year in `journey`

`SOCIAL` holds Instagram only, pointing at **@mibebe.lb** — Mibebe is ENP's
direct-to-consumer arm and that is the live audience-facing account, so it is deliberate,
not a placeholder. `DarkFooter` and `Contact` keep the full icon map, so adding a network
back is a one-line data change.

`PHONE` is a single constant used for the displayed number, the `tel:` link and the
`wa.me` link, because one number serves all three.

## Images

Image slots are explicit fields on each brand: `logo`, `cover` and a four-item `gallery`.

- Set a value to a path (e.g. `/brands/my-image.png`, resolved from `public/`) to show art.
- Set it to `null` to render a **labelled placeholder** — a gold-hatched box naming what
  belongs there. Nothing breaks, and it's obvious at a glance what art is still missing.

All images render through `src/components/Media.tsx`, which handles the placeholder
fallback, aspect ratio and object-fit.

Current placeholders awaiting artwork:

- **Baby Trend** — cover image + all 4 gallery slots
- **CAM** — logo + all 4 gallery slots
- **Vital Baby** — gallery slots 3 and 4
- **Huffy** — gallery slot 4
- **Headu** — gallery slots 2, 3 and 4

Drop new files into `public/brands/` and point the relevant field at them.

### The ENP mark

`public/brands/enp-logo.png` is a cleanly cut-out RGBA master, trimmed to the artwork's
alpha bounding box. Keep it trimmed: the supplied original centres the mark on a 1080²
canvas, and since the nav and hero size the logo by height (`h-9 w-auto`), that padding
renders the mark at a fraction of its box. The original opaque-white file is still at
`/lovable-uploads/e65fdc14-…png` and remains the `og:image`.

Nothing in the artwork lifts it off a dark background — there is no white outline around
the letters — and the mark's tagline ("Entertainment & Nursery Products") is dark navy,
which is low-contrast on black. The hero compensates with a white drop-shadow. A
light-on-dark logo variant would be better if one exists.

## Shared components

- `PageLayout` — the one layout: `.enp-dark` + `DarkNav` + `DarkFooter` + scroll reset + meta
- `PageHead` — header band for inner pages that have no hero photography
- `DarkHero` — full-bleed photo hero (About, Contact)
- `HomeHero` — the slideshow hero
- `SectionHead` + `MobileCta` — band header with the source's duplicated mobile CTA
- `ShowcaseCard` — linked image card, 4:3 with a CTA row or 16:9 without
- `BrandCard` — the richer portfolio card (origin, year, category pills)
- `CountUp` / `StatCard` — flat and boxed treatments of the same stat
- `Reveal` — scroll-triggered fade-up, respecting `prefers-reduced-motion`
- `Media` — image with placeholder fallback

## Forms

There is no backend. Both the contact form and the trade signup open the visitor's mail
client with the message pre-filled rather than pretending to POST somewhere. Both carry
the same `website` honeypot field — kept off-screen rather than `display:none`, because
some bots skip hidden fields and that's the whole point of the trap.

## Deployment

The site is hosted on **Netlify**, built from `main` (`npm run build` → `dist/`, pinned in
`netlify.toml`).

`public/_redirects` holds the SPA fallback (`/* → /index.html 200`). It is not optional:
without it every route other than `/` 404s on direct load and refresh, because the host
looks for a file that a client-side router is supposed to produce.

### Domains

| Domain | Role | Registrar | DNS |
| --- | --- | --- | --- |
| `enpbrands.com` | primary | Hostinger | Cloudflare |
| `enp-brands.com` | alias, 301s to primary | GoDaddy | Netlify DNS |

Netlify serves one **primary domain** and 301-redirects every other attached domain to it,
so the old→new redirect is a dashboard setting, not a redirect rule in this repo.

Keep `enp-brands.com` registered and attached. The redirect and the accumulated SEO both
depend on it, and its zone still carries live Hostinger MX records.

Mail for both domains is Hostinger. `enpbrands.com` publishes MX, SPF and DMARC at
Cloudflare; `enp-brands.com` has MX only.

## Note on brand content

Facts, taglines and quotes for each brand were taken from the brands' own websites and
official channels. Brand names, logos and trademarks are the property of their respective
owners.
