import React from "react";
import Reveal from "../Reveal";
import { faqs } from "../../data/site";

/**
 * FAQ accordion.
 *
 * Built on native `<details>` / `<summary>` with no JavaScript, exactly as the
 * source does. Two details that are load-bearing:
 *   · `list-none` + `[&::-webkit-details-marker]:hidden` kill the browser's
 *     disclosure triangle — without both, a marker appears next to the `+`.
 *   · No shared `name` attribute, so multiple answers can be open at once.
 *     Do not convert this to a single-open accordion.
 */
const Faq: React.FC = () => (
  <section className="py-16">
    <div className="mx-auto w-full max-w-[768px] px-6 sm:px-8">
      <Reveal>
        <h2 className="d-h2-sm mb-10 text-center text-white">Frequently Asked Questions</h2>
      </Reveal>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <Reveal key={faq.question} delay={i * 70}>
            <details className="group overflow-hidden rounded-2xl border border-white/[0.06] bg-[rgb(20,20,20)]">
              <summary className="flex cursor-pointer select-none list-none items-center justify-between px-6 py-5 text-[15px] font-medium text-white [&::-webkit-details-marker]:hidden">
                {faq.question}
                {/* Rotation is applied to this wrapper, not the svg — the source
                    reports identity transform on the svg node itself. */}
                <span className="ml-4 flex-shrink-0 text-white/30 transition-transform duration-300 group-open:rotate-45">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div className="-mt-1 px-6 pb-5 text-[15px] leading-relaxed text-white/55">
                {faq.answer}
              </div>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
