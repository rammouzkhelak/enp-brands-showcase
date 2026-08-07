import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageLayout from "../components/PageLayout";
import PageHead from "../components/dark/PageHead";
import Reveal from "../components/Reveal";
import BrandCard from "../components/BrandCard";
import { brands } from "../data/brands";

/**
 * Portfolio — the six brands, then the same six as a scannable table.
 *
 * There is no category filter. Six cards fit on one screen, so filtering them
 * hid content without saving a scroll. The territories still drive the footer
 * and the home page; they just aren't a control here.
 */
const Portfolio: React.FC = () => {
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

      {/* ---------------------------------------------------------- Brand grid */}
      <section className="border-t border-white/[0.06] py-16 md:py-20">
        <div className="d-shell">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand, i) => (
              <Reveal key={brand.slug} delay={(i % 3) * 80}>
                <BrandCard brand={brand} />
              </Reveal>
            ))}
          </div>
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
