"use client";

import React from "react";
import { Shield, Waves, Award } from "lucide-react";
import { ContactFormClient } from "./2-sub-contact-client";
import { Reveal } from "../../../../components/reveal";

const WHATSAPP_LINK =
  "https://wa.me/923332973045?text=Hello%20Black%20Gold%20Farmhouse,%20I%20would%20like%20to%20inquire%20about%20booking%20dates.";

/**
 * ContactGuaranteeSection - Bespoke Reservation & Inquiry Console (Split Section)
 * Left 5 Columns: The Black Gold Guarantee (Exactly 2 Feature Cards & Custom Event Box)
 * Right 7 Columns: High-End Concierge Contact Form
 */
export function ContactGuaranteeSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/40 border-y border-border relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Columns: The Black Gold Guarantee (2 Feature Cards) */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div>
                <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-3">
                  The Black Gold Guarantee
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-4">
                  Why Families & Companies Reserve With Us
                </h2>
                <div className="w-12 h-[2px] bg-gradient-to-r from-gold to-gold-deep mb-6" />
                <p className="text-foreground/75 text-sm leading-relaxed mb-8 font-light">
                  Every stay includes complete estate privacy, a pristine
                  swimming pool, heavy generator backup, and dedicated on-site
                  staff.
                </p>
              </div>
            </Reveal>

            {/* Exactly 2 Feature Cards */}
            <Reveal delay={100}>
              <div className="space-y-5">
                {[
                  {
                    icon: Shield,
                    title: "100% Private Exclusive Access & Generator Power",
                    desc: "Enjoy exclusive access to the entire farmhouse, lawns, pool, and suites, with full generator backup throughout your stay.",
                  },
                  {
                    icon: Waves,
                    title:
                      "Cleaned Adult & Kids Pools, AC Suites & Games Lounge",
                    desc: "Big adult pool (3.5-5.75ft) and kids splash pool with slides, full-size snooker table, Carrom, Foosball, and luxury AC bedrooms.",
                  },
                ].map((feat, idx) => {
                  const IconComp = feat.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-card border border-border/70 p-6 rounded-lg flex items-start space-x-4 aura-box"
                    >
                      <div className="w-11 h-11 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0 mt-0.5 border border-gold/20">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-base text-foreground mb-1.5">
                          {feat.title}
                        </h4>
                        <p className="text-xs text-foreground/65 leading-relaxed font-light">
                          {feat.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* Direct Concierge Callout Box */}
            <Reveal delay={200}>
              <div className="beam-border p-6 rounded-lg bg-card/90 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="w-5 h-5 text-gold" />
                  <h4 className="font-display text-lg text-white">
                    Need Custom Event Catering or Setup?
                  </h4>
                </div>
                <p className="text-white/70 text-xs leading-relaxed mb-4 font-light">
                  Our team arranges full event decoration, sound systems, BBQ
                  chefs, and extra seating for events from 50 to 200+ guests.
                </p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold text-xs font-semibold uppercase tracking-wider hover:underline flex items-center gap-1"
                >
                  Discuss Custom Event Plan →
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right 7 Columns: High-End Concierge Form */}
          <div className="lg:col-span-7">
            <Reveal delay={200}>
              <ContactFormClient />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
