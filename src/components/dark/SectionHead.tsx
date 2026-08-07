import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Reveal from "../Reveal";

interface SectionHeadProps {
  heading: string;
  sub?: string;
  /** Top-right pill on ≥640px. `MobileCta` renders the small-screen twin. */
  cta?: { label: string; to: string };
}

/**
 * Band header: left-aligned title + subtitle, optional gold pill top-right.
 *
 * The source hides that pill below 640px and renders a second copy *after* the
 * band's content, so mobile keeps the call to action. `MobileCta` below is that
 * second copy — pair the two whenever `cta` is set.
 */
const SectionHead: React.FC<SectionHeadProps> = ({ heading, sub, cta }) => (
  <div className="mb-10 flex items-start justify-between gap-6 max-md:flex-col max-md:gap-4">
    <div>
      <Reveal>
        <h2 className="text-2xl font-bold tracking-[-0.5px] text-white sm:text-[32px]">
          {heading}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={80}>
          <p className="mt-2 text-sm text-white/55 sm:text-base">{sub}</p>
        </Reveal>
      )}
    </div>

    {cta && (
      <Reveal delay={120} className="flex-shrink-0 max-sm:hidden">
        <Link to={cta.to} className="d-btn-outline">
          {cta.label} <ChevronRight className="h-4 w-4" />
        </Link>
      </Reveal>
    )}
  </div>
);

/** The mobile twin of `SectionHead`'s pill — render it after the band content. */
export const MobileCta: React.FC<{ cta: { label: string; to: string } }> = ({ cta }) => (
  <div className="mt-8 flex justify-center sm:hidden">
    <Link to={cta.to} className="d-btn-outline">
      {cta.label} <ChevronRight className="h-4 w-4" />
    </Link>
  </div>
);

export default SectionHead;
