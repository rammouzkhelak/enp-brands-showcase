import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { LOGO, navItems } from "../../data/site";

/**
 * Fixed dark header cloned from the Artists & More nav. Site-wide chrome —
 * every route renders this via `PageLayout`.
 *
 * Transparent at the top of the page, swapping to a blurred solid bar once
 * scrolled — the source's `transition-all duration-300` behaviour.
 *
 * Only ENP's real routes appear, and every one is a plain link. The source's
 * hover mega-menu under Portfolio was dropped: with six brands it added a
 * hover trap without adding a shortcut the portfolio page doesn't already give.
 */
const DarkNav: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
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
            <div className="flex items-center gap-2">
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
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center whitespace-nowrap px-3 py-2 text-xs font-semibold uppercase tracking-[1.8px] transition-colors duration-300 ${
                    isActive(item.path)
                      ? "text-[rgb(var(--d-accent))]"
                      : "text-white hover:text-[rgb(var(--d-accent))]"
                  }`}
                >
                  {item.label}
                  {isActive(item.path) && (
                    <span className="absolute inset-x-3 bottom-0 h-0.5 bg-[rgb(var(--d-accent))]" />
                  )}
                </Link>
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
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 py-4 text-base ${
                    isActive(item.path)
                      ? "border-l-2 border-[rgb(var(--d-accent))] pl-3 text-[rgb(var(--d-accent))]"
                      : "text-white"
                  }`}
                >
                  {item.label}
                  {isActive(item.path) && (
                    <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[rgb(var(--d-accent))]">
                      You're here
                    </span>
                  )}
                </Link>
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
