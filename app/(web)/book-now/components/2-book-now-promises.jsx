"use client";

import React from "react";
import { ShieldCheck, Zap, Waves, Gamepad2 } from "lucide-react";
import { Reveal } from "../../../../components/reveal";

const PROMISES = [
  {
    icon: ShieldCheck,
    title: "100% Private Access",
    desc: "No shared spaces or third-party guests. The entire property is exclusively yours.",
  },
  {
    icon: Zap,
    title: "Heavy Generator & Fuel",
    desc: "100% continuous power for air conditioning, lawn lights, and pool pumps.",
  },
  {
    icon: Waves,
    title: "Deep-Cleaned Pools",
    desc: "Adult pool & kids splash pool deep-cleaned and freshly treated for your stay.",
  },
  {
    icon: Gamepad2,
    title: "Snooker & Game Lounge",
    desc: "Full-size indoor snooker table, Carrom, Foosball, and luxury AC suites.",
  },
];

/**
 * BookNowPromises — Section 3: Included in Every Reservation Promises Grid.
 */
export function BookNowPromises() {
  return (
    <section className="py-20 bg-muted/50 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-3">
              Estate Promises
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-3">
              Included in Every Reservation
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-gold to-gold-deep mx-auto" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROMISES.map((p, idx) => {
            const IconComp = p.icon;
            return (
              <Reveal key={idx} delay={idx * 100}>
                <div className="bg-card border border-border/80 p-6 rounded-xl aura-box shadow-md hover:border-gold/50 transition-all">
                  <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-4 border border-gold/20">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-lg text-foreground mb-2">
                    {p.title}
                  </h4>
                  <p className="text-xs text-foreground/65 leading-relaxed font-light">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
