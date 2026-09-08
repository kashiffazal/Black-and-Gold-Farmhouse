import { PageHero } from "../../../components/page-hero";
import { FAQClientView } from "./components/1-faq-client";
import { FAQConciergeBar } from "./components/2-faq-concierge-bar";
import { PreFooterCta } from "../../../components/pre-footer-cta";

/**
 * FAQ page metadata - SEO optimized
 */
export const metadata = {
  title: "Frequently Asked Questions - Black Gold Farmhouse",
  description:
    "Official FAQ for Black Gold Farmhouse: rate list (September-November 2026), pool depth & timing, generator backup policy, maximum capacity, and reservation rules.",
};

/**
 * FAQPage - Redesigned Luxury FAQ Page.
 */
export default function FAQPage() {
  return (
    <div className="min-h-screen">
      {/* ── Reusable Page Hero Banner ───────────────────────────── */}
      <PageHero
        badgeText="24/7 CONCIERGE HELP & POLICIES"
        title="Frequently Asked"
        highlightTitle="Questions"
        description="Find clear answers regarding rate list packages, pool depth, generator fuel policy, guest limits, and reservation rules at Black Gold Farmhouse."
        breadcrumbText="FAQ"
        bgImage="/images/9.jpeg"
        bgAlt="Black Gold Farmhouse lawns background"
      />

      {/* ── Interactive Search & Category Filter Section ────────── */}
      <FAQClientView />

      {/* ── Direct WhatsApp Concierge Assistance Bar ────────────── */}
      <FAQConciergeBar />

      {/* ── Reusable Pre-Footer CTA with Video Background ──────── */}
      <PreFooterCta
        tag="READY TO ESCAPE?"
        title="Reserve Your"
        highlightTitle="Luxury Stay"
        titleAfter=""
        description="Experience Karachi's premier private farmhouse. Book your preferred date today before weekend slots fill up."
        primaryCtaLabel="BOOK NOW"
        primaryCtaHref="/book-now"
        secondaryCtaLabel="CONTACT CONCIERGE"
        secondaryCtaHref="/contact"
      />
    </div>
  );
}
