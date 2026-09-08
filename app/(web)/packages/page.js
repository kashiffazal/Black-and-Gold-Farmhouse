import { PageHero } from "../../../components/page-hero";
import { PackagesValueProps } from "./components/1-packages-value-props";
import { PackagesFilterClient } from "./components/2-packages-client";
import { PreFooterCta } from "../../../components/pre-footer-cta";

/**
 * Packages page metadata - SEO optimized
 */
export const metadata = {
  title: "Packages & Official Rate List - Black Gold Farmhouse",
  description:
    "Official rate list (September-November 2026) for Black Gold Farmhouse Karachi: 22-hour overnight slots, 10-hour day/night slots, and event charges with generator included.",
};

/**
 * PackagesPage - Packages & Official Rate List page using modular sections.
 */
export default function PackagesPage() {
  return (
    <div className="min-h-screen">
      {/* 1. Reusable Hero Banner */}
      <PageHero
        title="Official Rate List &"
        highlightTitle="Packages"
        description="Official rates (September-November 2026) for 22-hour overnight stays, 10-hour day/night slots, and grand event bookings."
        breadcrumbText="Packages"
        bgImage="/images/7.jpeg"
        bgAlt="Black Gold Farmhouse pool and estate"
      />

      {/* 2. Value Proposition Guarantees Component */}
      <PackagesValueProps />

      {/* 3. Interactive Packages & Comparison Section Component */}
      <PackagesFilterClient />

      {/* 4. Reusable Pre-Footer CTA */}
      <PreFooterCta
        tag="READY TO BOOK?"
        title="Reserve Your"
        highlightTitle="Dates Today"
        titleAfter=""
        description="Contact our team to verify availability for your preferred date and lock in your reservation."
        primaryCtaLabel="BOOK NOW"
        primaryCtaHref="/book-now"
        secondaryCtaLabel="CONTACT US"
        secondaryCtaHref="/contact"
      />
    </div>
  );
}
