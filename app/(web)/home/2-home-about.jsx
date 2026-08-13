"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "../../../components/reveal";

/**
 * HomeAbout — Section 6.3: About Black Gold Farmhouse
 * Features estate image collage, stat badges, and brand introduction.
 */
export default function HomeAbout() {
  return (
    <section className="py-28 md:py-36 bg-background relative z-10 overflow-hidden">
      {/* Subtle aurora glow */}
      <div className="absolute inset-0 aurora-bg opacity-[0.03] dark:opacity-10 pointer-events-none z-0" />
      {/* Floating gold particles */}
      <div className="absolute inset-0 stars-bg opacity-10 dark:opacity-20 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left - Image collage */}
          <Reveal>
            <div className="relative">
              {/* Decorative corner frame */}
              <div className="absolute -top-4 -left-4 w-28 h-28 border-t-2 border-l-2 border-gold/50 z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-28 h-28 border-b-2 border-r-2 border-gold/30 z-0"></div>

              {/* Main image */}
              <div className="relative z-10 aspect-[4/5] w-full overflow-hidden rounded-md shadow-2xl">
                <Image
                  src="/images/9.jpeg"
                  alt="Black Gold Farmhouse luxury exterior estate view"
                  fill
                  className="object-cover slow-pan"
                />
                {/* Subtle gold gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              {/* Floating stat badge */}
              <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 w-52 bg-card p-6 shadow-2xl z-20 border border-border rounded-md">
                <p className="font-display text-4xl text-gold mb-1">15+</p>
                <p className="text-sm text-card-foreground/70 uppercase tracking-wider font-semibold">
                  Premium Amenities
                </p>
              </div>

              {/* Small secondary image */}
              <div className="hidden md:block absolute -top-6 -right-10 w-36 h-44 rounded-md overflow-hidden shadow-xl border-2 border-background z-20">
                <Image
                  src="/images/14.jpeg"
                  alt="Black Gold Farmhouse lawn and palms"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Right - Content */}
          <Reveal delay={200}>
            <div className="lg:pl-6">
              {/* Section tag */}
              <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6">
                About Black Gold
              </p>

              {/* Heading */}
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground mb-8 leading-tight">
                A Sanctuary{" "}
                <span className="italic text-muted-foreground font-light">
                  Beyond the City
                </span>
              </h2>

              {/* Gold divider */}
              <div className="w-16 h-[2px] bg-gradient-to-r from-gold to-gold-deep mb-8" />

              <p className="text-foreground/70 text-base leading-relaxed mb-6">
                Nestled just 15 minutes away from the airport, Black Gold
                Farmhouse stands as Karachi&apos;s premier luxury retreat. We
                have meticulously designed every inch of our estate to provide
                families an oasis of privacy, luxury, and unmatched
                entertainment.
              </p>
              <p className="text-foreground/70 text-base leading-relaxed mb-10">
                Whether you are seeking a 10-hour daytime splash picnic, a
                22-hour overnight weekend getaway, or a grand evening event, our
                estate features 2 AC bedrooms, big adult & kids pool with
                slides, indoor snooker lounge, live BBQ pit, and heavy generator
                power backup.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div className="text-center lg:text-left">
                  <p className="font-display text-3xl text-gold mb-1">5★</p>
                  <p className="text-xs text-foreground/50 uppercase tracking-wider">
                    Experience Rating
                  </p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="font-display text-3xl text-gold mb-1">24/7</p>
                  <p className="text-xs text-foreground/50 uppercase tracking-wider">
                    Concierge Support
                  </p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="font-display text-3xl text-gold mb-1">500+</p>
                  <p className="text-xs text-foreground/50 uppercase tracking-wider">
                    Happy Families
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
