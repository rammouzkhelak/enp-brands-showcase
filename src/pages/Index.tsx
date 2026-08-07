import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Sparkles, Store, Truck } from "lucide-react";
import PageLayout from "../components/PageLayout";
import Reveal from "../components/Reveal";
import HomeHero from "../components/dark/HomeHero";
import SectionHead, { MobileCta } from "../components/dark/SectionHead";
import ShowcaseCard from "../components/dark/ShowcaseCard";
import CountUp from "../components/dark/CountUp";
import Globe from "../components/dark/Globe";
import TradeSignup from "../components/dark/TradeSignup";
import { brands } from "../data/brands";
import {
  capabilities,
  homeBrands,
  homeCta,
  homeNumbers,
  homeStory,
  sourcing,
  stats,
  workingWithUs,
} from "../data/site";

const capabilityIcons = {
  store: Store,
  truck: Truck,
  sparkles: Sparkles,
  shield: ShieldCheck,
} as const;

/** The global-sourcing band (globe + origin chips) is parked, not deleted. */
const SHOW_SOURCING = false;

/**
 * Home — dark/gold build of the Artists & More home bundle, mapped onto ENP.
 *
 * Band order follows the source's document order, with three substitutions
 * where ENP has no equivalent content:
 *   06 Latest News   → What We Do (a distributor's capabilities)
 *   07 Our Channel   → Working With Us (the two retailer paths)
 *   08 Testimonials  → omitted. The source wall needs ten attributed quotes
 *                      from named businesses; inventing those is not an option,
 *                      so the band waits for real ones.
 *
 * The 05 globe is CSS rather than WebGL — see `components/dark/Globe.tsx`.
 */
