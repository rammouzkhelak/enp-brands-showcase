# ENP Brands — company website

Corporate portfolio site for **ENP Brands** (Entertainment & Nursery Products), the
distributor behind six international family and children's brands.

Not a shop — this is a company/portfolio site: who we are, what we do, and which brands
we represent.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · shadcn/ui · React Router

```sh
npm i          # install
npm run dev    # local dev server
npm run build  # production build to dist/
npm run lint
```

## Pages

| Route                | File                      | Purpose                                     |
| -------------------- | ------------------------- | ------------------------------------------- |
| `/`                  | `src/pages/Index.tsx`     | Home — hero, capabilities, brand grid, CTA  |
| `/about`             | `src/pages/About.tsx`     | Story, what we look for, what we offer      |
| `/portfolio`         | `src/pages/Portfolio.tsx` | Filterable brand grid + summary table       |
| `/portfolio/:slug`   | `src/pages/BrandDetail.tsx` | Full page per brand                       |
| `/contact`           | `src/pages/Contact.tsx`   | Enquiry form (mailto) + company details     |

## Editing brand content

**`src/data/brands.ts` is the single source of truth.** Every brand card, detail page,
footer link, nav entry, filter and table row is generated from it. To add, remove or
reword a brand, edit that file only — nothing else needs touching.

Each brand entry carries: `name`, `tagline`, `summary`, `story` paragraphs, an optional
pull `quote`, `origin`, `founded`, `categories`, `facts`, `highlights`, brand `color`,
`website`, and the image slots below.

The `categories` export at the bottom of the same file drives the "territories" section
on the home page and the portfolio filters.

## Images

Image slots are explicit fields on each brand: `logo`, `cover` and a four-item `gallery`.

- Set a value to a path (e.g. `/brands/my-image.png`, resolved from `public/`) to show art.
- Set it to `null` to render a **labelled placeholder** — a hatched box naming what belongs
  there. Nothing breaks, and it's obvious at a glance what art is still missing.

All images render through `src/components/Media.tsx`, which handles the placeholder
fallback, aspect ratio and object-fit.

Current placeholders awaiting artwork:

- **Baby Trend** — cover image + all 4 gallery slots
- **CAM** — logo + all 4 gallery slots
- **Vital Baby** — gallery slots 3 and 4
- **Huffy** — gallery slot 4
- **Headu** — gallery slots 2, 3 and 4

Drop new files into `public/brands/` and point the relevant field at them.

Existing photography lives in `public/lovable-uploads/`. `src/assets/` still holds a few
unused images from the previous version of the site — kept in case they're wanted, safe
to delete otherwise.

## Design system

Colour, type and component tokens live in `src/index.css` (`:root`) and are exposed to
Tailwind in `tailwind.config.ts`. Palette is ink/paper/mist/sand with an ENP blue and
pink sampled from the ENP mark. Headings use Plus Jakarta Sans, body uses Inter.

Reusable classes: `.shell`, `.section`, `.display-*`, `.lede`, `.prose-body`, `.eyebrow`,
`.btn-*`, `.pill`, `.card-surface`.

## Shared components

- `PageLayout` — nav + footer + scroll reset + per-page `<title>`/meta
- `Navbar` — sticky desktop nav, mobile drawer
- `Reveal` — scroll-triggered fade-up (respects `prefers-reduced-motion`; anything already
  on screen at mount reveals immediately)
- `Media` — image with placeholder fallback
- `BrandCard` — portfolio card
- `Logo` — ENP wordmark, light and inverted

## Note on brand content

Facts, taglines and quotes for each brand were taken from the brands' own websites and
official channels. Brand names, logos and trademarks are the property of their respective
owners.
