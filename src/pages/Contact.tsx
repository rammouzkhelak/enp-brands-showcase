import React, { useState } from "react";
import { Mail, MapPin, Instagram, ArrowUpRight, Store, Handshake } from "lucide-react";
import PageLayout from "../components/PageLayout";
import Reveal from "../components/Reveal";
import { brands } from "../data/brands";

const EMAIL = "info@enp-brands.com";

const enquiryTypes = [
  { value: "brand", label: "Brand partnership", icon: Handshake },
  { value: "retail", label: "Retail / wholesale", icon: Store },
  { value: "other", label: "Something else", icon: Mail },
];

const Contact: React.FC = () => {
  const [type, setType] = useState("brand");
  const [form, setForm] = useState({ name: "", company: "", email: "", brand: "", message: "" });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  /**
   * There is no backend on this site, so the form composes a well-structured
   * mailto: rather than pretending to submit somewhere.
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const label = enquiryTypes.find((t) => t.value === type)?.label ?? "Enquiry";
    const subject = `${label} — ${form.company || form.name || "Website enquiry"}`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      form.brand && `Brand of interest: ${form.brand}`,
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 transition-colors focus:border-brand focus:outline-none";

  return (
    <PageLayout
      title="Contact — ENP Brands"
      description="Get in touch with ENP Brands about brand representation, distribution or stocking our portfolio."
    >
      {/* ------------------------------------------------------------ Page head */}
      <section className="bg-sand pt-[72px]">
        <div className="shell py-16 md:py-24">
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="display-lg mt-5 max-w-3xl text-ink">We're ready when you are.</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lede mt-7 max-w-2xl">
              Brand owners looking for regional representation, retailers looking to stock our
              portfolio, or anything in between — send us the details and we'll come back to you.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-8 inline-block font-display text-2xl font-extrabold text-ink transition-colors hover:text-brand sm:text-3xl"
            >
              {EMAIL}
            </a>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- Form + details */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Form */}
          <Reveal>
            <div className="card-surface p-7 md:p-10">
              <h2 className="display-sm font-extrabold text-ink">Send an enquiry</h2>

              <div className="mt-7 flex flex-wrap gap-2">
                {enquiryTypes.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setType(t.value)}
                    aria-pressed={type === t.value}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
                      type === t.value
                        ? "border-ink bg-ink text-white"
                        : "border-line text-muted-ink hover:border-ink hover:text-ink"
                    }`}
                  >
                    <t.icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-[13px] font-medium text-ink">
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={update("name")}
                      className={field}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-2 block text-[13px] font-medium text-ink">
                      Company
                    </label>
                    <input
                      id="company"
                      value={form.company}
                      onChange={update("company")}
                      className={field}
                      placeholder="Company or store name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-[13px] font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update("email")}
                    className={field}
                    placeholder="you@company.com"
                  />
                </div>

                {type === "retail" && (
                  <div>
                    <label htmlFor="brand" className="mb-2 block text-[13px] font-medium text-ink">
                      Brand of interest
                    </label>
                    <select id="brand" value={form.brand} onChange={update("brand")} className={field}>
                      <option value="">Any / the whole portfolio</option>
                      {brands.map((b) => (
                        <option key={b.slug} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label htmlFor="message" className="mb-2 block text-[13px] font-medium text-ink">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={update("message")}
                    className={`${field} resize-y`}
                    placeholder="Tell us a bit about what you're looking for."
                  />
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send enquiry <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-xs text-muted-ink">
                  This opens your email client with the message pre-filled, addressed to {EMAIL}.
                </p>
              </form>
            </div>
          </Reveal>

          {/* Details */}
          <div className="space-y-6">
            <Reveal delay={100} className="card-surface p-7 md:p-8">
              <MapPin className="h-5 w-5 text-brand" />
              <h3 className="mt-4 text-lg font-bold text-ink">Where we are</h3>
              <p className="prose-body mt-2">
                ENP Brands
                <br />
                Beirut, Lebanon
              </p>
            </Reveal>

            <Reveal delay={160} className="card-surface p-7 md:p-8">
              <Mail className="h-5 w-5 text-brand" />
              <h3 className="mt-4 text-lg font-bold text-ink">Email</h3>
              <a
                href={`mailto:${EMAIL}`}
                className="link-underline mt-2 inline-block text-base font-medium text-ink"
              >
                {EMAIL}
              </a>
            </Reveal>

            <Reveal delay={220} className="card-surface p-7 md:p-8">
              <Store className="h-5 w-5 text-brand" />
              <h3 className="mt-4 text-lg font-bold text-ink">Our consumer store</h3>
              <p className="prose-body mt-2">Shop the portfolio direct at our own retail storefront.</p>
              <a
                href="https://mibebe.store/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet mt-4"
              >
                mibebe.store <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>

            <Reveal delay={280} className="card-surface p-7 md:p-8">
              <Instagram className="h-5 w-5 text-brand" />
              <h3 className="mt-4 text-lg font-bold text-ink">Follow along</h3>
              <a
                href="https://www.instagram.com/mibebe.lb/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet mt-3"
              >
                @mibebe.lb <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
