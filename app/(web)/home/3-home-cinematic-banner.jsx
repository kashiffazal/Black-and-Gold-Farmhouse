"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "../../../components/reveal";
import { GoldButton } from "../../../components/gold-button";

/**
 * HomeCinematicBanner — Section 6.4: Golden Hour Cinematic Banner
 * Full-width banner featuring estate lawn background and dual CTAs.
 */
export default function HomeCinematicBanner() {
  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/16.jpeg"
          alt="Black Gold Farmhouse estate lawn at golden hour"
          fill
          className="object-cover slow-pan"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      <Reveal>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="w-12 h-[1px] bg-gold mx-auto mb-8 opacity-60" />
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl text-white leading-tight mb-6">
            Every Moment.{" "}
            <span className="italic gold-gradient">Crafted for You.</span>
          </h2>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto mb-10">
            From intimate family weekends to grand celebrations - we transform
            every occasion into an unforgettable experience at our luxury
            farmhouse estate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GoldButton href="/experience" variant="fill">
              Explore Our Estate
            </GoldButton>
            <GoldButton href="/packages" variant="outline">
              View Packages
            </GoldButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
