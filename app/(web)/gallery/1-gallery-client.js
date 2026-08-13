"use client";

import React, { useState, useMemo } from "react";
import { Reveal } from "../../../components/reveal";
import { GalleryGrid } from "../../../components/gallery-lightbox";

/* ────────────────────────────────────────────────────────────────────
 * Real Gallery Data - Photos from site-sample/images & Videos from site-sample/videos
 * ────────────────────────────────────────────────────────────────── */
const GALLERY_CATEGORIES = [
  "All",
  "Photos 📸",
  "Videos 🎥",
  "Pool & Water",
  "Exterior & Lawns",
  "Indoor Games & Snooker",
  "Luxury Suites & Interior",
  "Night Ambient & Pergola",
];

const GALLERY_ITEMS = [
  // ── Authentic Videos ─────────────────────────────────────────────
  {
    src: "/videos/v1.mp4",
    alt: "Black Gold Farmhouse - Estate Tour & Night Ambient Video",
    category: "Night Ambient & Pergola",
    type: "video",
  },
  {
    src: "/videos/v2.mp4",
    alt: "Illuminated Swimming Pool & Wall Fountain Video Tour",
    category: "Pool & Water",
    type: "video",
  },
  {
    src: "/videos/v3.mp4",
    alt: "Expansive Green Lawns & Landscape Walkthrough",
    category: "Exterior & Lawns",
    type: "video",
  },
  {
    src: "/videos/v4.mp4",
    alt: "Kids Play Area & Water Slides Reel",
    category: "Pool & Water",
    type: "video",
  },
  {
    src: "/videos/v5.mp4",
    alt: "Indoor AC Snooker Lounge & Games Room Video",
    category: "Indoor Games & Snooker",
    type: "video",
  },
  {
    src: "/videos/v6.mp4",
    alt: "Luxurious AC Bedroom Suites & Royal Lounge Tour",
    category: "Luxury Suites & Interior",
    type: "video",
  },
  {
    src: "/videos/v7.mp4",
    alt: "Covered Outdoor Games Area (Carrom & Foosball) Reel",
    category: "Indoor Games & Snooker",
    type: "video",
  },
  {
    src: "/videos/v8.mp4",
    alt: "Live BBQ Pit & Pergola Sitting Ambiance Video",
    category: "Night Ambient & Pergola",
    type: "video",
  },
  {
    src: "/videos/v9.mp4",
    alt: "Golden Hour Lawn View & Estate Architectural Highlights",
    category: "Exterior & Lawns",
    type: "video",
  },
  {
    src: "/videos/v10.mp4",
    alt: "Full Black Gold Farmhouse Daytime Highlights Reel",
    category: "Exterior & Lawns",
    type: "video",
  },

  // ── Pool & Water Photos ──────────────────────────────────────────
  {
    src: "/images/1.jpeg",
    alt: "Illuminated swimming pool at night with ambient lighting & fountain reflection",
    category: "Pool & Water",
    type: "image",
  },
  {
    src: "/images/7.jpeg",
    alt: "Big adult swimming pool with covered shade canopy & blue water",
    category: "Pool & Water",
    type: "image",
  },
  {
    src: "/images/3.jpeg",
    alt: "Poolside Miami lounge chairs with custom tree wall mural",
    category: "Pool & Water",
    type: "image",
  },

  // ── Exterior & Lawns Photos ──────────────────────────────────────
  {
    src: "/images/9.jpeg",
    alt: "Expansive lush green lawn & garden area with estate facade view",
    category: "Exterior & Lawns",
    type: "image",
  },
  {
    src: "/images/21.jpeg",
    alt: "Panoramic daylight view of the main estate lawn & kids play area",
    category: "Exterior & Lawns",
    type: "image",
  },
  {
    src: "/images/14.jpeg",
    alt: "Manicured green lawn with palm trees & estate view",
    category: "Exterior & Lawns",
    type: "image",
  },
  {
    src: "/images/15.jpeg",
    alt: "Wide-angle lawn view for grand events & family picnics",
    category: "Exterior & Lawns",
    type: "image",
  },
  {
    src: "/images/16.jpeg",
    alt: "Golden hour sunlight across Black Gold Farmhouse estate lawn",
    category: "Exterior & Lawns",
    type: "image",
  },
  {
    src: "/images/23.jpeg",
    alt: "Illuminated metallic BG logo wall feature at the estate entrance",
    category: "Exterior & Lawns",
    type: "image",
  },

  // ── Indoor Games & Snooker Photos ────────────────────────────────
  {
    src: "/images/4.jpeg",
    alt: "Air-conditioned indoor games room with full-size professional snooker table",
    category: "Indoor Games & Snooker",
    type: "image",
  },
  {
    src: "/images/5.jpeg",
    alt: "Covered outdoor games lounge with Carrom Board, Foosball table & charpais",
    category: "Indoor Games & Snooker",
    type: "image",
  },
  {
    src: "/images/12.jpeg",
    alt: "Kids play area with swings, slides, merry-go-round, see-saw & colorful mural wall",
    category: "Indoor Games & Snooker",
    type: "image",
  },

  // ── Luxury Suites & Interior Photos ──────────────────────────────
  {
    src: "/images/11.jpeg",
    alt: "Luxurious AC bedroom suite with velvet geometric headboard wall & gold trims",
    category: "Luxury Suites & Interior",
    type: "image",
  },
  {
    src: "/images/8.jpeg",
    alt: "Royal indoor sitting area with carved golden armchairs & marble wall panel",
    category: "Luxury Suites & Interior",
    type: "image",
  },
  {
    src: "/images/20.jpeg",
    alt: "High-angle view of the royal gold chair lounge with wood slat accent wall",
    category: "Luxury Suites & Interior",
    type: "image",
  },
  {
    src: "/images/13.jpeg",
    alt: "Tufted velvet armchairs with gold coffee table & marble accent wall",
    category: "Luxury Suites & Interior",
    type: "image",
  },
  {
    src: "/images/22.jpeg",
    alt: "Cozy interior lounge corner with luxury tufted seating",
    category: "Luxury Suites & Interior",
    type: "image",
  },

  // ── Night Ambient & Pergola Photos ───────────────────────────────
  {
    src: "/images/2.jpeg",
    alt: "Pergola outdoor sitting area with Sufi wall painting & purple ambient lights",
    category: "Night Ambient & Pergola",
    type: "image",
  },
  {
    src: "/images/18.jpeg",
    alt: "Evening view of the pergola lounge with traditional charpais & mood lights",
    category: "Night Ambient & Pergola",
    type: "image",
  },
  {
    src: "/images/10.jpeg",
    alt: "Night entrance arches illuminated with warm yellow & purple neon lights",
    category: "Night Ambient & Pergola",
    type: "image",
  },
  {
    src: "/images/19.jpeg",
    alt: "Moonlit night view of the estate entrance archway and lounge",
    category: "Night Ambient & Pergola",
    type: "image",
  },
  {
    src: "/images/17.jpeg",
    alt: "Roof canopy structure with solar power panel ceiling & ambient light fixtures",
    category: "Night Ambient & Pergola",
    type: "image",
  },
];

