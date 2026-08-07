import React from "react";
import { Facebook, Instagram, Linkedin, Mail, MessageCircle, Phone, Youtube } from "lucide-react";
import PageLayout from "../components/PageLayout";
import DarkHero from "../components/dark/DarkHero";
import ContactForm from "../components/dark/ContactForm";
import Faq from "../components/dark/Faq";
import Reveal from "../components/Reveal";
import {
  SOCIAL,
  contactHero,
  contactMethods,
  dial,
  nextSteps,
  offices,
  preferToTalk,
  responseNote,
} from "../data/site";

const methodIcons = { phone: Phone, mail: Mail, whatsapp: MessageCircle } as const;
const socialIcons = {
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube,
} as const;

/**
 * Contact — dark/gold clone of the Artists & More /contact page.
 *
 * Document order matches the source: hero → response note → what happens next →
 * contact methods → form + offices + follow us + prefer to talk → FAQ → footer.
 */
const Contact: React.FC = () => (
  <PageLayout
    title="Contact — ENP Brands"
    description="Talk to ENP Brands about opening a trade account, retail supply or after-sales support. Based in Beirut, Lebanon."
  >
    <DarkHero {...contactHero} />

    {/* ---------------------------------------------------- 03 Response note */}
    <section className="py-8">
      <div className="d-shell flex justify-center">
        <div
          className="inline-flex items-center gap-3 rounded-2xl px-6 py-4"
          style={{
            backgroundColor: "rgb(var(--d-accent) / 0.05)",
            border: "1px solid rgb(var(--d-accent) / 0.15)",
          }}
        >
          <span className="h-2 w-2 flex-shrink-0 rounded-full bg-[rgb(var(--d-accent))]" aria-hidden />
          <p className="text-sm font-medium tracking-[0.14px] text-white/70">{responseNote}</p>
        </div>
      </div>
    </section>

    {/* ----------------------------------------------- 04 What happens next */}
    <section className="py-10">
      <div className="d-shell">
        <Reveal>
          <h2 className="mb-8 text-center text-xl font-semibold leading-6 tracking-[-0.4px] text-white">
            What Happens Next
          </h2>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-3">
          {nextSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 90} className="text-center">
              {/* The connector runs from this badge to the next one, crossing
                  the column gap, and is suppressed on the last step so the
                  count stays editable. */}
              <div className="relative flex justify-center">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-sm font-bold tracking-[-0.42px] text-[rgb(var(--d-accent))]"
                  style={{
                    backgroundColor: "rgb(var(--d-accent) / 0.06)",
                    border: "1px solid rgb(var(--d-accent) / 0.15)",
                  }}
                >
                  {step.number}
                </span>
                {i < nextSteps.length - 1 && (
                  <span
                    className="absolute top-1/2 hidden h-px sm:block"
                    aria-hidden
                    style={{
                      left: "calc(50% + 2.25rem)",
                      right: "calc(-50% - 0.25rem)",
                      backgroundColor: "rgb(var(--d-accent) / 0.3)",
                    }}
                  />
                )}
              </div>

              <h3 className="mt-3 text-sm font-semibold tracking-[-0.28px] text-white">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-4 tracking-[-0.12px] text-white/50">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* ---------------------------------------------- 05 Contact method cards */}
    <section className="border-t border-white/[0.06] py-12">
      <div className="d-shell grid gap-6 md:grid-cols-3">
        {contactMethods.map((method, i) => {
          const Icon = methodIcons[method.icon];
          const external = method.href.startsWith("http");

          return (
            <Reveal key={method.label + method.value} delay={i * 80}>
              <a
                href={method.href}
                {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                className="d-card flex items-center gap-4 rounded-2xl p-4 transition-colors duration-300 hover:border-[color:rgb(var(--d-accent)/0.4)]"
              >
                <span
                  className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: "rgb(var(--d-accent) / 0.1)" }}
                >
                  <Icon className="h-5 w-5 text-[rgb(var(--d-accent))]" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.6px] text-white/40">
                    {method.label}
                  </p>
                  <p className="truncate text-base font-medium tracking-[0.16px] text-white">
                    {method.value}
                  </p>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>

    {/* ------------------------------------- 06 Form + offices + follow + call */}
    <section id="contact-form" className="scroll-mt-20 py-24">
      <div className="d-shell">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left — the form */}
          <div>
            <Reveal>
              <h2 className="mb-8 text-[clamp(1.75rem,3vw,40px)] font-semibold leading-[1.15] tracking-[-1px] text-white">
                Send Us a Message
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <ContactForm />
            </Reveal>
          </div>

          {/* Right — offices */}
          <div>
            <Reveal>
              <h2 className="mb-8 text-[clamp(1.75rem,3vw,40px)] font-semibold leading-[1.15] tracking-[-1px] text-white">
                Our Offices
              </h2>
            </Reveal>

            <div className="space-y-6">
              {offices.map((office, i) => (
                <Reveal key={office.city} delay={80 + i * 90}>
                  <div className="d-card relative rounded-3xl p-8">
                    {office.badge && (
                      <span
                        className="absolute right-6 top-6 rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-[1px] text-[rgb(var(--d-accent))]"
                        style={{ backgroundColor: "rgb(var(--d-accent) / 0.12)" }}
                      >
                        {office.badge}
                      </span>
                    )}

                    <h3 className="text-xl font-medium text-white/90">{office.city}</h3>

                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[1px] text-white/40">
                      Phone &amp; WhatsApp
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-4">
                      <a
                        href={`tel:${dial(office.phone)}`}
                        className="text-base text-[rgb(var(--d-accent))] transition-opacity hover:opacity-80"
                      >
                        {office.phone}
                      </a>
                      {/* Same line as the number above — one number serves both. */}
                      <a
                        href={`https://wa.me/${dial(office.phone).replace("+", "")}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-sm text-white/40 transition-colors hover:text-white/70"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </a>
                    </div>

                    <a
                      href={`mailto:${office.email}`}
                      className="mt-4 block text-base text-[rgb(var(--d-accent))] transition-opacity hover:opacity-80"
                    >
                      {office.email}
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Follow us — full width, centred, below both columns */}
        <div className="mt-16 text-center">
          <Reveal>
            <h2 className="text-xl font-semibold leading-6 tracking-[-0.4px] text-white">
              Follow Us
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-6 flex justify-center gap-4">
              {SOCIAL.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-white/70 transition-colors hover:text-white"
                    style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Prefer to talk */}
        <Reveal delay={120}>
          <div className="d-card mx-auto mt-12 max-w-xl rounded-3xl p-8 text-center">
            <h3 className="text-xl font-semibold leading-6 tracking-[-0.4px] text-white">
              {preferToTalk.heading}
            </h3>
            <p className="mt-3 text-sm leading-6 tracking-[-0.14px] text-white/60">
              {preferToTalk.body}
            </p>
            {/* WhatsApp until scheduled booking exists — `preferToTalk.href`
                is the single place to point this at a scheduler later. */}
            <a
              href={preferToTalk.href}
              target="_blank"
              rel="noreferrer noopener"
              className="d-btn-outline mt-6"
            >
              {preferToTalk.button} <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>

    {/* ---------------------------------------------------------------- 07 FAQ */}
    <Faq />
  </PageLayout>
);

export default Contact;
