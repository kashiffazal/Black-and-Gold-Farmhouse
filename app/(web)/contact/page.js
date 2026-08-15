import Link from "next/link";
import { Phone, MessageSquare, Navigation } from "lucide-react";
import { PageHero } from "../../../components/page-hero";
import { ContactTouchpoints } from "./components/1-contact-touchpoints";
import { ContactGuaranteeSection } from "./components/2-contact-guarantee";
import { ContactMapSection } from "./components/3-contact-map";
import { PreFooterCta } from "../../../components/pre-footer-cta";

/**
 * Contact page metadata - SEO optimized
 */
export const metadata = {
  title: "Bespoke Concierge & Contact - Black Gold Farmhouse",
  description:
    "Contact Black Gold Farmhouse Karachi. Phone & WhatsApp: +92 333 2973045. Google Maps location link: Goth Ghulam Mohammad Jokhio Goth, Gadap Town, Karachi.",
};

const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/rKQcQ96cM2bsT7ne9?g_st=ipc";
const WHATSAPP_LINK = "https://wa.me/923332973045?text=Hello%20Black%20Gold%20Farmhouse,%20I%20would%20like%20to%20inquire%20about%20booking%20dates.";

/**
 * ContactPage - Ultra-Luxury Contact Experience using modular sections.
 */
export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* 1. Luxury Page Hero */}
      <PageHero
        badgeText="24/7 EXECUTIVE CONCIERGE DESK"
        title="Connect With"
        highlightTitle="Bespoke Luxury"
        description="Whether you are reserving a family getaway, an overnight weekend retreat, or a grand celebration - our concierge desk ensures seamless personal attention."
        breadcrumbText="Contact"
        bgImage="/images/10.jpeg"
        bgAlt="Black Gold Farmhouse luxury night illuminated entrance arches"
      >
        {/* Quick Action Floating Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <a
            href="tel:+923332973045"
            className="btn-gold px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-2"
          >
            <Phone className="w-4 h-4" /> Call +92 333 2973045
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600/90 hover:bg-emerald-600 text-white font-semibold text-xs uppercase tracking-[0.2em] px-6 py-3 rounded-md transition-all shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" /> WhatsApp Instant Chat
          </a>
          <a
            href={GOOGLE_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card/80 hover:bg-card border border-border text-foreground text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3 rounded-md transition-all flex items-center gap-2 backdrop-blur-md"
          >
            <Navigation className="w-4 h-4 text-gold" /> Maps Directions
          </a>
        </div>
      </PageHero>

      {/* 2. Executive Concierge Touchpoints Grid */}
      <ContactTouchpoints />

      {/* 3. Bespoke Reservation & Inquiry Console (Left 5-Cols 2 Feature Cards + Right 7-Cols Form) */}
      <ContactGuaranteeSection />

      {/* 4. Google Maps Location Section */}
      <ContactMapSection />

      {/* 5. Pre-Footer CTA */}
      <PreFooterCta
        tag="DIRECT RESERVATION"
        title="Prefer WhatsApp"
        highlightTitle="Booking?"
        titleAfter=""
        description="Connect directly with our reservation team on WhatsApp for fast response and instant availability confirmation."
        primaryCtaLabel="WHATSAPP US"
        primaryCtaHref="https://wa.me/923332973045?text=Hello%20Black%20Gold%20Farmhouse,%20I%20would%20like%20to%20inquire%20about%20booking%20dates."
        secondaryCtaLabel="VIEW RATE LIST"
        secondaryCtaHref="/packages"
      />
    </div>
  );
}
