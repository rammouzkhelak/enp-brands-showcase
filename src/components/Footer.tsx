import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { brands } from "../data/brands";

const Footer: React.FC = () => (
  <footer className="bg-ink text-white">
    <div className="shell py-16 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            Entertainment &amp; Nursery Products. We represent and distribute trusted international
            family and children's brands across the region.
          </p>
          <a
            href="https://www.instagram.com/mibebe.lb/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-ink"
          >
            <Instagram className="h-4 w-4" />
          </a>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Site</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Portfolio", path: "/portfolio" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="text-white/70 transition-colors hover:text-white">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Brands</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link
                  to={`/portfolio/${brand.slug}`}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {brand.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3 text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
              <span>Beirut, Lebanon</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
              <a href="mailto:info@enp-brands.com" className="text-white/70 transition-colors hover:text-white">
                info@enp-brands.com
              </a>
            </li>
            <li>
              <a
                href="https://mibebe.store/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/70 transition-colors hover:text-white"
              >
                mibebe.store <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ENP Brands. All rights reserved.</p>
        <p>Brand names, logos and trademarks are the property of their respective owners.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
