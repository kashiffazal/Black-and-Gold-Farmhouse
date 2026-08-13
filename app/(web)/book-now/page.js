import React from "react";
import { PageHero } from "../../../components/page-hero";
import { ReservationConsoleSection } from "./components/1-reservation-console-section";
import { BookNowPromises } from "./components/2-book-now-promises";
import { PreFooterCta } from "../../../components/pre-footer-cta";

/**
 * Book Now page metadata - SEO optimized
 */
export const metadata = {
  title: "Book Now & Instant Reservation - Black Gold Farmhouse",
  description:
    "Official online reservation portal for Black Gold Farmhouse Karachi. Select 22H Weekend/Weekday, 10H Day/Night slots, or Grand Event packages with instant WhatsApp confirmation.",
};

/**
 * BookNow Page — Executive Online Reservation Portal using modular section components.
 */
export default function BookNowPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* 1. Page Hero Banner */}
      <PageHero
        badgeText="OFFICIAL ONLINE RESERVATIONS"
        title="Reserve Your"
        highlightTitle="Private Estate"
        description="Select your preferred package slot, date, and guest count. Our executive concierge team will verify availability and send instant confirmation within 15 minutes."
        breadcrumbText="Book Now"
        bgImage="/images/18.jpeg"
        bgAlt="Black Gold Farmhouse pergola night ambiance"
      />

      {/* 2. Main Reservation Console Section Component */}
      <ReservationConsoleSection />

      {/* 3. The Black Gold Advantage Perks Grid */}
      <BookNowPromises />

      {/* 4. Pre-Footer CTA with Video Background */}
      <PreFooterCta
        tag="INSTANT RESPONSE"
        title="Need Help Choosing a"
        highlightTitle="Package?"
        titleAfter=""
        description="Our reservation officers are available 24/7 on WhatsApp to help tailor your family picnic or weekend retreat."
        primaryCtaLabel="WHATSAPP CONCIERGE"
        primaryCtaHref="https://wa.me/923332973045?text=Hello%20Black%20Gold%20Farmhouse,%20I%20need%20help%20choosing%20a%20package."
        secondaryCtaLabel="CONTACT PAGE"
        secondaryCtaHref="/contact"
      />
    </div>
  );
}
