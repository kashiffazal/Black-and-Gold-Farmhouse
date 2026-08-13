import { PageHero } from "../../../components/page-hero";
import { ExperienceAfterHero } from "./components/1-experience-after-hero";
import { ExperiencePillars } from "./components/2-experience-pillars";
import { ExperienceTimeline } from "./components/3-experience-timeline";
import { PreFooterCta } from "../../../components/pre-footer-cta";

/**
 * Experience page metadata — SEO optimized
 */
export const metadata = {
  title: "The Experience — Black Gold Farmhouse",
  description:
    "Discover world-class amenities at Black Gold Farmhouse: Big adult pool (3.5-5.75 ft) & kids pool with slides, AC snooker room, carrom & foosball, fish pond & wall fountain, BBQ pit, and royal AC suites.",
};

/**
 * ExperiencePage — Luxury Experience overview page using modular sections.
 */
export default function ExperiencePage() {
  return (
    <div className="min-h-screen">
      {/* 1. Reusable Hero Banner */}
      <PageHero
        title="The Farmhouse"
        highlightTitle="Experience"
        description="Discover all authentic amenities crafted for your family: big adult pool, kids slides, AC snooker lounge, pergolas, BBQ pit, and luxury bedroom suites."
        breadcrumbText="Experience"
        bgImage="/images/9.jpeg"
        bgAlt="Black Gold Farmhouse authentic estate view"
      />

      {/* 2. Quick Experience Icons Bar */}
      <ExperienceAfterHero />

      {/* 3. Experience Pillars Sections */}
      <ExperiencePillars />

      {/* 4. Timeline Section: A Day at Black Gold */}
      <ExperienceTimeline />

      {/* 5. Reusable Pre-Footer CTA */}
      <PreFooterCta
        tag="PLAN YOUR STAY"
        title="Ready to Experience"
        highlightTitle="Luxury?"
        titleAfter=""
        description="Book your 10-hour or 22-hour stay at Black Gold Farmhouse and enjoy every amenity in complete privacy."
        primaryCtaLabel="BOOK NOW"
        primaryCtaHref="/book-now"
        secondaryCtaLabel="EXPLORE RATES"
        secondaryCtaHref="/packages"
      />
    </div>
  );
}
