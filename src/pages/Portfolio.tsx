import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageLayout from "../components/PageLayout";
import PageHead from "../components/dark/PageHead";
import Reveal from "../components/Reveal";
import BrandCard from "../components/BrandCard";
import { brands, categories } from "../data/brands";

const ALL = "All brands";

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<string>(ALL);

  const filters = useMemo(() => [ALL, ...categories.map((c) => c.title)], []);

  const visible = useMemo(() => {
    if (filter === ALL) return brands;
    const group = categories.find((c) => c.title === filter);
    if (!group) return brands;
    return brands.filter((b) => group.brands.includes(b.name));
  }, [filter]);

  return (
    <PageLayout
      title="Portfolio — ENP Brands"
      description="The ENP Brands portfolio: Infantino, Vital Baby, Huffy, CAM, Baby Trend and Headu — baby gear, feeding, learning and outdoor play."
    >
      <PageHead
        eyebrow="Portfolio"
        headline="Six international brands, covering childhood end to end"
        lede="Each brand below is a specialist in its own category, with its own heritage and its own standards. Open any of them for the full story, product territories and highlights."
      />

      {/* -------------------------------------------------------------- Filters */}
      <section className="sticky top-[60px] z-30 border-y border-white/[0.08] bg-[rgb(10,10,10)]/90 backdrop-blur-md">
        <div className="d-shell flex gap-2 overflow-x-auto py-4 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 ${
                filter === f
                  ? "border-[rgb(var(--d-accent-edge))] bg-[color:rgb(var(--d-accent) / 0.12)] text-[rgb(var(--d-accent-bright))]"
                  : "border-white/12 text-white/55 hover:border-white/30 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------- Brand grid */}
      <section className="py-16 md:py-20">
        <div className="d-shell">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((brand, i) => (
              <Reveal key={brand.slug} delay={(i % 3) * 80}>
                <BrandCard brand={brand} />
              </Reveal>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="py-16 text-center text-white/50">No brands in this territory yet.</p>
          )}
        </div>
      </section>

      {/* ----------------------------------------------------------- Index list */}
      <section className="border-t border-white/[0.06] py-16 md:py-20">
        <div className="d-shell">
          <Reveal>
            <p className="d-eyebrow">At a glance</p>
            <h2 className="d-h2 mt-4 max-w-2xl text-white">The portfolio in one table.</h2>
          </Reveal>

          <Reveal delay={100} className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.14em] text-white/40">
                  <th className="border-b border-white/10 pb-4 pr-4 font-semibold">Brand</th>
                  <th className="border-b border-white/10 pb-4 pr-4 font-semibold">Origin</th>
                  <th className="border-b border-white/10 pb-4 pr-4 font-semibold">Since</th>
                  <th className="border-b border-white/10 pb-4 pr-4 font-semibold">Specialism</th>
                  <th className="border-b border-white/10 pb-4 font-semibold" />
                </tr>
              </thead>
              <tbody>
                {brands.map((brand) => (
                  <tr key={brand.slug} className="group align-top">
                    <td className="border-b border-white/[0.07] py-5 pr-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: brand.color }}
                          aria-hidden
                        />
                        <span className="font-bold text-white">{brand.name}</span>
                      </div>
                    </td>
                    <td className="border-b border-white/[0.07] py-5 pr-4 text-sm text-white/55">
                      {brand.origin}
                    </td>
                    <td className="border-b border-white/[0.07] py-5 pr-4 text-sm text-white/55">
                      {brand.founded}
                    </td>
                    <td className="border-b border-white/[0.07] py-5 pr-4 text-sm text-white/55">
                      {brand.categories.slice(0, 2).join(" · ")}
                    </td>
                    <td className="border-b border-white/[0.07] py-5 text-right">
                      <Link
                        to={`/portfolio/${brand.slug}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[rgb(var(--d-accent))] opacity-60 transition-opacity group-hover:opacity-100"
                      >
                        Open <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  );
};

export default Portfolio;
