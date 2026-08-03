import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageLayout from "../components/PageLayout";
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
      {/* ------------------------------------------------------------ Page head */}
      <section className="bg-sand pt-[72px]">
        <div className="shell py-16 md:py-24">
          <Reveal>
            <p className="eyebrow">Portfolio</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="display-lg mt-5 max-w-4xl text-ink">
              Six international brands, covering childhood end to end.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lede mt-7 max-w-2xl">
              Each brand below is a specialist in its own category, with its own heritage and its own
              standards. Open any of them for the full story, product territories and highlights.
            </p>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- Filters */}
      <section className="sticky top-[72px] z-30 border-y border-line bg-paper/90 backdrop-blur-xl">
        <div className="shell flex gap-2 overflow-x-auto py-4 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 ${
                filter === f
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-paper text-muted-ink hover:border-ink hover:text-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------- Brand grid */}
      <section className="section-tight">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((brand, i) => (
              <Reveal key={brand.slug} delay={(i % 3) * 80}>
                <BrandCard brand={brand} />
              </Reveal>
            ))}
          </div>

          {visible.length === 0 && (
            <p className="prose-body py-16 text-center">No brands in this territory yet.</p>
          )}
        </div>
      </section>

      {/* ----------------------------------------------------------- Index list */}
      <section className="section-tight bg-mist">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">At a glance</p>
            <h2 className="display-md mt-4 max-w-2xl text-ink">The portfolio in one table.</h2>
          </Reveal>

          <Reveal delay={100} className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                  <th className="border-b border-line pb-4 pr-4 font-semibold">Brand</th>
                  <th className="border-b border-line pb-4 pr-4 font-semibold">Origin</th>
                  <th className="border-b border-line pb-4 pr-4 font-semibold">Since</th>
                  <th className="border-b border-line pb-4 pr-4 font-semibold">Specialism</th>
                  <th className="border-b border-line pb-4 font-semibold" />
                </tr>
              </thead>
              <tbody>
                {brands.map((brand) => (
                  <tr key={brand.slug} className="group align-top">
                    <td className="border-b border-line py-5 pr-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: brand.color }}
                          aria-hidden
                        />
                        <span className="font-display font-extrabold text-ink">{brand.name}</span>
                      </div>
                    </td>
                    <td className="border-b border-line py-5 pr-4 text-sm text-muted-ink">
                      {brand.origin}
                    </td>
                    <td className="border-b border-line py-5 pr-4 text-sm text-muted-ink">
                      {brand.founded}
                    </td>
                    <td className="border-b border-line py-5 pr-4 text-sm text-muted-ink">
                      {brand.categories.slice(0, 2).join(" · ")}
                    </td>
                    <td className="border-b border-line py-5 text-right">
                      <Link
                        to={`/portfolio/${brand.slug}`}
                        className="btn-quiet text-[13px] opacity-60 transition-opacity group-hover:opacity-100"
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
