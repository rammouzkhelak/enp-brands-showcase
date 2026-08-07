import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, Sparkles, Zap } from "lucide-react";
import PageLayout from "../components/PageLayout";
import DarkHero from "../components/dark/DarkHero";
import RuledEyebrow from "../components/dark/RuledEyebrow";
import StatCard from "../components/dark/StatCard";
import CoreValues from "../components/dark/CoreValues";
import Journey from "../components/dark/Journey";
import Reveal from "../components/Reveal";
import { aboutCta, aboutHero, purposePanels, stats, whoWeAre } from "../data/site";

const panelIcons = { zap: Zap, eye: Eye } as const;

/**
 * About — dark/gold clone of the Artists & More /about page.
 *
 * Section order follows the source's true scroll order (which is not the same
 * as the extraction folder numbering):
 *   hero → by the numbers → who we are → mission/vision → core values →
 *   our journey → final CTA
 *
 * Leadership Team and Our Offices were deliberately excluded from the
 * extraction bundle, so they are not built here.
 */
const About: React.FC = () => (
  <PageLayout
    title="About — ENP Brands"
    description="ENP Brands represents and distributes six internationally recognised family and children's brands across baby gear, feeding, learning and outdoor play."
  >
    <DarkHero {...aboutHero} tall />

    {/* -------------------------------------------------- 02 By the numbers */}
    <section className="relative py-24">
      <div className="d-shell">
        <div className="mb-16 text-center">
          <Reveal>
            <RuledEyebrow>Every number has a story</RuledEyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="d-h2 mt-4 text-white">By The Numbers</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-base leading-[27.2px] tracking-[0.16px] text-white/55">
              Six brands, four territories, and every stage of childhood from birth to twelve.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={(i % 5) * 70}>
              <StatCard {...stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* ------------------------------------------------------- 05 Who we are */}
    <section className="py-24">
      <div className="d-shell grid items-start gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="text-[10.4px] font-bold uppercase tracking-[2.08px] text-[rgb(var(--d-accent))]">
              {whoWeAre.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(2rem,4vw,56px)] font-semibold leading-[1.1] tracking-[-1.68px] text-white">
              {whoWeAre.headline[0]}{" "}
              <span className="text-[rgb(var(--d-accent-alt))]">{whoWeAre.headline[1]}</span>
            </h2>
          </Reveal>

          {whoWeAre.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={140 + i * 60}>
              <p className="d-body mt-6">{paragraph}</p>
            </Reveal>
          ))}

          {/* Pull-quote — same string as the Mission panel below. Both read from
              MISSION in site.ts so the two can't drift apart. */}
          <Reveal delay={280}>
            <blockquote className="mt-8 border-l-2 border-[rgb(var(--d-accent))] pl-6">
              <p className="text-base italic leading-[28.8px] tracking-[-0.16px] text-white/70">
                &ldquo;{whoWeAre.quote}&rdquo;
              </p>
              <footer className="mt-3 text-[10.4px] font-bold uppercase tracking-[2.08px] text-[rgb(var(--d-accent))]">
                {whoWeAre.quoteLabel}
              </footer>
            </blockquote>
          </Reveal>
        </div>

        <div>
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src={whoWeAre.image}
                alt="ENP Brands product range"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                aria-hidden
                style={{
                  backgroundImage:
                    "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 55%)",
                }}
              />
              <p className="absolute bottom-6 left-6 text-[10.4px] font-bold uppercase tracking-[2.08px] text-[rgb(var(--d-accent))]">
                {whoWeAre.badge}
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="d-card mt-6 rounded-3xl p-6">
              <p className="text-[10.4px] font-bold uppercase tracking-[2.08px] text-[rgb(var(--d-accent))]">
                {whoWeAre.partnersLabel}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {whoWeAre.partners.map((partner) => (
                  <span key={partner} className="d-pill">
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* -------------------------------------------------- 03 Mission / Vision */}
    <section className="py-24">
      <div className="d-shell grid gap-12 md:grid-cols-2">
        {purposePanels.map((panel, i) => {
          const Icon = panelIcons[panel.icon];
          return (
            <Reveal key={panel.heading} delay={i * 120}>
              <div
                className="h-full rounded-[32px] p-10 text-center"
                style={{
                  backgroundColor: "rgb(var(--d-accent) / 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <span
                  className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: "rgb(var(--d-accent) / 0.1)",
                    border: "1px solid rgb(var(--d-accent) / 0.2)",
                    boxShadow:
                      "0 10px 15px -3px rgb(var(--d-accent) / 0.15), 0 4px 6px -4px rgb(var(--d-accent) / 0.15)",
                  }}
                >
                  <Icon className="h-5 w-5 text-[rgb(var(--d-accent))]" />
                </span>

                <p className="text-[10px] font-bold uppercase leading-[17px] tracking-[2.5px] text-[rgb(var(--d-accent))]">
                  {panel.eyebrow}
                </p>

                <h2 className="d-h2-sm mt-3 text-white">{panel.heading}</h2>

                <p className="mt-5 text-base leading-[26px] tracking-[0.16px] text-white/60">
                  {panel.body}
                </p>

                {/* Gold corner tag, ruled on both sides */}
                <div className="mt-8 flex items-center justify-center gap-3">
                  <span className="d-rule-l" aria-hidden />
                  <span className="text-[10px] font-semibold uppercase leading-[17px] tracking-[1px] text-[rgb(var(--d-accent))]">
                    {panel.tag}
                  </span>
                  <span className="d-rule-r" aria-hidden />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>

    {/* ------------------------------------------------------ 04 Core values */}
    <CoreValues />

    {/* ------------------------------------------------------ 06 Our journey */}
    <Journey />

    {/* -------------------------------------------------------- 07 Final CTA */}
    <section className="relative overflow-hidden py-32">
      <div className="d-shell text-center">
        <Reveal>
          <span
            className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              backgroundColor: "rgb(var(--d-accent) / 0.1)",
              border: "1px solid rgb(var(--d-accent) / 0.3)",
              boxShadow: "0 0 30px rgb(var(--d-accent) / 0.2)",
            }}
          >
            <Sparkles className="h-6 w-6 text-[rgb(var(--d-accent))]" />
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="text-[clamp(2.25rem,4.5vw,60px)] font-bold leading-none tracking-[-1.5px] text-white">
            <span className="block">{aboutCta.headline[0]}</span>
            <span className="mt-2 block text-[rgb(var(--d-accent-bright))]">
              {aboutCta.headline[1]}
              <span className="text-white">?</span>
            </span>
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-6 text-xl leading-7 tracking-[0.2px] text-white/55">
            {aboutCta.subhead}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {aboutCta.buttons.map((button) => (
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
        </Reveal>

        <Reveal delay={260}>
          <div className="mx-auto mt-16 max-w-3xl border-t border-white/[0.08] pt-8">
            <p className="text-[10px] uppercase leading-[17px] tracking-[2px] text-white/45">
              {aboutCta.trustedLabel}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {aboutCta.trusted.map((name) => (
                <span
                  key={name}
                  className="rounded-full px-5 py-2.5 text-sm font-medium text-white/50"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </PageLayout>
);

export default About;
