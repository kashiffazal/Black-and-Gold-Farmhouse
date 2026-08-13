"use client";

import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "../../../../components/reveal";
import { GoldButton } from "../../../../components/gold-button";

/* ────────────────────────────────────────────────────────────────────
 * Authentic Experience Pillars Data (From site-sample/images & packages.jpeg)
 * ────────────────────────────────────────────────────────────────── */
const EXPERIENCE_PILLARS = [
  {
    id: "aquatic",
    tag: "Pools & Water Features",
    title: "Big Adult & Kids Pool with Slides",
    subtitle: "Crystal-clear adult pool (3.5 - 5.75 ft depth) & kids fun splash slides",
    desc: "Experience pure aquatic indulgence at Black Gold Farmhouse. Our property features a spacious adult swimming pool ranging from 3.5 to 5.75 feet in depth, paired with a dedicated kids pool featuring water slides, a fish pond, wall fountain, and fresh running water with sprinkler showers.",
    bullets: [
      "Big Adult Pool with 3.5 to 5.75 ft depth",
      "Dedicated Kids Pool equipped with fun slides",
      "Fish Pond & Wall Fountain water features",
      "Sprinkler showers & advanced pool filtration system",
      "Poolside lounge & Miami relaxation chairs",
    ],
    img1: "/images/1.jpeg",
    img2: "/images/7.jpeg",
    reverse: false,
  },
  {
    id: "gaming",
    tag: "Indoor & Outdoor Games",
    title: "Snooker, Carrom & Kids Play Area",
    subtitle: "Air-conditioned indoor games room & outdoor activity zones",
    desc: "Whether you crave high-stakes indoor snooker matches or outdoor family game sessions, we have it all. Play on a full-size snooker table in our AC room, try Carrom board, Foosball, and Ludo, or let the kids enjoy swings, slides, merry-go-round, and see-saw.",
    bullets: [
      "Air-conditioned games room with full-size Snooker table",
      "Carrom Board, Foosball (Fuss ball) & Ludo setup",
      "Kids Play Area: Swings, Slides, Merry-Go-Round & See-Saw",
      "Colorful hand-painted cartoon wall murals for kids",
      "Shaded seating for spectators and parents",
    ],
    img1: "/images/4.jpeg",
    img2: "/images/12.jpeg",
    reverse: true,
  },
  {
    id: "culinary",
    tag: "Feast & Pergola Sitting",
    title: "BBQ Station & Pergola Lounges",
    subtitle: "Live grilling pits and 2-3 traditional covered pergolas",
    desc: "Gather your family around our live BBQ pit station. Enjoy sizzling kebabs and grilled delicacies in our 2-3 spacious pergolas outfitted with traditional charpais and comfy seating under shade and night lights.",
    bullets: [
      "Dedicated Live BBQ Pit Station for charcoal grilling",
      "2-3 Pergolas & covered outdoor sitting areas",
      "Traditional charpais & royal cushion seating",
      "Full kitchen access with Stove & Deep Freezer",
      "Spacious dining areas for up to 35+ guests",
    ],
    img1: "/images/5.jpeg",
    img2: "/images/18.jpeg",
    reverse: false,
  },
  {
    id: "suites",
    tag: "Royal Comfort",
    title: "Luxurious AC Bedrooms & Royal Lounge",
    subtitle: "Velvet upholstered bedroom suites & carved gold chair sitting",
    desc: "Unwind in true luxury. Black Gold Farmhouse features 2 spacious Air-Conditioned bedrooms with attached modern bathrooms, velvet geometric upholstered wall panels, gold accents, and a royal lounge area for comfortable family overnight stays.",
    bullets: [
      "2 Air-Conditioned luxury bedrooms with attached bathrooms",
      "Velvet upholstered headboard walls & gold decorative trims",
      "Royal indoor lounge with carved golden armchairs",
      "Heavy duty backup generator & fuel included",
      "High-speed Wi-Fi & modern lighting ambiance",
    ],
    img1: "/images/11.jpeg",
    img2: "/images/8.jpeg",
    reverse: true,
  },
];

/**
 * ExperiencePillars — Extracted exact pillars component from original page code.
 */
export function ExperiencePillars() {
  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28 relative z-10">
        {EXPERIENCE_PILLARS.map((pillar) => (
          <Reveal key={pillar.id}>
            <div
              id={pillar.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                pillar.reverse ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Text column */}
              <div
                className={`lg:col-span-6 ${
                  pillar.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-3">
                  {pillar.tag}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-3">
                  {pillar.title}
                </h2>
                <p className="text-foreground/80 text-sm font-medium mb-6">
                  {pillar.subtitle}
                </p>
                <p className="text-foreground/70 text-sm leading-relaxed mb-8">
                  {pillar.desc}
                </p>

                <ul className="space-y-3 mb-8">
                  {pillar.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start text-sm text-foreground/80"
                    >
                      <Check className="w-4 h-4 text-gold mr-3 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <GoldButton href="/packages" variant="outline">
                  View Rate List
                </GoldButton>
              </div>

              {/* Media column (Dual image composition) */}
              <div
                className={`lg:col-span-6 relative ${
                  pillar.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  {/* Primary large image */}
                  <div className="relative rounded-lg overflow-hidden border border-border shadow-2xl aspect-[4/3]">
                    <Image
                      src={pillar.img1}
                      alt={pillar.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>

                  {/* Secondary overlapping thumbnail */}
                  <div className="absolute -bottom-8 -right-4 sm:-right-8 w-1/2 aspect-[4/3] rounded-lg overflow-hidden border-2 border-gold shadow-2xl hidden sm:block">
                    <Image
                      src={pillar.img2}
                      alt={`${pillar.title} detail`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
