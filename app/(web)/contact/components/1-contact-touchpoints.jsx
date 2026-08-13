"use client";

import React from "react";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { Instagram, Facebook, TikTok } from "../../../../components/icons";
import { Reveal } from "../../../../components/reveal";

const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/rKQcQ96cM2bsT7ne9?g_st=ipc";
const INSTAGRAM_LINK =
  "https://www.instagram.com/blackgoldfarmofficial?igsh=MWk4Z2V1bmp3bzZ4&utm_source=qr";
const WHATSAPP_LINK =
  "https://wa.me/923332973045?text=Hello%20Black%20Gold%20Farmhouse,%20I%20would%20like%20to%20inquire%20about%20booking%20dates.";

/**
 * ContactTouchpoints — Section 2: Executive Touchpoints Grid (Phone/WhatsApp, Address, Socials & Email).
 */
export function ContactTouchpoints() {
  return (
    <section className="py-20 md:py-28 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-3">
              Direct Channels
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-foreground mb-4">
              Executive Touchpoints
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-gold to-gold-deep mx-auto" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Touchpoint 1: Phone & WhatsApp */}
          <Reveal delay={0}>
            <div className="bg-card border border-border/80 p-8 rounded-xl shadow-lg relative group aura-box hover:border-gold/50 transition-all duration-500 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />{" "}
                    Online Concierge
                  </span>
                </div>

                <h3 className="font-display text-2xl text-foreground mb-2">
                  Phone & WhatsApp
                </h3>
                <p className="text-foreground/60 text-xs mb-6">
                  Speak directly with our reservation officers for instant date verification.
                </p>

                <div className="space-y-3 mb-8">
                  <a
                    href="tel:+923332973045"
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/60 border border-border/60 hover:border-gold/40 text-sm font-semibold text-foreground group-hover:text-gold transition-all"
                  >
                    <span>+92 333 2973045</span>
                    <span className="text-xs text-gold uppercase tracking-wider">
                      Primary
                    </span>
                  </a>
                  <a
                    href="tel:+923212181167"
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/60 border border-border/60 hover:border-gold/40 text-sm font-semibold text-foreground transition-all"
                  >
                    <span>+92 321 2181167</span>
                    <span className="text-xs text-foreground/50 uppercase tracking-wider">
                      Line 2
                    </span>
                  </a>
                  <a
                    href="tel:+923350754418"
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/60 border border-border/60 hover:border-gold/40 text-sm font-semibold text-foreground transition-all"
                  >
                    <span>+92 335 0754418</span>
                    <span className="text-xs text-foreground/50 uppercase tracking-wider">
                      Line 3
                    </span>
                  </a>
                </div>
              </div>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-gold py-3 text-xs uppercase tracking-[0.2em] font-semibold text-center block"
              >
                Start WhatsApp Inquiry
              </a>
            </div>
          </Reveal>

          {/* Touchpoint 2: Address & Location */}
          <Reveal delay={150}>
            <div className="bg-card border border-border/80 p-8 rounded-xl shadow-lg relative group aura-box hover:border-gold/50 transition-all duration-500 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full border border-gold/20">
                    ✈️ 15 Mins Airport
                  </span>
                </div>

                <h3 className="font-display text-2xl text-foreground mb-2">
                  Estate Address
                </h3>
                <p className="text-foreground/60 text-xs mb-6">
                  Located in Gadap Town, Karachi - easily accessible via Main Highway.
                </p>

                <div className="p-4 rounded-lg bg-muted/60 border border-border/60 mb-6">
                  <p className="text-xs text-foreground/80 leading-relaxed font-medium mb-3">
                    Black Gold Farm, Goth Ghulam Mohammad Jokhio Goth, Ghulam
                    Muhammad Ali Road, Gadap Town, Karachi, Sindh, Pakistan.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-foreground/60 pt-2 border-t border-border/50">
                    <div>🚗 Private Gated Drive</div>
                    <div>⚡ 24/7 Solar & Power</div>
                  </div>
                </div>
              </div>

              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-muted border border-border text-foreground hover:border-gold hover:text-gold transition-all py-3 text-xs uppercase tracking-[0.2em] font-semibold text-center block rounded-md"
              >
                Get Google Maps Route{" "}
                <ExternalLink className="w-3 h-3 inline ml-1" />
              </a>
            </div>
          </Reveal>

          {/* Touchpoint 3: Email & Social Media */}
          <Reveal delay={300}>
            <div className="bg-card border border-border/80 p-8 rounded-xl shadow-lg relative group aura-box hover:border-gold/50 transition-all duration-500 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold text-foreground/60 bg-muted px-2.5 py-1 rounded-full border border-border">
                    Verified Handles
                  </span>
                </div>

                <h3 className="font-display text-2xl text-foreground mb-2">
                  Email & Social Media
                </h3>
                <p className="text-foreground/60 text-xs mb-6">
                  Official contact channels for corporate bookings and media inquiries.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="p-3 rounded-lg bg-muted/60 border border-border/60">
                    <p className="text-[10px] text-gold uppercase tracking-wider font-semibold mb-0.5">
                      Official Email
                    </p>
                    <a
                      href="mailto:info@blackgoldfarmhouse.com"
                      className="text-sm font-semibold text-foreground hover:text-gold transition-colors"
                    >
                      info@blackgoldfarmhouse.com
                    </a>
                  </div>

                  <div className="p-3 rounded-lg bg-muted/60 border border-border/60">
                    <p className="text-[10px] text-gold uppercase tracking-wider font-semibold mb-2">
                      Official Handles: @blackgoldfarmofficial
                    </p>
                    <div className="flex items-center gap-3">
                      <a
                        href={INSTAGRAM_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 rounded bg-background border border-border hover:border-gold hover:text-gold text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5"
                        title="Instagram"
                      >
                        <Instagram className="w-3.5 h-3.5" /> Insta
                      </a>
                      <a
                        href="https://facebook.com/blackgoldfarmofficial"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 rounded bg-background border border-border hover:border-gold hover:text-gold text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5"
                        title="Facebook"
                      >
                        <Facebook className="w-3.5 h-3.5" /> Facebook
                      </a>
                      <a
                        href="https://tiktok.com/@blackgoldfarmofficial"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 rounded bg-background border border-border hover:border-gold hover:text-gold text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5"
                        title="TikTok"
                      >
                        <TikTok className="w-3.5 h-3.5" /> TikTok
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-muted border border-border text-foreground hover:border-gold hover:text-gold transition-all py-3 text-xs uppercase tracking-[0.2em] font-semibold text-center block rounded-md"
              >
                Follow on Instagram
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
