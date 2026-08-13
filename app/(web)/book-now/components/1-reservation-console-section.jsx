"use client";

import React, { Suspense } from "react";
import { Reveal } from "../../../../components/reveal";
import { BookNowClient } from "./1-sub-book-now-client";

/**
 * ReservationConsoleSection — Section 2: Main Reservation Console Section for Book Now page.
 */
export function ReservationConsoleSection() {
  return (
    <section className="py-20 md:py-28 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <Suspense
            fallback={
              <div className="text-center py-20 text-gold font-display text-xl">
                Loading Reservation Console...
              </div>
            }
          >
            <BookNowClient />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}
