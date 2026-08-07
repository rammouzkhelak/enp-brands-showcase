import React, { useState } from "react";
import {
  CheckCircle2,
  Flame,
  Gem,
  Globe,
  Handshake,
  Heart,
  Leaf,
  Lightbulb,
  Rocket,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import RuledEyebrow from "./RuledEyebrow";
import Reveal from "../Reveal";
import { coreValues } from "../../data/site";

const icons = {
  star: Star,
  flame: Flame,
  users: Users,
  check: CheckCircle2,
  gem: Gem,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
  globe: Globe,
  leaf: Leaf,
  heart: Heart,
  rocket: Rocket,
  handshake: Handshake,
} as const;

/**
 * 4×3 grid of 12 value cards.
 *
 * Interaction, verified in the extraction: hover-driven active card — NOT a
 * carousel and NOT auto-rotating. Card 1 is active on load. Every description
 * is always in the DOM and revealed by opacity, never fetched.
 *
 * Hover has no touch equivalent, so tap and keyboard focus activate a card too.
 * The mobile capture in the bundle shows a description-less card in a 2-column
 * grid, so descriptions stay hidden at every breakpoint rather than expanding
 * on small screens.
 */
const CoreValues: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[rgb(12,12,12)] py-24">
      <div className="d-shell">
        <div className="mb-14 text-center">
          <Reveal>
            <RuledEyebrow>What we stand for</RuledEyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="d-h2 mt-4 text-white">
              Our Core <span className="text-[rgb(var(--d-accent-alt))]">Values</span>
            </h2>
          </Reveal>
        </div>

        {/* 2 columns on mobile, matching the captured mobile grid; 4 from lg. */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {coreValues.map((value, i) => {
            const Icon = icons[value.icon];
            const isActive = i === active;

            return (
              <Reveal key={value.title} delay={(i % 4) * 70}>
                <div
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  tabIndex={0}
                  className="h-full rounded-3xl p-5 text-center outline-none transition-all duration-500"
                  style={{
                    backgroundColor: isActive
                      ? "rgb(var(--d-accent-edge) / 0.06)"
                      : "rgba(255, 255, 255, 0.04)",
                    border: `1px solid ${
                      isActive ? "rgb(var(--d-accent-alt) / 0.8)" : "rgba(255, 255, 255, 0.06)"
                    }`,
                    boxShadow: isActive ? "0 0 30px rgb(var(--d-accent-alt) / 0.145)" : "none",
                  }}
                >
                  <span
                    className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full transition-all duration-500"
                    style={{
                      backgroundColor: isActive
                        ? "rgb(var(--d-accent-alt) / 0.125)"
                        : "rgba(255, 255, 255, 0.04)",
                      border: `1px solid ${
                        isActive ? "rgb(var(--d-accent-alt) / 0.25)" : "rgba(255, 255, 255, 0.06)"
                      }`,
                      boxShadow: isActive ? "0 0 8px rgb(var(--d-accent-alt) / 0.376)" : "none",
                    }}
                  >
                    <Icon
                      className="h-5 w-5 transition-colors duration-500"
                      style={{ color: isActive ? "rgb(var(--d-accent-alt))" : "rgba(255,255,255,0.5)" }}
                    />
                  </span>

                  <h3 className="text-sm font-bold leading-5 tracking-[-0.35px] text-white">
                    {value.title}
                  </h3>

                  {/* Always in the DOM. Its box is never removed, so the grid
                      rows keep a constant height as the active card moves. */}
                  <p
                    className={`mt-2 text-xs leading-4 tracking-[0.12px] text-white/60 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {value.description}
                  </p>

                  <span
                    className="mx-auto mt-3 block h-1 w-1 rounded-full transition-colors duration-500"
                    aria-hidden
                    style={{
                      backgroundColor: isActive
                        ? "rgb(var(--d-accent-alt))"
                        : "rgba(255, 255, 255, 0.1)",
                    }}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
