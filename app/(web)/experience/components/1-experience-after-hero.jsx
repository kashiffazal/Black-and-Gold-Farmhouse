"use client";

import { Waves, Gamepad2, Utensils, Hotel } from "lucide-react";
export function ExperienceAfterHero() {
  return (
    <section className="py-12 bg-muted/50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center p-4">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-3">
              <Waves className="w-6 h-6" />
            </div>
            <h4 className="font-semibold text-foreground text-sm">
              Adult & Kids Pool
            </h4>
            <p className="text-foreground/60 text-xs mt-1">
              3.5 - 5.75 ft depth & slides
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-3">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <h4 className="font-semibold text-foreground text-sm">
              Snooker & Games
            </h4>
            <p className="text-foreground/60 text-xs mt-1">
              AC Room, Carrom & Foosball
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-3">
              <Utensils className="w-6 h-6" />
            </div>
            <h4 className="font-semibold text-foreground text-sm">
              BBQ & Kitchen
            </h4>
            <p className="text-foreground/60 text-xs mt-1">
              BBQ Pit, Stove & Deep Freezer
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-3">
              <Hotel className="w-6 h-6" />
            </div>
            <h4 className="font-semibold text-foreground text-sm">
              2 AC Bedrooms
            </h4>
            <p className="text-foreground/60 text-xs mt-1">
              Royal lounge & attached baths
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
