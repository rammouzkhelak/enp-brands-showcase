import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageLayout from "../components/PageLayout";
import Reveal from "../components/Reveal";
import Media from "../components/Media";
import { brands } from "../data/brands";

const principles = [
  {
    title: "Safety before everything",
    body: "Every brand we take on has to stand behind its own testing and certification. Car seats, carriers, bottles and bikes are not categories where you compromise, so we don't represent brands that treat them that way.",
  },
  {
    title: "Brands with a real point of view",
    body: "We look for names with a genuine reason to exist — a method, an invention, a manufacturing heritage. A brand that only competes on price has nothing for us to build on locally.",
  },
  {
    title: "Range, not one-offs",
    body: "We prefer complete systems: a feeding range that follows a child from breast to cup, a car seat ladder that covers 40cm to 150cm. It gives retailers a story to tell and parents a reason to stay.",
  },
  {
    title: "Long relationships",
    body: "Distribution works when both sides are still there in five years. We invest in brands we intend to keep, and we work with retailers the same way.",
  },
];

const services = [
  {
    n: "01",
    title: "Market entry",
    body: "Assortment planning, pricing strategy and channel mapping before a single container ships.",
  },
  {
    n: "02",
    title: "Import & warehousing",
    body: "Sourcing, freight, customs clearance, storage and order fulfilment handled in-house.",
  },
  {
    n: "03",
    title: "Retail activation",
    body: "Listing, merchandising, planogram support, sampling and in-store training for staff who sell the product.",
  },
  {
    n: "04",
    title: "Marketing & content",
    body: "Localised campaigns, social content, influencer and community work built around each brand's own identity.",
  },
  {
    n: "05",
    title: "Digital retail",
    body: "Marketplace and D2C presence, including our own consumer storefront at mibebe.store.",
  },
  {
    n: "06",
    title: "Service & compliance",
    body: "Warranty administration, spare parts, product registration, recall handling and customer support.",
  },
];

const About: React.FC = () => (
  <PageLayout
    title="About — ENP Brands"
    description="ENP Brands is a family and children's products distributor representing Infantino, Vital Baby, Huffy, CAM, Baby Trend and Headu."
  >
    {/* ------------------------------------------------------------ Page head */}
    <section className="bg-sand pt-[72px]">
      <div className="shell py-16 md:py-24">
        <Reveal>
          <p className="eyebrow">About us</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="display-lg mt-5 max-w-4xl text-ink">
            We build the bridge between international family brands and the families here.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="lede mt-7 max-w-2xl">
            ENP Brands — Entertainment &amp; Nursery Products — represents and distributes six
            established international brands across baby gear, feeding, education and outdoor play.
            We handle everything between the factory and the shelf.
          </p>
        </Reveal>
      </div>

      <Reveal>
        <div className="shell pb-16 md:pb-24">
          <Media
            src="/lovable-uploads/c6ee9e99-b8e3-4e3d-8036-453f2ebe9c93.png"
            alt="A parent and baby outdoors"
            label="Company hero image"
            ratio="aspect-[16/9] md:aspect-[21/9]"
            loading="eager"
          />
        </div>
      </Reveal>
    </section>

    {/* -------------------------------------------------------------- Our story */}
    <section className="section">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h2 className="display-md mt-4 text-ink">Distribution done properly.</h2>
        </Reveal>
        <Reveal delay={120} className="space-y-5">
          <p className="prose-body text-base">
            A great product doesn't travel on its own. It needs someone on the ground who understands
            what parents here actually buy, what retailers here actually stock, and what a brand's
            owners in San Diego, Milan or Ohio expect of the people carrying their name.
          </p>
          <p className="prose-body text-base">
            That's the job we do. We take a small number of brands, learn them properly, and build
            them out across every channel that matters — specialist baby retail, pharmacies, modern
            trade, department stores and online. We hold the stock, we service the accounts, we run
            the campaigns, and we answer the phone when a customer needs a spare part three years
            later.
          </p>
          <p className="prose-body text-base">
            The portfolio deliberately covers the whole arc of childhood: the first bottle, the first
            car seat, the first puzzle, the first bicycle. It means a retailer can build an entire
            department out of our range, and it means we're useful to a family for a decade rather
            than a season.
          </p>
          <div className="pt-3">
            <Link to="/portfolio" className="btn-quiet">
              See the brands we carry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>

    {/* ------------------------------------------------------------- Principles */}
    <section className="section-tight bg-mist">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">What we look for</p>
          <h2 className="display-md mt-4 max-w-2xl text-ink">
            The filter every brand has to pass.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="card-surface h-full p-8">
              <h3 className="display-sm font-extrabold text-ink">{p.title}</h3>
              <p className="prose-body mt-3">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* --------------------------------------------------------------- Services */}
    <section className="section">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">What we offer</p>
          <h2 className="display-md mt-4 text-ink">
            Everything between the factory and the shelf.
          </h2>
          <p className="lede mt-6">
            Brand partners get one team covering the whole chain, rather than stitching together an
            importer, an agency and a service centre.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 80} className="bg-paper p-8">
              <span className="font-display text-sm font-extrabold text-brand">{s.n}</span>
              <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
              <p className="prose-body mt-2">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* ------------------------------------------------------------- Brand rail */}
    <section className="section-tight bg-ink">
      <div className="shell">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Represented by ENP
            </p>
            <h2 className="display-md mt-4 max-w-xl text-white">
              Six names parents already trust.
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="btn shrink-0 rounded-full border border-white/20 px-6 text-white hover:bg-white/10"
          >
            Open the portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand, i) => (
            <Reveal as="li" key={brand.slug} delay={(i % 3) * 70} className="bg-ink">
              <Link
                to={`/portfolio/${brand.slug}`}
                className="group flex h-full flex-col justify-between gap-8 p-8 transition-colors hover:bg-white/[0.04]"
              >
                <div>
                  <span
                    className="block h-1 w-9 rounded-full"
                    style={{ backgroundColor: brand.color }}
                    aria-hidden
                  />
                  <h3 className="mt-5 text-2xl font-extrabold text-white">{brand.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">{brand.tagline}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/70 transition-colors group-hover:text-white">
                  {brand.origin} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    {/* -------------------------------------------------------------------- CTA */}
    <section className="section-tight">
      <div className="shell grid gap-6 md:grid-cols-2">
        <Reveal className="card-surface flex flex-col justify-between gap-8 p-8 md:p-10">
          <div>
            <h2 className="display-sm font-extrabold text-ink">Bring your brand to the region</h2>
            <p className="prose-body mt-3">
              Tell us about your range and the markets you want to reach. We'll come back with an
              honest read on the opportunity.
            </p>
          </div>
          <Link to="/contact" className="btn-primary self-start">
            Talk to us <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={100} className="card-surface flex flex-col justify-between gap-8 p-8 md:p-10">
          <div>
            <h2 className="display-sm font-extrabold text-ink">Stock our brands</h2>
            <p className="prose-body mt-3">
              Retail, pharmacy and e-commerce partners: request the current catalogue and trade terms
              for any brand in the portfolio.
            </p>
          </div>
          <Link to="/contact" className="btn-ghost self-start">
            Request the catalogue
          </Link>
        </Reveal>
      </div>
    </section>
  </PageLayout>
);

export default About;