const Index: React.FC = () => (
  <PageLayout
    title="ENP Brands — Entertainment & Nursery Products"
    description="ENP Brands imports and distributes six international family and children's brands — Infantino, Vital Baby, Huffy, CAM, Baby Trend and Headu. Trade supply, marketing and after-sales."
  >
    {/* ------------------------------------------------------------- 01 Hero */}
    <HomeHero />

    {/* -------------------------------------------------- 02 Numbers that speak */}
    <section className="relative overflow-hidden py-16">
      {/* Single centred ellipse glow, as in the source */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[600px] max-w-full -translate-x-1/2 -translate-y-1/2"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse, rgb(var(--d-accent) / 0.07) 0%, rgba(0,0,0,0) 70%)",
        }}
      />

      <div className="d-shell relative">
        <div className="mb-12 text-center">
          <Reveal>
            <h2 className="d-h2 text-white">
              {homeNumbers.headline[0]}{" "}
              <span className="d-h1-fill">{homeNumbers.headline[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/55">
              {homeNumbers.subhead}
            </p>
          </Reveal>
        </div>

        {/* 2-up on mobile, 3-up at 640, one row only from 1024 — never squeezed */}
        <div className="grid grid-cols-2 justify-items-center gap-x-10 gap-y-12 sm:grid-cols-3 sm:gap-x-12 lg:grid-cols-5">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={(i % 5) * 60}>
              <CountUp {...stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* ------------------------------------------------------- 03 The brands */}
    <section className="py-20 md:py-28">
      <div className="d-shell">
        <SectionHead heading={homeBrands.heading} sub={homeBrands.sub} cta={homeBrands.cta} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand, i) => (
            <Reveal key={brand.slug} delay={(i % 3) * 80}>
              <ShowcaseCard
                title={brand.name}
                body={brand.summary}
                image={brand.logo}
                plate
                to={`/portfolio/${brand.slug}`}
                accent={brand.color}
                cta="Explore"
              />
            </Reveal>
          ))}
        </div>

        <MobileCta cta={homeBrands.cta} />
      </div>
    </section>

    {/* --------------------------------------------------------- 04 Our story */}
    <section className="py-20 md:py-28">
      <div className="d-shell">
        <SectionHead heading={homeStory.heading} sub={homeStory.sub} />

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <img
                src={homeStory.image}
                alt="ENP Brands product range"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-[10px] uppercase tracking-[2px] text-white/40">
              {homeStory.eyebrow}
            </p>
            {/* The band title is an h2 and rendered small; this content title is
                an h3 and rendered larger. That inversion is the source's pattern. */}
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.8px] text-white sm:text-[36px]">
              {homeStory.title}
            </h3>
            <p className="d-body mt-5">{homeStory.body}</p>
            <Link to={homeStory.cta.to} className="d-btn-outline mt-8">
              {homeStory.cta.label}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>

    {/* ---------------------------------------------------- 05 Global sourcing */}
    {/* Hidden for now. Kept behind a flag rather than deleted so it stays
        typechecked and can be switched back on in one edit. */}
    {SHOW_SOURCING && (
    <section className="py-16">
      <div className="d-shell text-center">
        <Reveal>
          <p className="d-eyebrow">{sourcing.eyebrow}</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="d-h2 mt-4 text-white">{sourcing.heading}</h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-3 max-w-2xl text-base text-white/55">{sourcing.sub}</p>
        </Reveal>

        <Reveal delay={200} className="mt-12">
          <Globe />
        </Reveal>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {sourcing.origins.map((origin, i) => (
            <Reveal key={origin.brand} delay={(i % 6) * 60}>
              <span className="d-pill gap-2">
                <span className="font-semibold text-white/90">{origin.brand}</span>
                <span className="text-white/35" aria-hidden>
                  ·
                </span>
                <span>{origin.place}</span>
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <Link
            to={sourcing.cta.to}
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-[rgb(var(--d-accent))] transition-opacity hover:opacity-80"
          >
            {sourcing.cta.label} &rarr;
          </Link>
        </Reveal>
      </div>
    </section>
    )}

    {/* -------------------------------------------------------- 06 What we do */}
    <section className="py-20 md:py-28">
      <div className="d-shell">
        <SectionHead heading={capabilities.heading} sub={capabilities.sub} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.items.map((item, i) => {
            const Icon = capabilityIcons[item.icon];
            return (
              <Reveal key={item.title} delay={(i % 4) * 80}>
                <div className="d-card h-full rounded-2xl p-6">
                  <span
                    className="mb-5 flex h-11 w-11 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "rgb(var(--d-accent) / 0.1)",
                      border: "1px solid rgb(var(--d-accent) / 0.2)",
                    }}
                  >
                    <Icon className="h-5 w-5 text-[rgb(var(--d-accent))]" />
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{item.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    {/* --------------------------------------------------- 07 Working with us */}
    <section className="py-20 md:py-28">
      <div className="d-shell">
        <SectionHead
          heading={workingWithUs.heading}
          sub={workingWithUs.sub}
          cta={workingWithUs.cta}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {workingWithUs.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 100}>
              <ShowcaseCard
                title={card.title}
                body={card.body}
                image={card.image}
                to={card.to}
                ratio="16/9"
              />
            </Reveal>
          ))}
        </div>

        <MobileCta cta={workingWithUs.cta} />
      </div>
    </section>

    {/* ------------------------------------------------------ 09 Trade updates */}
    <TradeSignup />

    {/* ---------------------------------------------------------- 10 Final CTA */}
    {/* Asymmetric padding is deliberate — the panel hugs the band above it and
        leaves a large gap before the footer. */}
    <section className="pb-24 pt-4">
      <div className="d-shell">
        <Reveal>
          <div
            className="rounded-2xl px-6 py-10 text-center sm:py-12"
            style={{
              backgroundColor: "rgb(var(--d-accent) / 0.06)",
              border: "1px solid rgb(var(--d-accent) / 0.25)",
            }}
          >
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{homeCta.heading}</h2>
            <p className="mx-auto mb-6 mt-2 max-w-xl text-white/60">{homeCta.sub}</p>
            <Link to={homeCta.button.to} className="d-btn-outline">
              {homeCta.button.label}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  </PageLayout>
);

export default Index;
