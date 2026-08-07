import React, { useState } from "react";
import Reveal from "../Reveal";
import { EMAIL, tradeSignup } from "../../data/site";

/** Fixed scatter so the field doesn't reshuffle on every render. */
const PARTICLES = [
  { left: "8%", top: "26%", size: 6, delay: 0 },
  { left: "18%", top: "68%", size: 4, delay: 1.4 },
  { left: "29%", top: "14%", size: 5, delay: 2.8 },
  { left: "41%", top: "78%", size: 7, delay: 0.7 },
  { left: "55%", top: "22%", size: 4, delay: 3.5 },
  { left: "66%", top: "62%", size: 6, delay: 2.1 },
  { left: "78%", top: "18%", size: 5, delay: 4.2 },
  { left: "88%", top: "70%", size: 4, delay: 1.1 },
  { left: "94%", top: "36%", size: 6, delay: 3.1 },
  { left: "72%", top: "88%", size: 5, delay: 0.4 },
];

/**
 * Trade-updates signup — the source's inline newsletter band.
 *
 * There is no backend on this site, so a valid submission opens the visitor's
 * mail client pre-addressed, exactly like the contact form. Same `website`
 * honeypot convention too: bots fill it, real visitors never see it.
 */
const TradeSignup: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    if (data.get("website")) return;

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      "Trade updates — subscribe"
    )}&body=${encodeURIComponent(
      `Please add ${data.get("email")} to the ENP trade update list.`
    )}`;

    setSent(true);
  };

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] py-24">
      {/* Decorative particle field, behind the content */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {PARTICLES.map((p) => (
          <span
            key={`${p.left}-${p.top}`}
            className="animate-float absolute rounded-full bg-[rgb(var(--d-accent))]"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="d-shell relative text-center">
        <Reveal>
          <h2 className="d-h2-sm text-white">{tradeSignup.heading}</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mx-auto mt-3 max-w-xl text-base text-white/55">{tradeSignup.sub}</p>
        </Reveal>

        <Reveal delay={140}>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-2xl rounded-2xl p-4 sm:p-5"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            {/*
              Honeypot spam trap. Kept off-screen rather than display:none — some
              bots skip hidden fields, which is the whole point of the trap.
            */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-px w-px opacity-0"
            />

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                name="email"
                required
                placeholder={tradeSignup.placeholder}
                aria-label="Work email address"
                className="d-field flex-1 rounded-full"
              />
              <button type="submit" className="d-btn-solid flex-shrink-0 px-8">
                {tradeSignup.button}
              </button>
            </div>
          </form>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-4 text-xs text-white/35">{tradeSignup.finePrint}</p>
        </Reveal>

        {sent && (
          <p className="mt-4 text-sm text-white/60">
            Your email client should have opened, addressed to {EMAIL}.
          </p>
        )}
      </div>
    </section>
  );
};

export default TradeSignup;
