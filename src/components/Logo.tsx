import React from "react";
import { Link } from "react-router-dom";

interface LogoProps {
  /** Renders light-on-dark when true. */
  inverted?: boolean;
  className?: string;
  /** Set false to render as plain markup rather than a link home. */
  asLink?: boolean;
}

/**
 * ENP wordmark. The uploaded logo art is a light-background PNG, so the
 * inverted variant uses type instead of the image.
 */
const Logo: React.FC<LogoProps> = ({ inverted = false, className = "", asLink = true }) => {
  const content = (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span
        className={`font-display text-[19px] font-extrabold uppercase tracking-[0.16em] ${
          inverted ? "text-white" : "text-ink"
        }`}
      >
        ENP
      </span>
      <span
        className={`font-display text-[19px] font-light uppercase tracking-[0.16em] ${
          inverted ? "text-white/70" : "text-muted-ink"
        }`}
      >
        Brands
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link to="/" aria-label="ENP Brands — home" className="transition-opacity hover:opacity-70">
      {content}
    </Link>
  );
};

export default Logo;
