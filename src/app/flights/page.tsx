import React from "react";
import type { Metadata } from "next";
import { TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { TravelpayoutsWidget } from "@/components/TravelpayoutsWidget";

export const metadata: Metadata = {
  title: "Global Flight Search — Live Fares & Route Calendar",
  description:
    "Search live international airfares, explore global low-price calendars, and compare airlines directly through official partner widgets on Bhuraro.",
};

export default function FlightsPage() {
  return (
    <div className="space-y-14 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00a8e8]">
            Live Partner Search
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
            Global Flight Search
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Every search connects directly to official airline & Aviasales inventory inside Bhuraro
            for real-time accuracy.
          </p>

          <div className="mt-8 rounded-2xl border border-white/20 bg-white p-4 shadow-2xl sm:p-6">
            <TravelpayoutsWidget
              scriptSrc={TRAVELPAYOUTS_WIDGETS.aviasalesSearch}
              minHeight={135}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="mb-2 font-display text-2xl font-bold text-white">
            Global Destination Flights Map
          </h2>
          <p className="mb-5 text-sm text-slate-400">
            Browse real-time live fares across continents directly on the interactive map.
          </p>
          <div className="overflow-hidden rounded-2xl bg-white p-2">
            <TravelpayoutsWidget scriptSrc={TRAVELPAYOUTS_WIDGETS.flightMap} minHeight={440} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="mb-3 font-display text-xl font-bold text-white">
              Popular Flight Routes
            </h3>
            <div className="overflow-hidden rounded-2xl bg-white p-2">
              <TravelpayoutsWidget
                scriptSrc={TRAVELPAYOUTS_WIDGETS.popularFlightRoutes}
                minHeight={320}
              />
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h3 className="mb-3 font-display text-xl font-bold text-white">
              Low Price Calendar
            </h3>
            <div className="overflow-hidden rounded-2xl bg-white p-2">
              <TravelpayoutsWidget
                scriptSrc={TRAVELPAYOUTS_WIDGETS.lowPriceCalendar}
                minHeight={320}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
