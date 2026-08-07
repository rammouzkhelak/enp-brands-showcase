import React from "react";
import Reveal from "../Reveal";

interface PageHeadProps {
  eyebrow: string;
  headline: string;
  lede?: string;
  children?: React.ReactNode;
}

/**
 * Header band for the inner pages.
 *
 * The About and Contact heroes are full-bleed photo heroes (`DarkHero`); the
 * portfolio pages have no hero photography, so they get this instead: the same
 * type stack over a gold radial wash, sized to clear the fixed nav.
 */
const PageHead: React.FC<PageHeadProps> = ({ eyebrow, headline, lede, children }) => (
  <section className="relative overflow-hidden pt-[60px]">
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
      aria-hidden
      style={{
        backgroundImage:
          "radial-gradient(ellipse 900px 420px at 50% 0%, rgb(var(--d-accent) / 0.13) 0%, rgba(0,0,0,0) 70%)",
      }}
    />

    <div className="d-shell relative py-16 md:py-24">
      <Reveal>
        <p className="d-eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={80}>
        <h1 className="d-h1 d-h1-sentence mt-5 max-w-4xl">
          <span className="d-h1-fill">{headline}</span>
        </h1>
      </Reveal>
      {lede && (
        <Reveal delay={160}>
          <p className="d-lede mt-7 max-w-2xl">{lede}</p>
        </Reveal>
      )}
      {children}
    </div>
  </section>
);

export default PageHead;
