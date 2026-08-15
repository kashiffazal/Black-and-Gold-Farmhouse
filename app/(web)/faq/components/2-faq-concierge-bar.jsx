"use client";

import React from "react";
import { MessageSquare, ShieldCheck } from "lucide-react";
import { Reveal } from "../../../../components/reveal";

/**
 * FAQConciergeBar - Direct WhatsApp Concierge Assistance Bar for FAQ page.
 */
export function FAQConciergeBar() {
  return (
    <section className="py-16 bg-muted border-y border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-card border border-gold/40 rounded-xl p-8 sm:p-10 text-center shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 aura-box">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs text-gold font-semibold uppercase tracking-wider mb-2">
                <ShieldCheck className="w-4 h-4" /> 24/7 Concierge Support
              </div>
              <h3 className="font-display text-2xl text-foreground mb-1">
                Have a Specific Question Not Listed Above?
              </h3>
              <p className="text-foreground/60 text-xs sm:text-sm">
                Our reservation officers respond within 5 minutes on WhatsApp.
              </p>
            </div>
            <a
              href="https://wa.me/923332973045?text=Hello%20Black%20Gold%20Farmhouse,%20I%20have%20a%20question%20about%20booking."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold whitespace-nowrap flex items-center gap-2 shrink-0"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp Us Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
