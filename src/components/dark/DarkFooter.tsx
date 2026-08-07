import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { SOCIAL, footerColumns, footerCta } from "../../data/site";

/** Only Instagram is in `SOCIAL` today; the rest stay mapped so adding a
 *  network back is a one-line data change. */
const socialIcon = {
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube,
} as const;

/**
 * Dark footer cloned from the Artists & More footer: centred wordmark, social
 * row, hairline, 4-column link grid, gold CTA banner, bottom bar.
 */
const DarkFooter: React.FC = () => (
  <footer className="border-t border-white/[0.06] bg-[rgb(10,10,10)] px-6 pb-10 pt-20 sm:px-8 lg:px-20">
    <div className="mx-auto max-w-[1280px]">
      {/* Wordmark */}
      <div className="mb-10 flex justify-center">
        <Link to="/" aria-label="ENP Brands — home" className="text-center">
          <span className="block text-2xl font-bold uppercase tracking-[0.22em] text-white">
            ENP Brands
          </span>
          <span className="mt-1 block text-[10px] uppercase tracking-[0.42em] text-white/50">
            Entertainment &amp; Nursery Products
          </span>
        </Link>
      </div>

      {/* Social row */}
      <div className="mb-10 flex justify-center gap-6">
        {SOCIAL.map((s) => {
          const Icon = socialIcon[s.icon];
          return (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={s.name}
              className="text-white/70 transition-colors hover:text-white"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          );
        })}
      </div>

      <div className="h-px w-full bg-white/10" />

      {/* Link grid */}
      <div className="grid gap-8 pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {footerColumns.map((col) => (
          <div key={col.heading}>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[2px] text-[rgb(var(--d-accent))]">
              {col.heading}
            </h3>
            <ul>
              {col.links.map((link) => (
                <li key={link.label + link.to}>
                  <Link
                    to={link.to}
                    className="text-sm leading-[35px] text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Gold CTA banner */}
      <div
        className="mt-10 flex flex-col items-start gap-6 rounded-3xl border p-8 sm:flex-row sm:items-center sm:justify-between"
        style={{
          backgroundColor: "rgb(var(--d-accent) / 0.06)",
          borderColor: "rgb(var(--d-accent) / 0.25)",
        }}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[2px] text-[rgb(var(--d-accent))]">
            {footerCta.eyebrow}
          </p>
          <p className="mt-1.5 text-sm text-white/70">{footerCta.line}</p>
        </div>
        <Link to="/contact" className="d-btn-outline flex-shrink-0">
          {footerCta.button} &gt;
        </Link>
      </div>

      {/* Bottom bar */}
      <p className="mt-10 text-center text-xs uppercase tracking-[1px] text-white/40">
        © {new Date().getFullYear()} ENP Brands · All rights reserved
      </p>
    </div>
  </footer>
);

export default DarkFooter;
