import React from "react";
import { ImageIcon } from "lucide-react";

interface MediaProps {
  /** Pass null to render a labelled placeholder slot. */
  src?: string | null;
  alt: string;
  /** Text shown inside the placeholder so it's obvious what belongs here. */
  label?: string;
  /** Tailwind aspect utility, e.g. "aspect-[4/3]". */
  ratio?: string;
  className?: string;
  imgClassName?: string;
  /** Applies object-contain with padding — for logos on light panels. */
  contain?: boolean;
  /**
   * Background behind the image. It is its own prop rather than something you
   * pass through `className`, because two `bg-*` utilities on one element are
   * resolved by stylesheet order, not class order — a plate passed in via
   * `className` silently loses to the default.
   */
  surfaceClassName?: string;
  loading?: "lazy" | "eager";
}

/**
 * Every image on the site goes through here so that missing artwork degrades
 * into an obvious, on-brand slot instead of a broken image.
 */
const Media: React.FC<MediaProps> = ({
  src,
  alt,
  label,
  ratio = "aspect-[4/3]",
  className = "",
  imgClassName = "",
  contain = false,
  surfaceClassName = "bg-white/[0.04]",
  loading = "lazy",
}) => {
  if (!src) {
    return (
      <div
        className={`placeholder-hatch relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] ${ratio} ${className}`}
        role="img"
        aria-label={`${alt} — image placeholder`}
      >
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-[rgb(var(--d-accent))]">
            <ImageIcon className="h-4 w-4" />
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
            {label ?? alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl ${surfaceClassName} ${ratio} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`h-full w-full ${contain ? "object-contain p-6" : "object-cover"} ${imgClassName}`}
      />
    </div>
  );
};

export default Media;
