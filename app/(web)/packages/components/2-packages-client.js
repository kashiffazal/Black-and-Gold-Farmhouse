"use client";

import React, { useState } from "react";
import { Reveal } from "../../../../components/reveal";
import {
  Check,
  Sparkles,
  Clock,
  Users,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { GoldButton } from "../../../../components/gold-button";

/* ────────────────────────────────────────────────────────────────────
 * Authentic Rate List Data - September-November 2026 (From official rate sheet)
 * ────────────────────────────────────────────────────────────────── */

// 22 Hours Slots
const TWENTY_TWO_HOUR_PACKAGES = [
  {
    title: "22 Hours Weekday Slot",
    timing: "Mon to Thurs (Check-in 2:00 PM - Check-out 12:00 PM)",
    price: "Rs. 85,000/-",
    acInfo: "AC Timings: 10 Hours Max (5 Hours Morning - 5 Hours Night)",
    desc: "Complete 22-hour overnight getaway for family retreats with full access to 2-AC bedrooms, infinity pool, snooker, and games.",
    featured: false,
    features: [
      "Full 22 Hours exclusive estate access",
      "Luxurious 2-AC Bedrooms with attached bathrooms",
      "Big Adult Pool (3.5 - 5.75 ft) & Kids Pool with Slides",
      "Indoor Games Room (Snooker, Carrom, Foosball, Ludo)",
      "Large Lawn & Pergolas outdoor sitting",
      "Live BBQ Pit station & Kitchen with deep freezer",
      "Fuel & Heavy Generator power backup included",
      "Wi-Fi & Ambient Night Lightings",
    ],
  },
  {
    title: "22 Hours Weekend / Holiday Slot",
    timing: "Fri to Sun & Public Holidays",
    price: "Rs. 110,000/-",
    acInfo: "AC Timings: 10 Hours Max (5 Hours Morning - 5 Hours Night)",
    desc: "Our most popular weekend getaway package for family celebrations & milestone reunions.",
    featured: true,
    badge: "Most Popular",
    features: [
      "Full 22 Hours weekend exclusive estate access",
      "Luxurious 2-AC Bedrooms with attached bathrooms",
      "Big Adult Pool & Kids Pool with Slides",
      "Indoor Games Room (Snooker, Carrom, Foosball, Ludo)",
      "Fish Pond, Wall Fountain & Sprinkler Shower",
      "Kids Play Area (Swings, Slides, Merry-Go-Round, See-Saw)",
      "Live BBQ Pit Station & Kitchen with Stove & Deep Freezer",
      "Fuel & Heavy Generator power backup included",
      "Maximum 35 persons allowed (above 40 charged Rs. 1,000/person)",
    ],
  },
];

// 10 Hours Slots
const TEN_HOUR_PACKAGES = [
  {
    title: "Weekday Morning 10H Slot",
    timing: "Mon to Thurs (8:00 AM – 6:00 PM)",
    price: "Rs. 25,000/-",
    acInfo: "AC Timings: 5 Hours Max (Time of your Choice)",
    desc: "Daytime 10-hour slot perfect for daytime family picnics and pool parties.",
    featured: false,
    features: [
      "10 Hours daytime exclusive access",
      "Access to Adult Pool & Kids Pool with Slides",
      "Snooker & Indoor Games Room",
      "Lawn, Pergolas & BBQ Pit Station",
      "Kitchen & Deep Freezer access",
      "5 Hours Max AC timing of your choice",
    ],
  },
  {
    title: "Weekday Night 10H Slot",
    timing: "Mon to Thurs (8:00 PM – 6:00 AM)",
    price: "Rs. 35,000/-",
    acInfo: "AC Timings: 5 Hours Max (Time of your Choice)",
    desc: "Nighttime 10-hour slot for evening poolside gatherings under ambient lights.",
    featured: false,
    features: [
      "10 Hours nighttime exclusive access",
      "Illuminated Night Pool & Wall Fountain",
      "Indoor Snooker & Board Games Room",
      "Live BBQ Pit Station under Pergola lights",
      "5 Hours Max AC timing of your choice",
      "Fuel & Generator power backup included",
    ],
  },
  {
    title: "Weekend Morning 10H Slot",
    timing: "Fri to Sun & Public Holidays (8:00 AM – 6:00 PM)",
    price: "Rs. 40,000/-",
    acInfo: "AC Timings: 5 Hours Max (Time of your Choice)",
    desc: "Weekend day slot for family get-togethers and kids pool fun.",
    featured: true,
    badge: "Popular Day Slot",
    features: [
      "10 Hours weekend day access",
      "Adult Pool & Kids Pool with Slides",
      "Kids Play Area (Swings, Slides, Merry-Go-Round)",
      "Indoor Snooker, Carrom & Foosball",
      "Large Lawn & Outdoor Lounge",
      "5 Hours Max AC timing of your choice",
    ],
  },
  {
    title: "Weekend Night 10H Slot",
    timing: "Fri to Sun & Public Holidays (8:00 PM – 6:00 AM)",
    price: "Rs. 55,000/-",
    acInfo: "AC Timings: 5 Hours Max (Time of your Choice)",
    desc: "Weekend night slot for grand evening parties & starlit celebrations.",
    featured: false,
    features: [
      "10 Hours weekend night access",
      "Night pool with ambient lighting",
      "Snooker lounge & outdoor pergola sitting",
      "Live BBQ pit station",
      "5 Hours Max AC timing of your choice",
      "Fuel & Generator power backup included",
    ],
  },
];

// Event Packages
const EVENT_PACKAGES = [
  {
    title: "Event (50 - 100 Persons)",
    timing: "Night Event (9:00 PM to 5:00 AM)",
    price: "Rs. 75,000/-",
    acInfo: "Fuel & Heavy Generator Included",
    desc: "Tailored for birthday celebrations, engagements, or family receptions up to 100 guests.",
    featured: false,
    features: [
      "Full lawn & venue setup area access",
      "Fuel & Heavy Generator included throughout event",
      "Luxurious 2-AC Bedrooms for preparation & host resting",
      "Ambient Lighting & Wall Fountain backdrop",
      "Catering setup area & deep freezer access",
      "Parking area for guest vehicles",
    ],
  },
  {
    title: "Grand Event (Above 100 Persons)",
    timing: "Night Event (9:00 PM to 5:00 AM)",
    price: "Rs. 100,000/-",
    acInfo: "Fuel & Heavy Generator Included",
    desc: "Exclusive venue booking for large weddings, walima receptions, and corporate galas.",
    featured: true,
    badge: "Grand Venue",
    features: [
      "Full estate & expansive lawn venue access",
      "Fuel & Heavy Generator included throughout event",
      "Stage & decor setup area readiness",
      "Luxurious 2-AC Bedrooms for bridal & host preparation",
      "Valet parking support area",
      "Dedicated management support staff",
    ],
  },
];

// Complete Real Facilities List
const COMPARISON_FEATURES = [
  {
    name: "Luxurious Bedrooms",
    detail: "2-AC Bedrooms with attached bathrooms",
  },
  { name: "Kitchen Facilities", detail: "Kitchen with Stove & Deep Freezer" },
  { name: "Lawn & Garden", detail: "Expansive Large Lawn & Garden Area" },
  { name: "Outdoor Sitting", detail: "2-3 Pergolas & Outdoor Sitting Area" },
  {
    name: "Swimming Pools",
    detail: "1 Big Adult Pool (3.5 - 5.75 ft) & 1 Kids Pool with Slides",
  },
  { name: "Water Features", detail: "Fish Pond & Wall Fountain" },
  { name: "Washrooms", detail: "Separate Shower Area & Outdoor Washrooms" },
  {
    name: "Kids Play Area",
    detail: "Swings, Slides, Merry-Go-Round, See-Saw etc.",
  },
  {
    name: "Indoor Games Room",
    detail: "Snooker, Carrom Board, Foosball / Fuss ball, Ludo etc.",
  },
  { name: "BBQ Station", detail: "Live BBQ Pit Station" },
  { name: "Connectivity", detail: "High-Speed Wi-Fi Throughout Estate" },
  {
    name: "Water Supply",
    detail: "Fresh Running Water with Sprinkler Shower & Filtration",
  },
  {
    name: "Lighting & Lounge",
    detail: "Ambient Lightings, Lounge & Miami Chairs",
  },
  { name: "Power Backup", detail: "Fuel & Heavy Generator Included" },
];

/**
 * PackagesFilterClient - Client component for filtering Black Gold Farmhouse packages & viewing the comparison matrix.
 */
export function PackagesFilterClient({
  tenHourPackages = TEN_HOUR_PACKAGES,
  twentyTwoHourPackages = TWENTY_TWO_HOUR_PACKAGES,
  eventPackages = EVENT_PACKAGES,
  comparisonFeatures = COMPARISON_FEATURES,
}) {
  const [activeTab, setActiveTab] = useState("22h"); // '22h' | '10h' | 'events'

  return (
    <div className="py-20 md:py-28 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          {/* ── Tab Selector Buttons ─────────────────────────────────── */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex p-1.5 rounded-lg bg-card border border-border/80 shadow-md max-w-full overflow-x-auto">
              <button
                onClick={() => setActiveTab("22h")}
                className={`px-5 py-3 rounded-md text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  activeTab === "22h"
                    ? "bg-gold text-[#0a0704] shadow-[0_4px_20px_-4px_rgba(200,160,80,0.5)]"
                    : "text-foreground/60 hover:text-gold"
                }`}
              >
                22 Hours Slot 🌙
              </button>
              <button
                onClick={() => setActiveTab("10h")}
                className={`px-5 py-3 rounded-md text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  activeTab === "10h"
                    ? "bg-gold text-[#0a0704] shadow-[0_4px_20px_-4px_rgba(200,160,80,0.5)]"
                    : "text-foreground/60 hover:text-gold"
                }`}
              >
                10 Hours Slot ☀️
              </button>
              <button
                onClick={() => setActiveTab("events")}
                className={`px-5 py-3 rounded-md text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  activeTab === "events"
                    ? "bg-gold text-[#0a0704] shadow-[0_4px_20px_-4px_rgba(200,160,80,0.5)]"
                    : "text-foreground/60 hover:text-gold"
                }`}
              >
                Event Charges 🎉
              </button>
            </div>
          </div>

          {/* ── Package Cards Grid ───────────────────────────────────── */}
          {activeTab === "22h" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-24 max-w-5xl mx-auto">
              {twentyTwoHourPackages.map((pkg, idx) => (
                <PackageCard key={idx} pkg={pkg} />
              ))}
            </div>
          )}

          {activeTab === "10h" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-24">
              {tenHourPackages.map((pkg, idx) => (
                <PackageCard key={idx} pkg={pkg} />
              ))}
            </div>
          )}

          {activeTab === "events" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-24 max-w-5xl mx-auto">
              {eventPackages.map((pkg, idx) => (
                <PackageCard key={idx} pkg={pkg} />
              ))}
            </div>
          )}

          {/* ── Key Policies Bar ────────────────────────────────────── */}
          <div className="bg-card border border-gold/30 rounded-lg p-6 md:p-8 mb-20 shadow-lg">
            <h4 className="font-display text-xl text-gold mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" /> Important Booking Policies &
              Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-foreground/80">
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">
                    Capacity Allowance
                  </p>
                  <p className="text-xs text-foreground/60 mt-1">
                    Maximum 35 persons allowed including kids. Guests above 40 will
                    be charged{" "}
                    <span className="text-gold font-semibold">
                      Rs. 1,000/- per person
                    </span>
                    .
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Pool Timings</p>
                  <p className="text-xs text-foreground/60 mt-1">
                    Pool operations close{" "}
                    <span className="text-gold font-semibold">
                      1 Hour before Check Out time
                    </span>{" "}
                    for maintenance & filtration.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Generator & AC</p>
                  <p className="text-xs text-foreground/60 mt-1">
                    Heavy duty generator & fuel included for seamless power backup
                    during your slot.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Feature Comparison Matrix Table ─────────────────────── */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4">
                Facilities Overview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-foreground">
                Complete Estate Facilities
              </h2>
            </div>

            <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-lg">
              <table className="w-full text-left border-collapse min-w-[650px]">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="p-4 text-xs font-semibold text-foreground uppercase tracking-wider">
                      Facility / Amenity
                    </th>
                    <th className="p-4 text-xs font-semibold text-gold uppercase tracking-wider text-center bg-gold/10">
                      Included in All Packages
                    </th>
                    <th className="p-4 text-xs font-semibold text-foreground uppercase tracking-wider text-center">
                      Details & Specifications
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-sm">
                  {comparisonFeatures.map((item, idx) => (
                    <tr key={idx} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4 font-medium text-foreground/90">
                        {item.name}
                      </td>
                      <td className="p-4 text-center bg-gold/5">
                        <Check className="w-5 h-5 text-gold mx-auto" />
                      </td>
                      <td className="p-4 text-center text-xs text-foreground/70">
                        {item.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function PackageCard({ pkg }) {
  const isFeatured = pkg.featured;

  return (
    <div
      className={`flex flex-col relative rounded-lg transition-all duration-500 ${
        isFeatured
          ? "beam-border p-8 md:p-10 shadow-[0_40px_100px_-40px_rgba(200,160,80,0.3)] bg-[#0d0905] text-white"
          : "bg-card border border-border p-8 md:p-10 aura-box hover:border-gold/40 shadow-sm hover:shadow-xl text-foreground"
      }`}
    >
      {isFeatured && (
        <div className="absolute top-0 right-0 bg-gold text-[#0a0704] text-[11px] font-bold px-3 py-1 tracking-wider uppercase z-20 rounded-bl-md flex items-center gap-1">
          <Sparkles className="w-3 h-3 fill-current" />{" "}
          {pkg.badge || "Popular Choice"}
        </div>
      )}

      <h3
        className={`font-display text-2xl md:text-3xl mb-1 ${
          isFeatured ? "text-white" : "text-foreground"
        }`}
      >
        {pkg.title}
      </h3>
      <p className="text-gold font-semibold uppercase tracking-wider text-xs mb-6">
        {pkg.timing}
      </p>

      <div
        className={`mb-6 pb-6 border-b ${
          isFeatured ? "border-white/15" : "border-border/60"
        }`}
      >
        <span className="text-3xl sm:text-4xl font-display text-gold font-bold">
          {pkg.price}
        </span>
        <span
          className={`text-xs block mt-1 ${
            isFeatured ? "text-white/60" : "text-foreground/60"
          }`}
        >
          {pkg.acInfo}
        </span>
      </div>

      <p
        className={`text-sm mb-6 leading-relaxed font-light ${
          isFeatured ? "text-white/80" : "text-foreground/75"
        }`}
      >
        {pkg.desc}
      </p>

      <ul
        className={`space-y-3 mb-8 text-xs sm:text-sm flex-grow ${
          isFeatured ? "text-white/90 font-light" : "text-foreground/80"
        }`}
      >
        {pkg.features.map((feat, fIdx) => (
          <li key={fIdx} className="flex items-start">
            <Check className="w-4 h-4 text-gold mr-2.5 shrink-0 mt-0.5" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-4">
        <GoldButton
          href={`/book-now?package=${encodeURIComponent(pkg.title)}`}
          variant="fill"
          beam={false}
          size="full"
        >
          Book {pkg.title}
        </GoldButton>
      </div>
    </div>
  );
}
