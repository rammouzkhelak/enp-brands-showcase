import React, { useState } from "react";
import { EMAIL, countries, subjects } from "../../data/site";

/**
 * "Send Us a Message" form.
 *
 * Field list, order and required flags are a 1:1 clone of the source, including
 * the `website` honeypot at index 0.
 *
 * There is no backend on this site, so a valid submission opens the visitor's
 * mail client with the message pre-filled — the same approach the previous
 * contact page used, rather than pretending to POST somewhere.
 */
const ContactForm: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    // Honeypot: a real visitor never sees this field, so anything in it is a bot.
    if (data.get("website")) return;

    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Country: ${data.get("country")}`,
      `Phone: ${data.get("phone") || "—"}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `${data.get("subject")} — enquiry from ${data.get("name")}`
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/*
        Honeypot spam trap. Kept off-screen rather than display:none — some bots
        skip hidden fields, which is the whole point of the trap.
      */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <input
          type="text"
          name="name"
          required
          placeholder="Full Name *"
          className="d-field"
          aria-label="Full name"
        />
        <input
          type="email"
          name="email"
          required
          placeholder="Email Address *"
          className="d-field"
          aria-label="Email address"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="country" className="d-field-label mb-1.5">
            Country *
          </label>
          <select id="country" name="country" required defaultValue="" className="d-select">
            <option value="" disabled>
              Select country...
            </option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col justify-end">
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="d-field"
            aria-label="Phone number"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="d-field-label mb-1.5">
          Subject *
        </label>
        <select id="subject" name="subject" required defaultValue="" className="d-select">
          <option value="" disabled>
            Select subject...
          </option>
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      <textarea
        name="message"
        required
        rows={6}
        placeholder="Your Message *"
        className="d-field resize-y"
        aria-label="Your message"
      />

      <button type="submit" className="d-btn-outline w-full">
        Send message
      </button>

      {sent && (
        <p className="text-center text-sm text-white/60">
          Your email client should have opened with the message ready to send, addressed to{" "}
          {EMAIL}.
        </p>
      )}
    </form>
  );
};

export default ContactForm;
