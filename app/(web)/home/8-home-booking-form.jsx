"use client";

import React from "react";
import Image from "next/image";
import { Check, Phone, Mail } from "lucide-react";
import { Reveal } from "../../../components/reveal";
import { GoldButton } from "../../../components/gold-button";

/**
 * HomeBookingForm — Section 6.9: Booking Reservation Console
 * Features image/perks side panel and reservation form dispatching to WhatsApp.
 */
export default function HomeBookingForm() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-background">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/10.jpeg"
          alt="Black Gold Farmhouse night illuminated arches"
          fill
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />
      </div>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="bg-card border border-border/60 rounded-lg shadow-2xl overflow-hidden aura-box">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Left image panel */}
              <div className="hidden lg:block lg:col-span-2 relative min-h-[600px]">
                <Image
                  src="/images/1.jpeg"
                  alt="Black Gold Farmhouse luxury pool at night"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/90" />
                <div className="absolute bottom-8 left-8 right-8 bg-black/70 backdrop-blur-md p-6 rounded-md border border-white/10">
                  <p className="text-gold text-xs uppercase tracking-widest mb-3 font-semibold">
                    Why Choose Black Gold?
                  </p>
                  <ul className="space-y-2 text-white/80 text-sm">
                    <li className="flex items-center">
                      <Check className="w-4 h-4 text-gold mr-2 shrink-0" /> 100%
                      Private Exclusive Estate
                    </li>
                    <li className="flex items-center">
                      <Check className="w-4 h-4 text-gold mr-2 shrink-0" /> Big
                      Adult & Kids Pool with Slides
                    </li>
                    <li className="flex items-center">
                      <Check className="w-4 h-4 text-gold mr-2 shrink-0" /> AC
                      Bedrooms & Heavy Generator
                    </li>
                    <li className="flex items-center">
                      <Check className="w-4 h-4 text-gold mr-2 shrink-0" /> 24/7
                      Dedicated Concierge
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right form panel */}
              <div className="lg:col-span-3 p-8 md:p-12 lg:p-16">
                <p className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4">
                  Start Your Journey
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-3">
                  Book Your Retreat
                </h2>
                <p className="text-foreground/60 mb-8 text-sm md:text-base max-w-lg">
                  Fill in the details below and our team will reach out within 2
                  hours to confirm date availability.
                </p>

                <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-border">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold mr-3">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-foreground/50 uppercase tracking-wider">
                        Call / WhatsApp
                      </p>
                      <p className="text-foreground font-semibold text-sm">
                        +92 333 2973045
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold mr-3">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-foreground/50 uppercase tracking-wider">
                        Email
                      </p>
                      <p className="text-foreground font-semibold text-sm">
                        info@blackgoldfarmhouse.com
                      </p>
                    </div>
                  </div>
                </div>

                <form
                  action="https://wa.me/923332973045"
                  target="_blank"
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="Name"
                      placeholder="Full Name *"
                      required
                      className="w-full bg-background border border-border rounded-md py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors text-foreground"
                    />
                    <input
                      type="text"
                      name="Phone"
                      placeholder="Phone Number *"
                      required
                      className="w-full bg-background border border-border rounded-md py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors text-foreground"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="date"
                      name="Date"
                      required
                      className="w-full bg-background border border-border rounded-md py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors text-foreground min-w-0"
                    />
                    <select
                      name="Guests"
                      className="w-full bg-background border border-border rounded-md py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors text-foreground appearance-none min-w-0"
                    >
                      <option value="">Number of Guests</option>
                      <option value="1-15">1-15 Guests</option>
                      <option value="16-35">16-35 Guests (Standard)</option>
                      <option value="36-45">
                        36-45 Guests (+Rs. 1,000/pax)
                      </option>
                      <option value="45+">45+ Guests (Event Booking)</option>
                    </select>
                  </div>
                  <textarea
                    name="Message"
                    placeholder="Tell us about your occasion - family picnic, overnight stay, or grand event?"
                    rows="3"
                    className="w-full bg-background border border-border rounded-md py-3 px-4 text-sm focus:outline-none focus:border-gold transition-colors text-foreground"
                  ></textarea>
                  <GoldButton
                    type="submit"
                    variant="fill"
                    size="full"
                    className="mt-2"
                  >
                    Submit Reservation Request
                  </GoldButton>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
