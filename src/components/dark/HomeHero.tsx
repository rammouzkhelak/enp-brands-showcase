import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { LOGO, homeHero } from "../../data/site";

/** Source timings, measured: 5s dwell per slide, 2s cross-fade. */
const INTERVAL = 5000;

/**
 * Home hero — a full-bleed cross-fade slideshow behind the ENP mark.
 *
 * Every slide is a stacked `absolute inset-0` layer and only opacity animates,
 * so the browser never re-lays-out mid-transition. One layer is opaque at a
 * time and the index wraps, matching the source's sequential 0→n cycle.
 *
 * Reduced motion pins it to the first slide rather than cycling.
 */
const HomeHero: React.FC = () => {
  const { slides, headline, subhead, buttons, awards, badge } = homeHero;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      INTERVAL
    );
    return () => window.clearInterval(id);
  }, [slides.length]);

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-[60px]">
      {/* Slideshow layers */}
      <div className="absolute inset-0" aria-hidden>
        {slides.map((src, i) => (
          <div
            key={src}
            // The 2s duration is inline rather than an arbitrary Tailwind
            // duration utility: Tailwind reads that value as ambiguous
            // (transition vs animation) and may not emit it.
            className="absolute inset-0 transition-opacity ease-in-out"
            style={{ opacity: i === active ? 1 : 0, transitionDuration: "2000ms" }}
          >
            <img
              src={src}
              alt=""
              className="h-full w-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* Gold wash */}
      <div
        className="animate-gradient-morph pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(0,0,0,0.88), rgba(200,150,62,0.12) 25%, rgba(0,0,0,0.78) 50%, rgba(212,169,84,0.08) 75%, rgba(0,0,0,0.85))",
        }}
      />

      {/* Vignette so the type always clears the photo */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.8) 70%, rgba(0,0,0,0.94) 100%)",
        }}
      />

      <div className="d-shell relative py-20 text-center">
        {/* The mark's tagline is dark blue, so it needs a lift off the photo. */}
        <img
          src={LOGO}
          alt="ENP Brands"
          className="mx-auto mb-10 w-[220px] max-w-[60vw] sm:w-[260px]"
          style={{ filter: "drop-shadow(0 1px 6px rgba(255,255,255,0.28))" }}
          loading="eager"
        />

        <h1 className="d-h1 d-h1-long mb-6">
          {headline.map((line, i) => (
            <span
              key={line}
              className={i === headline.length - 1 ? "d-h1-fill block" : "block text-white"}
            >
              {line}
            </span>
          ))}
        </h1>

        <p className="d-lede mx-auto mb-10 max-w-3xl">{subhead}</p>

        <div className="flex flex-wrap justify-center gap-4">
          {buttons.map((button) => (
            <Link
              key={button.label}
              to={button.to}
              className={button.variant === "solid" ? "d-btn-solid" : "d-btn-outline"}
            >
              {button.label}
              {button.variant === "solid" && <ArrowRight className="h-4 w-4" />}
            </Link>
          ))}
        </div>

        {/* Pipe-separated award strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/60">
          {awards.map((item, i) => (
            <span key={item} className="inline-flex items-center gap-5">
              {item}
              {i < awards.length - 1 && (
                <span className="text-white/25" aria-hidden>
                  |
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Badge */}
        <div
          className="mx-auto mt-8 inline-flex items-center gap-3 rounded-full px-5 py-3"
          style={{
            backgroundColor: "rgba(200, 150, 62, 0.07)",
            border: "1px solid rgba(200, 150, 62, 0.2)",
          }}
        >
          <ShieldCheck className="h-5 w-5 flex-shrink-0 text-[rgb(200,150,62)]" />
          <span className="text-left">
            <span className="block text-[9px] font-semibold uppercase tracking-[2px] text-white/45">
              {badge.eyebrow}
            </span>
            <span className="block text-sm font-bold text-white">{badge.value}</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
