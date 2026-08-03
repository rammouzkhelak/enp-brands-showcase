import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageLayout from "../components/PageLayout";

const NotFound = () => (
  <PageLayout title="Page not found — ENP Brands">
    <section className="flex min-h-[70vh] items-center bg-sand pt-[72px]">
      <div className="shell py-20 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-lg mx-auto mt-5 max-w-2xl text-ink">
          We couldn't find that page.
        </h1>
        <p className="lede mx-auto mt-6 max-w-lg">
          The link may be out of date. Try the portfolio, or head back to the homepage.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            Back to home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/portfolio" className="btn-ghost">
            View the portfolio
          </Link>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default NotFound;