/**
 * GalleryWithFilterClient - Client component for interactive category filtering (Photos & Videos).
 */
export function GalleryWithFilterClient({
  categories = GALLERY_CATEGORIES,
  allImages = GALLERY_ITEMS,
}) {
  const [activeCategory, setActiveCategory] = useState("All");

  /* ── Filter items based on selected category ───────────────── */
  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return allImages;
    if (activeCategory === "Videos 🎥") {
      return allImages.filter((img) => img.type === "video");
    }
    if (activeCategory === "Photos 📸") {
      return allImages.filter((img) => img.type !== "video");
    }
    return allImages.filter((img) => img.category === activeCategory);
  }, [activeCategory, allImages]);

  return (
    <div className="py-20 md:py-28 bg-background relative">
      <div className="absolute inset-0 aurora-bg opacity-[0.02] dark:opacity-[0.06] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          {/* ── Category Filter Tabs Bar ──────────────────────────── */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-10 gap-4 pb-4 border-b border-border/50">
            {/* Scrollable filter tabs with constrained flex box */}
            <div className="flex-1 min-w-0 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold rounded-md whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-gold text-[#0a0704] shadow-[0_4px_20px_-6px_rgba(200,160,80,0.5)]"
                      : "bg-card border border-border text-foreground/60 hover:text-gold hover:border-gold/30"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Item count badge (isolated cleanly) */}
            <div className="shrink-0 flex items-center gap-2 text-xs uppercase tracking-wider text-foreground/60 bg-card border border-border px-4 py-2.5 rounded-md self-start lg:self-auto">
              <span>Showing</span>
              <span className="text-gold font-bold text-sm">
                {filteredImages.length}
              </span>
              <span>
                {filteredImages.length === 1 ? "media item" : "media items"}
              </span>
            </div>
          </div>

          {/* ── Gallery Grid with Lightbox ────────────────────────── */}
          <GalleryGrid key={activeCategory} images={filteredImages} />
        </Reveal>
      </div>
    </div>
  );
}
