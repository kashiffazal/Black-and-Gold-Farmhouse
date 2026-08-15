"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "../../../components/reveal";
import { GalleryGrid } from "../../../components/gallery-lightbox";

/**
 * HomeGalleryPreview - Section 6.10: Photo & Video Gallery Preview
 * Lightbox grid preview with photos and video walkthroughs.
 */
export default function HomeGalleryPreview() {
  return (
    <section className="py-28 md:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4">
                Glimpses of Luxury
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-foreground">
                Photo & Video Gallery
              </h2>
              <p className="text-foreground/60 mt-3 text-sm max-w-md">
                Click any image or video to view in full screen with our
                interactive lightbox player.
              </p>
            </div>
            <Link
              href="/gallery"
              className="text-gold text-sm tracking-wider uppercase font-semibold flex items-center hover:text-gold-soft transition-colors"
            >
              View Full Gallery <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <GalleryGrid
            images={[
              {
                src: "/images/1.jpeg",
                alt: "Illuminated swimming pool at night with wall fountain reflection",
                category: "Pool & Water",
                type: "image",
              },
              {
                src: "/videos/v1.mp4",
                alt: "Black Gold Farmhouse Estate Video Walkthrough",
                category: "Estate Video Reel",
                type: "video",
              },
              {
                src: "/images/9.jpeg",
                alt: "Expansive green lawn and main estate architecture",
                category: "Exterior",
                type: "image",
              },
              {
                src: "/images/4.jpeg",
                alt: "Air-conditioned indoor games room with snooker table",
                category: "Indoor Games",
                type: "image",
              },
              {
                src: "/images/11.jpeg",
                alt: "Luxurious AC bedroom suite with velvet headboard",
                category: "Suites",
                type: "image",
              },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}
