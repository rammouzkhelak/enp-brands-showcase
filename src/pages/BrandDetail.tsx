import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import PageLayout from "../components/PageLayout";
import Reveal from "../components/Reveal";
import Media from "../components/Media";
import { brands, getBrand } from "../data/brands";

const BrandDetail: React.FC = () => {
  const { slug } = useParams();
  const brand = getBrand(slug);

  if (!brand) return <Navigate to="/portfolio" replace />;

  const index = brands.findIndex((b) => b.slug === brand.slug);
  const next = brands[(index + 1) % brands.length];
  const onColor = brand.colorIsLight ? "#0B1220" : "#FFFFFF";

  return (
    <PageLayout
      title={`${brand.name} — ENP Brands`}
      description={`${brand.name}: ${brand.summary}`}
    >
      {/* ------------------------------------------------------------ Page head */}
      <section className="relative overflow-hidden pt-[60px]">
        {/* The wash picks up the brand's own colour rather than the site gold —
            each detail page should feel like the brand it belongs to. */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-30"
          aria-hidden
          style={{
            backgroundImage: `radial-gradient(ellipse 900px 420px at 50% 0%, ${brand.color} 0%, rgba(0,0,0,0) 70%)`,
          }}
        />

        <div className="d-shell relative py-10 md:py-14">
          <Reveal>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-white/50 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> All brands
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <div>
              <Reveal>
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ backgroundColor: brand.color, color: onColor }}
                >
                  {brand.origin}
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="d-h1 d-h1-sentence mt-5 text-white">{brand.fullName ?? brand.name}</h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-4 text-xl font-bold text-[rgb(200,150,62)] sm:text-2xl">
                  {brand.tagline}
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="d-lede mt-6 max-w-xl">{brand.summary}</p>
              </Reveal>
              <Reveal delay={260}>
                <a
                  href={brand.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-btn-solid mt-8"
                >
                  Visit {brand.name} <ArrowUpRight className="h-4 w-4" />
                </a>
              </Reveal>
            </div>

            <Reveal delay={160}>
              {/* Brand logos are drawn for light backgrounds, so a real logo
                  gets a white plate to sit on. A missing one must not — the
                  plate would paint over the placeholder's hatch. */}
              <Media
                src={brand.logo}
                alt={`${brand.name} logo`}
                label={`${brand.name} logo`}
                ratio="aspect-[16/7]"
                contain
                className={brand.logo ? "border border-white/10 bg-white" : ""}
                loading="eager"
              />
            </Reveal>
          </div>
        </div>

        {/* Fact strip. Not `StatCard` — a fact value can be a sentence
            ("Meets & exceeds US standards"), which that card's 36px figure type
            would break. Label above, value below, sized for prose. */}
        <div className="d-shell relative pb-16">
          <div className="grid gap-6 sm:grid-cols-3">
            {brand.facts.map((fact, i) => (
              <Reveal key={fact.label} delay={i * 70}>
                <div className="d-card h-full rounded-2xl p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[rgb(200,150,62)]">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-xl font-bold leading-snug text-white">{fact.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Cover */}
      <section>
        <div className="d-shell">
          <Reveal>
            <Media
              src={brand.cover}
              alt={`${brand.name} products in use`}
              label={`${brand.name} hero image`}
              ratio="aspect-[16/9] md:aspect-[21/9]"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Story */}
      <section className="py-20 md:py-28">
        <div className="d-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="d-eyebrow">The brand</p>
            <h2 className="d-h2 mt-4 text-white">Background</h2>
            <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
              <div className="flex justify-between gap-6">
                <dt className="text-white/45">Origin</dt>
                <dd className="text-right font-medium text-white">{brand.origin}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-white/45">Established</dt>
                <dd className="text-right font-medium text-white">{brand.founded}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-white/45">Website</dt>
                <dd className="text-right">
                  <a
                    href={brand.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[rgb(200,150,62)] transition-opacity hover:opacity-80"
                  >
                    {new URL(brand.website).hostname.replace(/^www\./, "")}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={120} className="space-y-5">
            {brand.story.map((para) => (
              <p key={para.slice(0, 32)} className="d-body">
                {para}
              </p>
            ))}

            {brand.quote && (
              <figure
                className="mt-10 rounded-2xl border-l-4 p-7"
                style={{
                  borderColor: brand.color,
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                }}
              >
                <Quote className="h-5 w-5" style={{ color: brand.color }} />
                <blockquote className="mt-4 text-lg font-bold leading-snug text-white sm:text-xl">
                  &ldquo;{brand.quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-[13px] font-medium text-white/45">
                  — {brand.quote.source}
                </figcaption>
              </figure>
            )}
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- Highlights */}
      <section className="border-t border-white/[0.06] py-20 md:py-28">
        <div className="d-shell">
          <Reveal>
            <p className="d-eyebrow">Signature</p>
            <h2 className="d-h2 mt-4 max-w-2xl text-white">What {brand.name} is known for.</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {brand.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 80}>
                <div className="d-card h-full rounded-2xl p-8">
                  <span
                    className="block h-1 w-9 rounded-full"
                    style={{ backgroundColor: brand.color }}
                    aria-hidden
                  />
                  <h3 className="mt-5 text-lg font-bold text-white">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{h.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Categories */}
      <section className="py-20 md:py-28">
        <div className="d-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="d-eyebrow">Range</p>
            <h2 className="d-h2 mt-4 text-white">Product territories</h2>
          </Reveal>
          <Reveal delay={100}>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {brand.categories.map((c) => (
                <li
                  key={c}
                  className="bg-[rgb(10,10,10)] px-6 py-5 text-sm font-medium text-white/80"
                >
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- Gallery */}
      <section className="pb-20 md:pb-28">
        <div className="d-shell">
          <Reveal>
            <p className="d-eyebrow">Gallery</p>
            <h2 className="d-h2 mt-4 text-white">In the wild</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {brand.gallery.map((src, i) => (
              <Reveal key={`${brand.slug}-shot-${i}`} delay={i * 70}>
                <Media
                  src={src}
                  alt={`${brand.name} imagery ${i + 1}`}
                  label={`${brand.name} image ${i + 1}`}
                  ratio="aspect-[4/5]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Next / CTA */}
      <section className="pb-24 pt-4">
        <div className="d-shell">
          <div
            className="grid gap-10 rounded-2xl px-8 py-12 md:grid-cols-2 md:items-center md:px-12"
            style={{
              backgroundColor: "rgba(200, 150, 62, 0.06)",
              border: "1px solid rgba(200, 150, 62, 0.25)",
            }}
          >
            <Reveal>
              <h2 className="d-h2-sm text-white">Interested in stocking {brand.name}?</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
                Request the current catalogue, pricing and availability for the {brand.name} range.
              </p>
              <Link to="/contact" className="d-btn-solid mt-8">
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={120} className="md:justify-self-end md:text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
                Next brand
              </p>
              <Link
                to={`/portfolio/${next.slug}`}
                className="group mt-4 inline-flex items-center gap-3 text-3xl font-bold text-white transition-colors hover:text-[rgb(200,150,62)] sm:text-4xl"
              >
                {next.name}
                <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default BrandDetail;
