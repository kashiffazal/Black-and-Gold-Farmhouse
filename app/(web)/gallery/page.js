import { PageHero } from "../../../components/page-hero";
import { GalleryWithFilterClient } from "./1-gallery-client";
import { PreFooterCta } from "../../../components/pre-footer-cta";

/**
 * Gallery page metadata - SEO optimized
 */
export const metadata = {
  title: "Photos & Videos Gallery - Black Gold Farmhouse",
  description:
    "Explore authentic high-resolution photos and video tours of Black Gold Farmhouse: adult & kids pool, snooker room, large lawns, pergolas, AC bedrooms, and ambient night lighting.",
};

/**
 * GalleryPage — Photos & Videos Gallery using modular sections.
 */
export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      {/* 1. Reusable Hero Banner */}
      <PageHero
        title="Photos & Videos"
        highlightTitle="Gallery"
        description="Explore authentic photos and video tours of Black Gold Farmhouse - featuring our swimming pools, snooker lounge, sprawling lawns, and luxury AC suites."
        breadcrumbText="Gallery"
        bgImage="/images/9.jpeg"
        bgAlt="Black Gold Farmhouse authentic estate view"
      />

      {/* 2. Gallery Section with Category & Media Filters Component */}
      <GalleryWithFilterClient />

      {/* 3. Reusable Pre-Footer CTA */}
      <PreFooterCta
        tag="LOVE WHAT YOU SEE?"
        title="Experience It"
        highlightTitle="In Person"
        titleAfter=""
        description="Pictures and videos only tell half the story. Book your stay and discover every breathtaking detail of Black Gold Farmhouse firsthand."
        primaryCtaLabel="BOOK YOUR STAY"
        primaryCtaHref="/book-now"
        secondaryCtaLabel="CONTACT US"
        secondaryCtaHref="/contact"
      />
    </div>
  );
}
