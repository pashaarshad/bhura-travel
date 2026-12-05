"use client";

import React, { useState } from "react";
import { Car, Hotel, LayoutGrid, Plane, ShieldCheck } from "lucide-react";
import { TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { TravelpayoutsWidget } from "@/components/TravelpayoutsWidget";

type TabId = "flights" | "hotels" | "cars" | "compensation";

export function ServicesHubClient() {
  const [tab, setTab] = useState<TabId>("flights");

  const tabs: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "flights", label: "Flights & Route Maps", icon: Plane },
    { id: "hotels", label: "Hotels & Map Search", icon: Hotel },
    { id: "cars", label: "Car Rentals & Transfers", icon: Car },
    { id: "compensation", label: "Flight Compensation", icon: ShieldCheck },
  ];

  return (
    <div className="space-y-12 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <LayoutGrid className="h-3.5 w-3.5" /> Embedded Live Engines
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            All Services & <span className="gold-gradient-text">Live Search Hub</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Access every real-time travel search map, low-price calendar, hotel explorer, transfer
            widget, and flight compensation claim tool directly inside Bhuraro.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold transition sm:text-sm ${
                    tab === t.id
                      ? "bg-[#00a8e8] text-white shadow-lg"
                      : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        {tab === "flights" && (
          <div className="space-y-8">
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="mb-3 font-display text-2xl font-bold text-white">
                Global Destination Flights Map
              </h2>
              <div className="overflow-hidden rounded-2xl bg-white p-2">
                <TravelpayoutsWidget scriptSrc={TRAVELPAYOUTS_WIDGETS.flightMap} minHeight={440} />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="mb-3 text-lg font-bold text-white">Popular Flight Routes</h3>
                <div className="overflow-hidden rounded-2xl bg-white p-2">
                  <TravelpayoutsWidget
                    scriptSrc={TRAVELPAYOUTS_WIDGETS.popularFlightRoutes}
                    minHeight={340}
                  />
                </div>
              </div>
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="mb-3 text-lg font-bold text-white">Low Price Calendar</h3>
                <div className="overflow-hidden rounded-2xl bg-white p-2">
                  <TravelpayoutsWidget
                    scriptSrc={TRAVELPAYOUTS_WIDGETS.lowPriceCalendar}
                    minHeight={340}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "hotels" && (
          <div className="space-y-8">
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="mb-3 font-display text-2xl font-bold text-white">
                Hotels Map Search
              </h2>
              <div className="overflow-hidden rounded-2xl bg-white p-2">
                <TravelpayoutsWidget scriptSrc={TRAVELPAYOUTS_WIDGETS.hotelsMap} minHeight={440} />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="mb-3 text-lg font-bold text-white">Best Hotel Selections</h3>
                <div className="overflow-hidden rounded-2xl bg-white p-2">
                  <TravelpayoutsWidget
                    scriptSrc={TRAVELPAYOUTS_WIDGETS.hotelsSelection}
                    minHeight={340}
                  />
                </div>
              </div>
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="mb-3 text-lg font-bold text-white">Hotel Deals Finder</h3>
                <div className="overflow-hidden rounded-2xl bg-white p-2">
                  <TravelpayoutsWidget
                    scriptSrc={TRAVELPAYOUTS_WIDGETS.hotelDealsFinder}
                    minHeight={340}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "cars" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="mb-3 text-lg font-bold text-white">Kiwitaxi Airport Transfers</h2>
              <div className="overflow-hidden rounded-2xl bg-white p-2">
                <TravelpayoutsWidget
                  scriptSrc={TRAVELPAYOUTS_WIDGETS.kiwitaxiTransfer}
                  minHeight={360}
                />
              </div>
            </div>
            <div className="glass-panel rounded-3xl p-6">
              <h2 className="mb-3 text-lg font-bold text-white">EconomyBookings Car Rental</h2>
              <div className="overflow-hidden rounded-2xl bg-white p-2">
                <TravelpayoutsWidget
                  scriptSrc={TRAVELPAYOUTS_WIDGETS.economyBookings}
                  minHeight={360}
                />
              </div>
            </div>
            <div className="glass-panel rounded-3xl p-6 lg:col-span-2">
              <h2 className="mb-3 text-lg font-bold text-white">
                EconomyBookings Destination Deals
              </h2>
              <div className="overflow-hidden rounded-2xl bg-white p-2">
                <TravelpayoutsWidget
                  scriptSrc={TRAVELPAYOUTS_WIDGETS.economyBookingsCity}
                  minHeight={360}
                />
              </div>
            </div>
          </div>
        )}

        {tab === "compensation" && (
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="mb-2 text-center font-display text-2xl font-bold text-white">
              Claim Flight Delay Compensation
            </h2>
            <p className="mb-6 text-center text-sm text-slate-400">
              Delayed or cancelled flight? Check eligibility for up to €600 using Compensair.
            </p>
            <div className="overflow-hidden rounded-2xl bg-white p-2">
              <TravelpayoutsWidget scriptSrc={TRAVELPAYOUTS_WIDGETS.compensair} minHeight={380} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
