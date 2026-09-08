"use client";

import React from "react";
import { Check } from "lucide-react";
import { Reveal } from "../../../components/reveal";
import { GoldButton } from "../../../components/gold-button";

/**
 * HomeFeaturedPackages — Section 6.7: Featured Rate List Packages
 * Renders 10H & 22H rate cards with beam-border highlights.
 */
export default function HomeFeaturedPackages() {
  return (
    <section className="py-28 md:py-36 bg-background relative overflow-hidden">
      <div className="absolute inset-0 aurora-bg opacity-[0.03] dark:opacity-10 z-0 pointer-events-none"></div>
      <div className="absolute inset-0 stars-bg opacity-20 z-0 pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="text-center mb-20">
            <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6">
              Official Rate List (September - November 2026)
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground">
              Featured Packages
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <Reveal delay={0}>
            <div className="bg-card border border-border p-8 rounded-md shadow-sm aura-box">
              <h3 className="font-display text-2xl text-card-foreground mb-2">
                10 Hours Weekday
              </h3>
              <p className="text-card-foreground/60 text-xs uppercase tracking-wider mb-6">
                Mon - Thu (8 AM - 6 PM or 8 PM - 6 AM)
              </p>
              <div className="mb-8">
                <span className="text-3xl font-display text-gold">
                  Rs. 25,000/-
                </span>
                <span className="text-card-foreground/50 text-xs block mt-1">
                  Morning Slot (Night Slot: Rs. 35,000)
                </span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-card-foreground/80">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> 10 Hours
                  exclusive estate access
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> Adult &
                  Kids Pool with slides
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> Snooker,
                  Carrom & Foosball
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> Max 5
                  Hours AC timing
                </li>
              </ul>
              <GoldButton href="/packages" variant="outline" size="full">
                View All Rates
              </GoldButton>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="beam-border p-10 rounded-md shadow-[0_40px_100px_-40px_rgba(200,160,80,0.2)] dark:shadow-[0_40px_100px_-40px_rgba(200,160,80,0.5)] transform lg:-translate-y-4">
              <div className="absolute top-0 right-0 bg-gold text-[#0a0704] text-xs font-bold px-3 py-1 tracking-wider uppercase z-10 rounded-bl-md">
                Most Popular
              </div>
              <h3 className="font-display text-3xl text-white mb-2 mt-4">
                22 Hours Weekend
              </h3>
              <p className="text-white/60 text-xs uppercase tracking-wider mb-6">
                Fri - Sun & Public Holidays (2 PM - 12 PM)
              </p>
              <div className="mb-8">
                <span className="text-4xl font-display text-gold">
                  Rs. 110,000/-
                </span>
                <span className="text-white/50 text-xs block mt-1">
                  Overnight / Full Day Stay
                </span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-white/80">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> Full 22
                  Hours weekend exclusive access
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> 2 AC
                  Bedrooms & Royal Lounge
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> Adult &
                  Kids Pool with slides
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> Snooker,
                  Carrom, Foosball & Kids Play
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> Fuel &
                  Heavy Generator Included
                </li>
              </ul>
              <GoldButton
                href="/book-now?package=22h-weekend"
                variant="fill"
                size="full"
              >
                Book Weekend Stay
              </GoldButton>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="bg-card border border-border p-8 rounded-md shadow-sm aura-box">
              <h3 className="font-display text-2xl text-card-foreground mb-2">
                22 Hours Weekday
              </h3>
              <p className="text-card-foreground/60 text-xs uppercase tracking-wider mb-6">
                Mon - Thu (2 PM - 12 PM)
              </p>
              <div className="mb-8">
                <span className="text-3xl font-display text-gold">
                  Rs. 85,000/-
                </span>
                <span className="text-card-foreground/50 text-xs block mt-1">
                  Overnight Weekday Getaway
                </span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-card-foreground/80">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> Full 22
                  Hours exclusive access
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> 2 AC
                  Bedrooms with attached baths
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> 10 Hours
                  Max AC timing
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-gold mr-3 shrink-0" /> BBQ Pit,
                  Lawn & Pergolas
                </li>
              </ul>
              <GoldButton
                href="/book-now?package=22h-weekday"
                variant="outline"
                size="full"
              >
                Book Weekday Stay
              </GoldButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
