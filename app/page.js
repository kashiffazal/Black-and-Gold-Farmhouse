import HomeHero from "./(web)/home/1-home-hero";
import HomeAbout from "./(web)/home/2-home-about";
import HomeCinematicBanner from "./(web)/home/3-home-cinematic-banner";
import HomeFeaturedExperiences from "./(web)/home/4-home-featured-experiences";
import HomeTestimonials from "./(web)/home/5-home-testimonials";
import HomeFeaturedPackages from "./(web)/home/6-home-featured-packages";
import HomeVideoReel from "./(web)/home/7-home-video-reel";
import HomeBookingForm from "./(web)/home/8-home-booking-form";
import HomeGalleryPreview from "./(web)/home/9-home-gallery-preview";
import { PreFooterCta } from "../components/pre-footer-cta";

/**
 * Home Page - Black Gold Farmhouse
 * Orchestrates modular page sections imported directly from app/components/
 */
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HomeHero />

      {/* About Section */}
      <HomeAbout />

      {/* Cinematic Golden Hour Banner */}
      <HomeCinematicBanner />

      {/* Featured Experiences Grid */}
      <HomeFeaturedExperiences />

      {/* Testimonials Marquee */}
      <HomeTestimonials />

      {/* Featured Rate List Packages */}
      <HomeFeaturedPackages />

      {/* Video Reel Showcase */}
      <HomeVideoReel />

      {/* Booking Form Console */}
      <HomeBookingForm />

      {/* Gallery Preview */}
      <HomeGalleryPreview />

      {/* Pre-Footer CTA */}
      <PreFooterCta bgImage="/images/1.jpeg" />
    </div>
  );
}
