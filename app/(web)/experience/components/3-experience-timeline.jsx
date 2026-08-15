"use client";

import React from "react";
import { Sparkles, Waves, Gamepad2, Flame, Moon } from "lucide-react";
import { Reveal } from "../../../../components/reveal";

/* ────────────────────────────────────────────────────────────────────
 * A Day at Black Gold Timeline Data
 * ────────────────────────────────────────────────────────────────── */
const TIMELINE_STEPS = [
  {
    time: "02:00 PM",
    title: "Check-In & Estate Tour",
    desc: "Arrive at Black Gold Farmhouse and explore the expansive lawn, pool, and AC bedroom suites.",
    icon: Sparkles,
  },
  {
    time: "03:30 PM",
    title: "Pool Fun & Kids Slides",
    desc: "Enjoy the big adult pool (3.5-5.75 ft) or watch kids enjoy the water slides & sprinkler shower.",
    icon: Waves,
  },
  {
    time: "05:30 PM",
    title: "Snooker & Indoor Games",
    desc: "Head inside to the AC games room for snooker, foosball, carrom, or ludo with family.",
    icon: Gamepad2,
  },
  {
    time: "08:30 PM",
    title: "Live BBQ Grill under Pergola Lights",
    desc: "Savor fresh charcoal grilled BBQ in the outdoor pergolas illuminated with ambient purple & gold lights.",
    icon: Flame,
  },
  {
    time: "11:00 PM",
    title: "Starlit Relaxation & AC Comfort",
    desc: "Relax on traditional charpais in the pergola or retreat to our luxurious AC bedrooms for a restful night.",
    icon: Moon,
  },
];

/**
 * ExperienceTimeline - Extracted exact timeline component from original page code.
 */
export function ExperienceTimeline() {
  return (
    <section className="py-20 md:py-28 bg-muted/40 border-t border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4">
              Sample Itinerary
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-4">
              A Day at Black Gold Farmhouse
            </h2>
            <p className="text-foreground/70 text-sm sm:text-base leading-relaxed">
              Here is a glimpse of how your family can spend an unforgettable day at our luxury estate.
            </p>
          </div>
        </Reveal>

        {/* Timeline steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gold/20 -translate-x-1/2" />

          <div className="space-y-12 relative z-10">
            {TIMELINE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <Reveal key={idx}>
                  <div
                    className={`flex flex-col md:flex-row items-center ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Content box */}
                    <div className="w-full md:w-1/2 p-4">
                      <div
                        className={`bg-card border border-border p-6 rounded-lg shadow-md hover:border-gold/40 transition-all ${
                          isEven ? "md:text-left" : "md:text-right"
                        }`}
                      >
                        <span className="inline-block text-gold text-xs font-semibold uppercase tracking-widest mb-2 px-2.5 py-1 rounded bg-gold/10">
                          {step.time}
                        </span>
                        <h3 className="font-display text-xl text-foreground mb-2">
                          {step.title}
                        </h3>
                        <p className="text-foreground/70 text-xs sm:text-sm leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Center icon badge */}
                    <div className="my-4 md:my-0 flex items-center justify-center shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gold text-[#0a0704] flex items-center justify-center shadow-lg border-4 border-background z-20">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Spacer for 50% grid alignment */}
                    <div className="hidden md:block w-1/2" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
