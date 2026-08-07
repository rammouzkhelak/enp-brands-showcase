import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, ChevronLeft, Menu, X } from "lucide-react";
import { brands } from "../../data/brands";
import { LOGO, navItems } from "../../data/site";

/**
 * Fixed dark header cloned from the Artists & More nav. Site-wide chrome —
 * every route renders this via `PageLayout`.
 *
 * Transparent at the top of the page, swapping to a blurred solid bar once
 * scrolled — the source's `transition-all duration-300` behaviour.
 *
 * Only ENP's real routes appear. The one `⌄` item is Portfolio, whose mega-menu
 * lists the six brands we actually have pages for.
 */
const DarkNav: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerExpanded, setDrawerExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[rgb(10,10,10)]/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto h-[60px] max-w-[1280px] px-6 sm:px-8">
          <div className="flex h-full items-center justify-between">
            {/* Back chevron + mark. No chevron on home — there is nothing to go back to. */}
            <div className="flex items-center gap-2">
              {pathname !== "/" && (
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Go back"
                  className="-ml-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}
              <Link
                to="/"
                aria-label="ENP Brands — home"
                className="inline-flex items-center transition-opacity duration-300 hover:opacity-80"
              >
                <img src={LOGO} alt="ENP Brands" className="h-9 w-auto sm:h-10" />
              </Link>
            </div>

            {/* Desktop links */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => item.hasMenu && setMenuOpen(true)}
                  onMouseLeave={() => item.hasMenu && setMenuOpen(false)}
                >
                  <Link
                    to={item.path}
                    className={`relative flex items-center gap-1 whitespace-nowrap px-3 py-2 text-xs font-semibold uppercase tracking-[1.8px] transition-colors duration-300 ${
                      isActive(item.path)
                        ? "text-[rgb(200,150,62)]"
                        : "text-white hover:text-[rgb(200,150,62)]"
                    }`}
                  >
                    {item.label}
                    {item.hasMenu && (
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-300 ${
                          menuOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                    {isActive(item.path) && (
                      <span className="absolute inset-x-3 bottom-0 h-0.5 bg-[rgb(200,150,62)]" />
                    )}
                  </Link>
                </div>
              ))}

              <Link
                to="/contact"
                className="d-btn-outline ml-4 h-auto"
              >
                Get in touch &gt;
              </Link>
            </nav>

            {/* Mobile trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Toggle menu"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center text-white lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mega-menu — always mounted, toggled by opacity + visibility so the fade
          stays smooth (matching the source implementation). */}
      <div
        onMouseEnter={() => setMenuOpen(true)}
        onMouseLeave={() => setMenuOpen(false)}
        className={`fixed inset-x-0 top-[60px] z-40 hidden border-b border-white/[0.12] bg-[rgba(13,10,12,0.95)] backdrop-blur-md transition-all duration-200 lg:block ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-6 py-5 sm:px-8">
          <div className="grid grid-cols-4 gap-x-8">
            {brands.map((brand) => (
              <Link
                key={brand.slug}
                to={`/portfolio/${brand.slug}`}
                className="py-1.5 text-[13px] text-white/60 transition-colors hover:text-white"
              >
                {brand.name}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
            <p className="text-[11px] text-white/25">
              Pick a brand to see its full range and story.
            </p>
            <Link
              to="/portfolio"
              className="text-[11px] font-semibold uppercase tracking-[1.65px] text-[rgb(200,150,62)] transition-opacity hover:opacity-80"
            >
              View all brands &gt;
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-[rgb(10,10,10)] lg:hidden">
          <div className="flex h-[60px] flex-shrink-0 items-center justify-between px-6">
            <img src={LOGO} alt="ENP Brands" className="h-9 w-auto" />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6">
            {navItems.map((item) => (
              <div key={item.path} className="border-b border-white/[0.08]">
                <div className="flex items-center justify-between">
                  <Link
                    to={item.path}
                    className={`flex flex-1 items-center gap-3 py-4 text-base ${
                      isActive(item.path)
                        ? "border-l-2 border-[rgb(200,150,62)] pl-3 text-[rgb(200,150,62)]"
                        : "text-white"
                    }`}
                  >
                    {item.label}
                    {isActive(item.path) && (
                      <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[rgb(200,150,62)]">
                        You're here
                      </span>
                    )}
                  </Link>
                  {item.hasMenu && (
                    <button
                      type="button"
                      onClick={() => setDrawerExpanded((v) => !v)}
                      aria-label="Show brands"
                      aria-expanded={drawerExpanded}
                      className="flex h-11 w-11 items-center justify-center text-white/70"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          drawerExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.hasMenu && drawerExpanded && (
                  <div className="pb-3 pl-4">
                    {brands.map((brand) => (
                      <Link
                        key={brand.slug}
                        to={`/portfolio/${brand.slug}`}
                        className="block py-2 text-sm text-white/60"
                      >
                        {brand.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex-shrink-0 px-6 pb-8 pt-4">
            <Link to="/contact" className="d-btn-outline w-full">
              Get in touch &gt;
            </Link>
            <p className="mt-4 text-center text-[11px] text-white/40">
              © {new Date().getFullYear()} ENP Brands
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default DarkNav;
