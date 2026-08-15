"use client";

import React from "react";
import Link from "next/link";
import { Film, ChevronRight } from "lucide-react";
import { Reveal } from "../../../components/reveal";
import { VideoShowcaseModal } from "../../../components/gallery-lightbox";

/**
 * HomeVideoReel - Section 6.8: Estate Video Highlights
 * Displays video thumbnails with pop-up player modal.
 */
export default function HomeVideoReel() {
  return (
    <section className="py-24 bg-muted border-y border-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-3 flex items-center gap-2">
                <Film className="w-4 h-4 text-gold" /> Estate Video Highlights
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-foreground">
                Experience Black Gold in Motion
              </h2>
              <p className="text-foreground/60 mt-3 text-sm max-w-md">
                Click any video thumbnail to play in a full-screen pop-up modal
                player.
              </p>
            </div>
            <Link
              href="/gallery"
              className="text-gold text-sm tracking-wider uppercase font-semibold flex items-center hover:text-gold-soft transition-colors"
            >
              View Full Video Gallery <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <VideoShowcaseModal
            videos={[
              {
                title: "Pool & Wall Fountain Ambiance",
                desc: "Night illuminated pool reflection and wall fountain",
                video: "/videos/v2.mp4",
              },
              {
                title: "Expansive Green Lawns & Facade",
                desc: "Daylight estate walkthrough & palm trees",
                video: "/videos/v3.mp4",
              },
              {
                title: "AC Snooker & Games Lounge",
                desc: "Indoor snooker table and gaming atmosphere",
                video: "/videos/v5.mp4",
              },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}
