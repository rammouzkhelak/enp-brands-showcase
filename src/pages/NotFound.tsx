import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageLayout from "../components/PageLayout";

const NotFound = () => (
  <PageLayout title="Page not found — ENP Brands">
    <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-[60px]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 900px 420px at 50% 0%, rgb(var(--d-accent) / 0.13) 0%, rgba(0,0,0,0) 70%)",
        }}
      />

      <div className="d-shell relative py-20 text-center">
        <p className="d-eyebrow">404</p>
        <h1 className="d-h1 d-h1-sentence mx-auto mt-5 max-w-2xl">
          <span className="d-h1-fill">We couldn&rsquo;t find that page</span>
        </h1>
        <p className="d-lede mx-auto mt-6 max-w-lg">
          The link may be out of date. Try the portfolio, or head back to the homepage.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="d-btn-solid">
            Back to home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/portfolio" className="d-btn-outline">
            View the portfolio
          </Link>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default NotFound;
