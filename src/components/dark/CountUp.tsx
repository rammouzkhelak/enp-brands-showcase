import React, { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: string;
  /** Rendered in gold, split off from the value — matching the source. */
  suffix?: string;
  label: string;
  /**
   * Whether the value counts up on scroll-in. Off by default because a value
   * can be numeric without being a quantity — a year must not tick, and must
   * not pick up a thousands separator on the way.
   */
  count?: boolean;
}

/**
 * A single figure in the flat "Numbers That Speak" row — no panel, no border,
 * just the number over its label. (`StatCard` is the About page's boxed
 * treatment of the same data.)
 *
 * The count-up re-runs every time the row re-enters view, as the source does,
 * so the observer is deliberately not disconnected after the first hit.
 */
const CountUp: React.FC<CountUpProps> = ({ value, suffix = "", label, count = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);

  const target = /^\d[\d,]*$/.test(value) ? Number(value.replace(/,/g, "")) : null;
  const countable = count && target !== null;

  useEffect(() => {
    if (!countable) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        cancelAnimationFrame(frame);
        const duration = 2400;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          setDisplay(Math.round(t * (target as number)).toLocaleString("en-US"));
          if (t < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [countable, target]);

  return (
    <div ref={ref} className="text-center">
      {/* tabular-nums is load-bearing: without it the digits jitter while counting. */}
      <p className="whitespace-nowrap text-3xl font-bold tabular-nums text-white sm:text-4xl lg:text-5xl">
        {display}
        {suffix && <span className="text-[rgb(var(--d-accent))]">{suffix}</span>}
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/50 sm:text-xs">
        {label}
      </p>
    </div>
  );
};

export default CountUp;
