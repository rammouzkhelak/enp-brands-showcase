import React from "react";
import Reveal from "../Reveal";
import { journey } from "../../data/site";

/**
 * Alternating milestone timeline — scroll-reveal, not a carousel. All milestones
 * are in the DOM simultaneously.
 *
 * Desktop: a centred gold line with cards alternating left/right by index, each
 * with a gold dot on the line and a year chip below it. Mobile collapses to a
 * single column with the line and dots on the left edge.
 */
const Journey: React.FC = () => (
  <section className="relative overflow-hidden py-24">
    <div className="d-shell">
      <div className="mb-16 text-center">
        <Reveal>
          <p className="text-[10.4px] font-bold uppercase tracking-[2.08px] text-[rgb(var(--d-accent))]">
            Our journey
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-4 text-[clamp(2rem,4vw,56px)] font-semibold leading-[1.1] tracking-[-1.68px] text-white">
            Our <span className="text-[rgb(var(--d-accent-alt))]">Journey</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-3 text-sm leading-6 tracking-[-0.14px] text-white/60">
            A timeline of growth, partnership and category expansion
          </p>
        </Reveal>
      </div>

      <div className="relative">
        {/* The line: left edge on mobile, dead centre from md up */}
        <span
          className="absolute bottom-0 top-0 w-px bg-[color:rgb(var(--d-accent) / 0.3)] max-md:left-2 md:left-1/2 md:-translate-x-1/2"
          aria-hidden
        />

        <ol className="space-y-8 md:space-y-0">
          {journey.map((milestone, i) => {
            const onLeft = i % 2 === 0;

            return (
              <li
                key={milestone.year}
                className="relative md:grid md:grid-cols-2 md:gap-16 md:py-8"
              >
                {/* Dot + year chip on the line */}
                <div
                  className="absolute z-10 flex flex-col items-center max-md:left-2 max-md:top-6 max-md:-translate-x-1/2 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  aria-hidden
                >
                  <span className="h-2 w-2 rounded-full bg-[rgb(var(--d-accent))] shadow-[0_0_16px_rgb(var(--d-accent) / 0.5)]" />
                  <span className="mt-2 rounded-full bg-[rgb(10,10,10)] px-2 py-0.5 text-sm font-bold text-[rgb(var(--d-accent))]">
                    {milestone.year}
                  </span>
                </div>

                <Reveal
                  className={
                    onLeft
                      ? "max-md:pl-10 md:col-start-1 md:pr-16 md:text-right"
                      : "max-md:pl-10 md:col-start-2 md:pl-16 md:text-left"
                  }
                >
                  <div className="d-card rounded-2xl p-6">
                    <span className="inline-flex rounded-full bg-[color:rgb(var(--d-accent) / 0.1)] px-3 py-1 text-[10.4px] font-bold uppercase tracking-[2.08px] text-[rgb(var(--d-accent))]">
                      {milestone.badge}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-white">{milestone.title}</h3>
                    <p className="mt-2 text-sm leading-6 tracking-[-0.14px] text-white/60">
                      {milestone.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        {/* Closing dot */}
        <span
          className="absolute bottom-0 h-2 w-2 rounded-full bg-[color:rgb(var(--d-accent) / 0.5)] max-md:left-2 max-md:-translate-x-1/2 md:left-1/2 md:-translate-x-1/2"
          aria-hidden
        />
      </div>
    </div>
  </section>
);

export default Journey;
