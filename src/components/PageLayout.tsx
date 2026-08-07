import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import DarkNav from "./dark/DarkNav";
import DarkFooter from "./dark/DarkFooter";

interface PageLayoutProps {
  children: React.ReactNode;
  /** Page title written to document.title. */
  title?: string;
  description?: string;
}

const setMeta = (name: string, content: string) => {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
};

/**
 * The one layout for every route: dark chrome, scroll reset and per-page
 * `<title>`/meta.
 *
 * The `.enp-dark` wrapper carries the theme tokens and component classes
 * defined in `index.css`. It used to scope the dark theme to About and Contact
 * only; now that the whole site is dark it wraps everything, and the class is
 * kept as the single hook the dark component styles hang off.
 */
const PageLayout: React.FC<PageLayoutProps> = ({ children, title, description }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (title) document.title = title;
    if (description) setMeta("description", description);
  }, [title, description]);

  return (
    <div className="enp-dark flex min-h-screen flex-col">
      <DarkNav />
      <main className="flex-1">{children}</main>
      <DarkFooter />
    </div>
  );
};

export default PageLayout;
