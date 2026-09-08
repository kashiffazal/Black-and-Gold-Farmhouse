"use client";

import React from "react";
import { ShieldCheck, Clock, Users, Zap } from "lucide-react";

/**
 * PackagesValueProps — Value proposition guarantees bar for packages page.
 */
export function PackagesValueProps() {
  return (
    <section className="py-10 bg-muted/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4 p-4 rounded-md bg-card/40 border border-border/40">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm">
                Official Rates
              </h4>
              <p className="text-foreground/60 text-xs mt-0.5">
                September - November 2026 rate list
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-md bg-card/40 border border-border/40">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm">
                10H & 22H Slots
              </h4>
              <p className="text-foreground/60 text-xs mt-0.5">
                Flexible day & night options
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-md bg-card/40 border border-border/40">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm">
                Max 35 Persons
              </h4>
              <p className="text-foreground/60 text-xs mt-0.5">
                Above 40 @ Rs 1,000/person
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-md bg-card/40 border border-border/40">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm">
                Generator Included
              </h4>
              <p className="text-foreground/60 text-xs mt-0.5">
                Fuel & generator provided
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
