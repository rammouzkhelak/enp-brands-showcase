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
      <section className="bg-sand pt-[72px]">
        <div className="shell py-10 md:py-14">
          <Reveal>
            <Link to="/portfolio" className="btn-quiet text-[13px] text-muted-ink">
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
                <h1 className="display-lg mt-5 text-ink">{brand.fullName ?? brand.name}</h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-4 font-display text-xl font-bold text-brand sm:text-2xl">
                  {brand.tagline}
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="lede mt-6 max-w-xl">{brand.summary}</p>
              </Reveal>
              <Reveal delay={260}>
                <a
                  href={brand.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-8"
                >
                  Visit {brand.name} <ArrowUpRight className="h-4 w-4" />
                </a>
              </Reveal>
            </div>

            <Reveal delay={160}>
              <Media
                src={brand.logo}
                alt={`${brand.name} logo`}
                label={`${brand.name} logo`}
                ratio="aspect-[16/7]"
                contain
                className="border border-line bg-paper"
                loading="eager"
              />
            </Reveal>
          </div>
        </div>

        {/* Fact strip */}
        <div className="border-t border-line bg-paper">
          <div className="shell grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {brand.facts.map((fact, i) => (
              <Reveal key={fact.label} delay={i * 70} className="px-1 py-6 sm:px-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-ink">
                  {fact.label}
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold text-ink">{fact.value}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Cover */}
      <section className="section-tight pb-0">
        <div className="shell">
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
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">The brand</p>
            <h2 className="display-md mt-4 text-ink">Background</h2>
            <dl className="mt-8 space-y-4 border-t border-line pt-6 text-sm">
              <div className="flex justify-between gap-6">
                <dt className="text-muted-ink">Origin</dt>
                <dd className="text-right font-medium text-ink">{brand.origin}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-muted-ink">Established</dt>
                <dd className="text-right font-medium text-ink">{brand.founded}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-muted-ink">Website</dt>
                <dd className="text-right">
                  <a
                    href={brand.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline font-medium text-brand"
                  >
                    {new URL(brand.website).hostname.replace(/^www\./, "")}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={120} className="space-y-5">
            {brand.story.map((para) => (
              <p key={para.slice(0, 32)} className="prose-body text-base">
                {para}
              </p>
            ))}

            {brand.quote && (
              <figure
                className="mt-10 rounded-2xl border-l-4 bg-mist p-7"
                style={{ borderColor: brand.color }}
              >
                <Quote className="h-5 w-5" style={{ color: brand.color }} />
                <blockquote className="mt-4 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                  “{brand.quote.text}”
                </blockquote>
                <figcaption className="mt-4 text-[13px] font-medium text-muted-ink">
                  — {brand.quote.source}
                </figcaption>
              </figure>
            )}
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- Highlights */}
      <section className="section-tight bg-mist">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Signature</p>
            <h2 className="display-md mt-4 max-w-2xl text-ink">
              What {brand.name} is known for.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {brand.highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 80} className="card-surface h-full p-8">
                <span
                  className="block h-1 w-9 rounded-full"
                  style={{ backgroundColor: brand.color }}
                  aria-hidden
                />
                <h3 className="mt-5 text-lg font-bold text-ink">{h.title}</h3>
                <p className="prose-body mt-3">{h.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Categories */}
      <section className="section-tight">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Range</p>
            <h2 className="display-md mt-4 text-ink">Product territories</h2>
          </Reveal>
          <Reveal delay={100}>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {brand.categories.map((c) => (
                <li key={c} className="bg-paper px-6 py-5 text-sm font-medium text-ink">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- Gallery */}
      <section className="section-tight pt-0">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Gallery</p>
            <h2 className="display-md mt-4 text-ink">In the wild</h2>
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
      <section className="section-tight bg-ink">
        <div className="shell grid gap-10 md:grid-cols-2 md:items-center">
          <Reveal>
            <h2 className="display-md text-white">
              Interested in stocking {brand.name}?
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
              Request the current catalogue, pricing and availability for the {brand.name} range.
            </p>
            <Link to="/contact" className="btn mt-8 rounded-full bg-white px-7 text-ink hover:bg-white/85">
              Get in touch <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={120} className="md:justify-self-end md:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Next brand
            </p>
            <Link
              to={`/portfolio/${next.slug}`}
              className="group mt-4 inline-flex items-center gap-3 font-display text-3xl font-extrabold text-white transition-colors hover:text-white/70 sm:text-4xl"
            >
              {next.name}
              <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  );
};

export default BrandDetail;
