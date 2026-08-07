import React, { useEffect, useRef, useState } from "react";

interface StatCardProps {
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
 * Dark stat card: rounded-3xl tinted panel, gold bracket catching the top-left
 * corner and a grey one on the bottom-right, value with a gold suffix.
 *
 * Numeric values count up once on scroll-in; anything non-numeric (`0–12`,
 * `1969`) is rendered as-is.
 */
const StatCard: React.FC<StatCardProps> = ({ value, suffix = "", label, count = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);

  const target = /^\d[\d,]*$/.test(value) ? Number(value.replace(/,/g, "")) : null;
  const countable = count && target !== null;

  useEffect(() => {
    if (!countable) return;
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setDisplay("0");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1400;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          // easeOutExpo, so it lands softly on the final figure
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          setDisplay(Math.round(eased * (target as number)).toLocaleString("en-US"));
          if (t < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [countable, target]);

  return (
    <div ref={ref} className="group relative">
      <div className="d-card relative flex min-h-[140px] flex-col items-center justify-center rounded-3xl p-6 text-center transition-all duration-500">
        {/* Gold corner bracket, top-left */}
        <span
          className="pointer-events-none absolute left-0 top-0 h-8 w-8 transition-all duration-300 group-hover:border-[color:rgb(var(--d-accent) / 0.8)]"
          aria-hidden
          style={{
            borderTop: "2px solid rgb(var(--d-accent) / 0.4)",
            borderLeft: "2px solid rgb(var(--d-accent) / 0.4)",
            borderRadius: "24px 0 0 0",
          }}
        />
        {/* Grey corner bracket, bottom-right */}
        <span
          className="pointer-events-none absolute bottom-0 right-0 h-8 w-8"
          aria-hidden
          style={{
            borderBottom: "2px solid rgb(38, 38, 38)",
            borderRight: "2px solid rgb(38, 38, 38)",
            borderRadius: "0 0 24px 0",
          }}
        />

        <p className="text-4xl font-bold leading-10 tracking-[0.36px] text-white transition-transform duration-300 group-hover:scale-105">
          {display}
          {suffix && <span className="text-[rgb(var(--d-accent))]">{suffix}</span>}
        </p>

        <p className="mt-3 text-[10px] font-semibold uppercase leading-[17px] tracking-[2px] text-white/50">
          {label}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
