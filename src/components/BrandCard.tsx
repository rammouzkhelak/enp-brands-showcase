import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Media from "./Media";
import type { Brand } from "../data/brands";

interface BrandCardProps {
  brand: Brand;
  /** Larger treatment for featured positions in the grid. */
  size?: "default" | "large";
}

/** Pulls a four-digit year out of the `founded` string, if there is one. */
export const foundedYear = (founded: string) => founded.match(/\b(1[89]\d{2}|20\d{2})\b/)?.[0];

/**
 * Portfolio card — the richer sibling of `dark/ShowcaseCard`, carrying origin,
 * founding year and category pills as well as the logo and summary.
 *
 * The well shows the brand's logo on a white plate, not lifestyle photography:
 * the portfolio is a list of who we carry, and a mark identifies a brand faster
 * than a stock photo of a product in use. Plate because the marks are drawn for
 * light backgrounds — Vital Baby's navy one is invisible on near-black.
 *
 * The brand's own accent colour sits as a rule across the top of that well; it
 * is the one place on the site where a non-accent colour appears, and it is
 * what keeps six cards from reading as identical.
 */
const BrandCard: React.FC<BrandCardProps> = ({ brand, size = "default" }) => (
  <Link
    to={`/portfolio/${brand.slug}`}
    className="d-card group relative flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1 hover:border-[color:rgb(var(--d-accent)/0.4)]"
  >
    <div className="relative overflow-hidden">
      <Media
        src={brand.logo}
        alt={`${brand.name} logo`}
        label={`${brand.name} logo`}
        ratio={size === "large" ? "aspect-[16/10]" : "aspect-[4/3]"}
        contain
        surfaceClassName="bg-white"
        className="rounded-none border-0"
        imgClassName="transition-transform duration-700 group-hover:scale-[1.06]"
      />
      <span
        className="absolute left-0 top-0 h-1 w-full"
        style={{ backgroundColor: brand.color }}
        aria-hidden
      />
    </div>

    <div className="flex flex-1 flex-col p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className={`${size === "large" ? "text-3xl" : "text-2xl"} font-bold text-white`}>
            {brand.name}
          </h3>
          <p className="mt-1 text-[13px] font-medium text-white/45">
            {brand.origin}
            {foundedYear(brand.founded) && ` · Since ${foundedYear(brand.founded)}`}
          </p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 group-hover:border-[rgb(var(--d-accent))] group-hover:text-[rgb(var(--d-accent))]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-white/60">{brand.summary}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {brand.categories.slice(0, 3).map((c) => (
          <span key={c} className="d-pill text-xs">
            {c}
          </span>
        ))}
        {brand.categories.length > 3 && (
          <span className="d-pill text-xs">+{brand.categories.length - 3}</span>
        )}
      </div>
    </div>
  </Link>
);

export default BrandCard;
