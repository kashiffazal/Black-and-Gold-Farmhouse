"use client";

import React from "react";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    quote:
      "Absolutely stunning property. The attention to detail made our family reunion unforgettable.",
    name: "Sarah Ahmed",
    event: "Family Reunion",
  },
  {
    quote:
      "The kids had the time of their lives at the pool while we relaxed. Pure bliss!",
    name: "Usman & Fatima",
    event: "Weekend Getaway",
  },
  {
    quote:
      "We celebrated our anniversary here. The bonfire and catering were world class.",
    name: "Ali Raza",
    event: "Anniversary",
  },
  {
    quote:
      "Best corporate retreat we've ever organized. The team loved every minute.",
    name: "Ayesha Khan",
    event: "Corporate Event",
  },
  {
    quote:
      "Absolutely stunning property. The attention to detail made our family reunion unforgettable.",
    name: "Sarah Ahmed",
    event: "Family Reunion",
  },
  {
    quote:
      "The kids had the time of their lives at the pool while we relaxed. Pure bliss!",
    name: "Usman & Fatima",
    event: "Weekend Getaway",
  },
];

/**
 * HomeTestimonials - Section 6.6: Guest Stories Marquee
 * Continuous infinite marquee track with guest review cards.
 */
export default function HomeTestimonials() {
  return (
    <section className="py-24 bg-background overflow-hidden relative border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6">
          Guest Stories
        </p>
        <h2 className="font-display text-4xl sm:text-5xl text-foreground">
          Words from Our Guests
        </h2>
      </div>
      <div className="w-full relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
        <div className="marquee-track space-x-8 px-4 flex">
          {REVIEWS.map((t, idx) => (
            <div
              key={idx}
              className="w-[350px] md:w-[450px] shrink-0 bg-card p-8 rounded-md border border-border shadow-sm"
            >
              <div className="flex text-gold mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-card-foreground/80 text-lg italic mb-8">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="font-bold text-card-foreground">{t.name}</p>
                <p className="text-sm text-card-foreground/50">{t.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
