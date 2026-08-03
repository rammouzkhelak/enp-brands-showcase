import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ShieldCheck, Truck, Store, Sparkles } from "lucide-react";
import PageLayout from "../components/PageLayout";
import Reveal from "../components/Reveal";
import Media from "../components/Media";
import BrandCard from "../components/BrandCard";
import { brands, categories } from "../data/brands";

const stats = [
  { value: "6", label: "International brands" },
  { value: "1969", label: "Oldest brand in the portfolio" },
  { value: "0–12", label: "Years of childhood covered" },
  { value: "4", label: "Product territories" },
];

const capabilities = [
  {
    icon: Store,
    title: "Retail distribution",
    body: "Placement and replenishment across pharmacies, department stores, specialist baby retail and modern trade.",
  },
  {
    icon: Truck,
    title: "Import & logistics",
    body: "Sourcing, shipping, customs clearance and warehousing handled end to end so brands land ready to sell.",
  },
  {
    icon: Sparkles,
    title: "Brand marketing",
    body: "Local campaigns, content, in-store activation and digital retail that keep each brand's identity intact.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance & after-sales",
    body: "Registration, labelling, warranty handling, spare parts and customer support behind every product line.",
  },
];

const Index: React.FC = () => {
  const [featured, ...rest] = brands;

  return (
    <PageLayout
      title="ENP Brands — Entertainment & Nursery Products"
      description="ENP Brands represents and distributes trusted international family and children's brands — Infantino, Vital Baby, Huffy, CAM, Baby Trend and Headu."
    >
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-sand pt-[72px]">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-brand/5 blur-3xl"
          aria-hidden
        />
        <div className="shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <Reveal>
              <p className="eyebrow">Entertainment &amp; Nursery Products</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display-xl mt-5 max-w-[13ch] text-ink lg:max-w-none">
                The brands families grow up with.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="lede mt-6 max-w-xl">
                ENP Brands represents six internationally recognised names in baby gear, feeding,
                learning and outdoor play — bringing them to market with the local knowledge each one
                needs to succeed.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link to="/portfolio" className="btn-primary">
                  Explore the portfolio <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/about" className="btn-ghost">
                  About ENP Brands
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <Media
                  src="/lovable-uploads/9f976a2b-ac9a-4a4f-b977-9cd4ab090c6e.png"
                  alt="Parents using a baby carrier"
                  ratio="aspect-[4/5]"
                  loading="eager"
                />
                <Media
                  src="/lovable-uploads/48e986d2-7df4-4a57-b8c0-33d9aa7b45ff.png"
                  alt="Educational games laid out on a table"
                  ratio="aspect-square"
                />
              </div>
              <div className="space-y-4 pt-10">
                <Media
                  src="/lovable-uploads/a08fa6ad-1a86-41d0-a7a6-2e863cd3717a.png"
                  alt="A family riding bicycles together"
                  ratio="aspect-square"
                  loading="eager"
                />
                <Media
                  src="/lovable-uploads/eaf9aca9-67d4-4c0f-8c16-ed24c58ccfef.png"
                  alt="Feeding and weaning products"
                  ratio="aspect-[4/5]"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stat strip */}
        <div className="border-t border-line bg-paper">
          <div className="shell grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
            {stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 70}
                className="border-b border-line px-2 py-7 md:border-b-0 md:px-6"
              >
                <p className="font-display text-3xl font-extrabold text-ink md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-[13px] text-muted-ink">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- Brand strip */}
      <section className="overflow-hidden border-b border-line bg-paper py-8">
        <div className="flex w-max animate-marquee items-center gap-14 pr-14">
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand.slug}-${i}`}
              className="whitespace-nowrap font-display text-xl font-extrabold uppercase tracking-[0.14em] text-ink/25"
            >
              {brand.name}
            </span>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- Purpose */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">What we do</p>
            <h2 className="display-md mt-4 text-ink">
              We give great brands a proper home in this market.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lede">
              Every brand in our portfolio already earned its reputation somewhere else — in San Diego,
              in Italy, in the UK, in Ohio. Our job is to make sure it arrives here intact: the right
              range, the right shelves, the right story, and the support that keeps parents coming
              back.
            </p>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {capabilities.map((cap, i) => (
                <Reveal key={cap.title} delay={i * 80}>
                  <cap.icon className="h-5 w-5 text-brand" />
                  <h3 className="mt-4 text-base font-bold text-ink">{cap.title}</h3>
                  <p className="prose-body mt-2">{cap.body}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- Brands */}
      <section className="section-tight bg-mist">
        <div className="shell">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">The portfolio</p>
              <h2 className="display-md mt-4 max-w-xl text-ink">
                Six brands. One standard of quality.
              </h2>
            </div>
            <Link to="/portfolio" className="btn-quiet shrink-0">
              View all brands <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Reveal className="md:col-span-2">
              <BrandCard brand={featured} size="large" />
            </Reveal>
            {rest.map((brand, i) => (
              <Reveal key={brand.slug} delay={(i % 3) * 80}>
                <BrandCard brand={brand} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Categories */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Territories</p>
            <h2 className="display-md mt-4 max-w-2xl text-ink">
              From the first bottle to the first bicycle.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {categories.map((cat, i) => (
              <Reveal key={cat.title} delay={i * 70} className="bg-paper p-8 md:p-10">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-sm font-extrabold text-brand">
                    0{i + 1}
                  </span>
                  <h3 className="display-sm font-extrabold text-ink">{cat.title}</h3>
                </div>
                <p className="prose-body mt-3">{cat.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {cat.brands.map((b) => (
                    <span key={b} className="pill">
                      {b}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- CTA */}
      <section className="section-tight">
        <div className="shell">
          <Reveal className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center md:px-16 md:py-20">
            <div
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand/25 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-pink/20 blur-3xl"
              aria-hidden
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="display-md text-white">Looking for a distribution partner?</h2>
              <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">
                Whether you're a brand looking for regional representation or a retailer looking to
                stock ours, we'd like to hear from you.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact"
                  className="btn rounded-full bg-white px-7 text-ink hover:bg-white/85"
                >
                  Get in touch <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about"
                  className="btn rounded-full border border-white/20 px-7 text-white hover:bg-white/10"
                >
                  More about us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
