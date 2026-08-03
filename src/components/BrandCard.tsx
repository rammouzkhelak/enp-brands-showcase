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

const BrandCard: React.FC<BrandCardProps> = ({ brand, size = "default" }) => (
  <Link
    to={`/portfolio/${brand.slug}`}
    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
  >
    <div className="relative overflow-hidden">
      <Media
        src={brand.cover}
        alt={`${brand.name} products`}
        label={`${brand.name} image`}
        ratio={size === "large" ? "aspect-[16/10]" : "aspect-[4/3]"}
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
          <h3 className={`${size === "large" ? "text-3xl" : "text-2xl"} font-extrabold text-ink`}>
            {brand.name}
          </h3>
          <p className="mt-1 text-[13px] font-medium text-muted-ink">
            {brand.origin}
            {foundedYear(brand.founded) && ` · Since ${foundedYear(brand.founded)}`}
          </p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <p className="prose-body mt-4 flex-1">{brand.summary}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {brand.categories.slice(0, 3).map((c) => (
          <span key={c} className="pill">
            {c}
          </span>
        ))}
        {brand.categories.length > 3 && (
          <span className="pill">+{brand.categories.length - 3}</span>
        )}
      </div>
    </div>
  </Link>
);

export default BrandCard;
