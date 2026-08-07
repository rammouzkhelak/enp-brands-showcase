import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface DarkHeroProps {
  eyebrow: string;
  /** Each entry renders on its own line, exactly as the source headline does. */
  headline: string[];
  subhead: string;
  cta: { label: string; to: string };
  trustBar: string[];
  image: string;
  /** About uses min-h-[85vh]; contact uses min-h-[60vh]. */
  tall?: boolean;
}

/**
 * Shared hero for both dark pages — one flexible component covers About and
 * Contact, which differ only in copy and box height (765px vs 540px at 1440).
 *
 * Structure: full-bleed ken-burns photo → drifting gold gradient scrim →
 * vignette → centred content.
 */
const DarkHero: React.FC<DarkHeroProps> = ({
  eyebrow,
  headline,
  subhead,
  cta,
  trustBar,
  image,
  tall = false,
}) => {
  const isAnchor = cta.to.startsWith("#");

  return (
    <section
      className={`relative flex flex-col justify-center overflow-hidden pt-[72px] ${
        tall ? "min-h-[85vh]" : "min-h-[60vh]"
      }`}
    >
      {/* Photo */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt=""
          aria-hidden
          className="animate-ken-burns h-full w-full object-cover"
        />
      </div>

      {/* Gold gradient wash */}
      <div
        className="animate-gradient-morph pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(0,0,0,0.85), rgb(var(--d-accent) / 0.12) 25%, rgba(0,0,0,0.75) 50%, rgb(var(--d-accent-alt) / 0.08) 75%, rgba(0,0,0,0.8))",
        }}
      />

      {/* Vignette so the type always clears the photo */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      <div className="d-shell relative py-16 text-center">
        <p className="d-eyebrow mb-4">{eyebrow}</p>

        <h1 className="d-h1 mb-4">
          {headline.map((line) => (
            <span key={line} className="d-h1-fill block">
              {line}
            </span>
          ))}
        </h1>

        <p className="d-lede mx-auto mb-10 max-w-3xl">{subhead}</p>

        {isAnchor ? (
          <a href={cta.to} className="d-btn-outline">
            {cta.label} <ArrowRight className="h-4 w-4" />
          </a>
        ) : (
          <Link to={cta.to} className="d-btn-outline">
            {cta.label} <ArrowRight className="h-4 w-4" />
          </Link>
        )}

        {/* Pipe-separated trust bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/60">
          {trustBar.map((item, i) => (
            <span key={item} className="inline-flex items-center gap-5">
              {item}
              {i < trustBar.length - 1 && (
                <span className="text-white/25" aria-hidden>
                  |
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DarkHero;
