"use client";

import React from "react";
import { Car, CheckCircle2, Clock, ExternalLink, Shield, Train } from "lucide-react";
import { TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { useApp } from "@/components/providers/AppProvider";
import { TravelpayoutsWidget } from "@/components/TravelpayoutsWidget";

const TRANSFER_PARTNERS = [
  {
    name: "Kiwitaxi",
    desc: "Private airport transfers worldwide with vetted drivers, name-sign meet & greet, and fixed fares.",
    url: "https://kiwitaxi.tpm.li/3fq7J6vI",
    badge: "Recommended",
    icon: Car,
    color: "#22C55E",
  },
  {
    name: "GetTransfer.com",
    desc: "Compare live bids from local licensed drivers for airport, city, and intercity chauffeur rides.",
    url: "https://gettransfer.tpm.li/Q2InlBCU",
    badge: "Best Value",
    icon: Shield,
    color: "#06B6D4",
  },
  {
    name: "Klook Transport & Rail",
    desc: "Book rental cars, high-speed rail tickets, and airport express passes across Europe & Asia.",
    url: "https://klook.tpm.li/87gS6fKW",
    badge: "All-in-One",
    icon: Train,
    color: "#FF5722",
  },
];

export function CarsClient() {
  const { openPartnerRouter } = useApp();

  return (
    <div className="space-y-16 bg-[#090d16] text-white pb-20">
      <section className="relative border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Car className="h-3.5 w-3.5" /> Worldwide Mobility
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Car Hire & <span className="gold-gradient-text">Airport Transfers</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Use the official live transfer & rental widgets below or route directly to Kiwitaxi,
            GetTransfer, and Klook Transport.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TRANSFER_PARTNERS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.name}
                  className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[#00a8e8]/40"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#00a8e8]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#00a8e8]">
                        {p.badge}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">{p.name}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.desc}</p>
                  </div>

                  <button
                    onClick={() =>
                      openPartnerRouter({
                        title: `${p.name} — Global Transfers & Rentals`,
                        subtitle: p.desc,
                        partnerName: p.name,
                        partnerColor: p.color,
                        category: "Cars & Transfers",
                        url: p.url,
                      })
                    }
                    className="gold-btn mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold"
                  >
                    Search with {p.name} <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="glass-panel rounded-3xl p-6">
            <h2 className="mb-2 font-display text-2xl font-bold text-white">
              Kiwitaxi Airport Transfers
            </h2>
            <p className="mb-4 text-xs text-slate-400">
              Official live transfer booking engine embedded inside Bhuraro.
            </p>
            <div className="overflow-hidden rounded-2xl bg-white p-2">
              <TravelpayoutsWidget
                scriptSrc={TRAVELPAYOUTS_WIDGETS.kiwitaxiTransfer}
                minHeight={360}
              />
            </div>
          </div>
          <div className="glass-panel rounded-3xl p-6">
            <h2 className="mb-2 font-display text-2xl font-bold text-white">
              EconomyBookings Car Rental
            </h2>
            <p className="mb-4 text-xs text-slate-400">
              Compare 800+ car rental suppliers globally in real time.
            </p>
            <div className="overflow-hidden rounded-2xl bg-white p-2">
              <TravelpayoutsWidget
                scriptSrc={TRAVELPAYOUTS_WIDGETS.economyBookings}
                minHeight={360}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: Shield,
              title: "Fixed Transparent Prices",
              desc: "Know the exact fare before landing—zero surge multipliers or hidden toll surcharges.",
            },
            {
              icon: Clock,
              title: "24/7 Flight-Tracked Pickups",
              desc: "Drivers monitor your arrival flight number and wait automatically if your flight is delayed.",
            },
            {
              icon: CheckCircle2,
              title: "Vetted Global Fleets",
              desc: "Every driver and rental agency is verified and rated by international travellers.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-panel rounded-2xl p-6">
                <Icon className="mb-3 h-6 w-6 text-[#00a8e8]" />
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
