import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Media from "../Media";

interface ShowcaseCardProps {
  title: string;
  body: string;
  /** `null` renders the labelled placeholder slot. */
  image: string | null;
  to: string;
  /** Brand cards use 4:3 with an EXPLORE row; the wide cards use 16:9 without. */
  ratio?: "4/3" | "16/9";
  cta?: string;
  /** Thin colour rule across the top of the image well. */
  accent?: string;
  /**
   * Renders the well as a light plate with the artwork contained rather than a
   * cropped photo. Brand logos are drawn for light backgrounds — Vital Baby's
   * navy mark is invisible on near-black — so a logo grid needs the plate.
   */
  plate?: boolean;
}

/**
 * The site's linked image card. One component covers both card bands: the
 * 4:3 brand grid and the 16:9 pair, which differ only in aspect ratio and
 * whether they carry a CTA row.
 *
 * Hover zooms the artwork 1.05 inside the fixed well over 500ms — the card
 * itself never moves, so a grid of them stays still.
 */
const ShowcaseCard: React.FC<ShowcaseCardProps> = ({
  title,
  body,
  image,
  to,
  ratio = "4/3",
  cta,
  accent,
  plate = false,
}) => (
  <Link
    to={to}
    className="group flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-[color:rgb(var(--d-accent)/0.4)]"
    style={{
      backgroundColor: "rgba(255, 255, 255, 0.03)",
      border: "1px solid rgba(255, 255, 255, 0.07)",
    }}
  >
    <div className="relative overflow-hidden">
      <Media
        src={image}
        alt={title}
        label={`${title} logo`}
        ratio={ratio === "4/3" ? "aspect-[4/3]" : "aspect-[16/9]"}
        contain={plate}
        surfaceClassName={plate ? "bg-white" : undefined}
        className="rounded-none border-0"
        imgClassName="transition-transform duration-500 group-hover:scale-105"
      />
      {accent && (
        <span
          className="absolute left-0 top-0 h-[3px] w-full"
          style={{ backgroundColor: accent }}
          aria-hidden
        />
      )}
    </div>

    <div className={`flex flex-1 flex-col ${ratio === "4/3" ? "p-5" : "p-6"}`}>
      <h3 className={`font-bold text-white ${ratio === "4/3" ? "text-lg" : "text-lg sm:text-xl"}`}>
        {title}
      </h3>
      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-white/60">{body}</p>

      {cta && (
        <span className="mt-auto flex items-center gap-1 pt-4 text-[11px] font-bold uppercase tracking-[1.5px] text-white transition-colors group-hover:text-[rgb(var(--d-accent))]">
          {cta} <ChevronRight className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  </Link>
);

export default ShowcaseCard;
