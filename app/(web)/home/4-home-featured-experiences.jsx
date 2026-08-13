"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "../../../components/reveal";

const EXPERIENCES = [
  {
    num: "01",
    title: "Adult & Kids Pool",
    desc: "Big adult pool (3.5-5.75 ft depth) & kids splash pool with water slides.",
    img: "/images/7.jpeg",
    href: "/experience#aquatic",
  },
  {
    num: "02",
    title: "Outdoor Pergola Lounge",
    desc: "2-3 outdoor pergolas with traditional charpais under ambient purple lighting.",
    img: "/images/18.jpeg",
    href: "/experience#culinary",
  },
  {
    num: "03",
    title: "Luxury AC Suites",
    desc: "Spacious AC bedrooms with velvet upholstered headboard walls & attached baths.",
    img: "/images/11.jpeg",
    href: "/experience#suites",
  },
  {
    num: "04",
    title: "Kids Play Area",
    desc: "Swings, slides, merry-go-round, see-saw & colorful hand-painted cartoon murals.",
    img: "/images/12.jpeg",
    href: "/experience#gaming",
  },
  {
    num: "05",
    title: "Indoor Snooker Lounge",
    desc: "Full-size professional snooker table in an air-conditioned indoor game room.",
    img: "/images/4.jpeg",
    href: "/experience#gaming",
  },
  {
    num: "06",
    title: "Live BBQ Pit & Kitchen",
    desc: "Dedicated BBQ grill station, stove & deep freezer for family feasts.",
    img: "/images/5.jpeg",
    href: "/experience#culinary",
  },
];

/**
 * HomeFeaturedExperiences — Section 6.5: Featured Experiences Grid
 * Renders 6 interactive amenity cards linked to /experience.
 */
export default function HomeFeaturedExperiences() {
  return (
    <section className="py-28 md:py-36 bg-muted relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-6">
            <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6">
              Amenities & Activities
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground mb-4">
              Featured Experiences
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto text-base">
              Everything your family needs for the perfect getaway - from
              splash-filled pool days to cozy bonfire nights under the stars.
            </p>
          </div>
        </Reveal>

        <div className="flex items-center justify-center gap-3 mb-20">
          <div className="w-16 h-[1px] bg-gold/30" />
          <div className="w-2 h-2 rounded-full bg-gold/50" />
          <div className="w-16 h-[1px] bg-gold/30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <Link
                href={exp.href}
                className="group relative h-[400px] overflow-hidden rounded-md block cursor-pointer border border-border/50 bg-card hover:border-gold/50 transition-all duration-500 shadow-md hover:shadow-2xl hover:-translate-y-2"
              >
                <div className="absolute inset-0 z-0">
                  <Image
                    src={exp.img}
                    alt={exp.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                </div>
                <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                  <span className="text-gold font-display text-lg mb-1 block translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                    {exp.num}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-white mb-2 translate-y-3 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {exp.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-3 max-w-xs opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {exp.desc}
                  </p>
                  <div className="flex items-center text-gold text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-150 font-semibold">
                    Explore Experience <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
