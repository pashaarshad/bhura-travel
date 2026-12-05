"use client";

import React from "react";
import { ExternalLink, Package, Sparkles } from "lucide-react";
import { TRAVELPAYOUTS_MARKER } from "@/lib/constants";
import { useApp } from "@/components/providers/AppProvider";

const PACKAGES = [
  {
    dest: "Dubai Coastal Escape",
    duration: "7 Nights",
    img: "/assets/images/generated/luxury_hotel.jpg",
    includes: "Return Airfare Options + 5-Star Resort + Desert Experiences",
    badge: "Flagship",
  },
  {
    dest: "Bali Island & Villas",
    duration: "10 Nights",
    img: "/assets/images/generated/asia_temple.jpg",
    includes: "Flights + Private Pool Villa + Guided Cultural Circuits",
    badge: "Popular",
  },
  {
    dest: "Paris & Swiss Alps",
    duration: "8 Nights",
    img: "/assets/images/generated/europe_landmark.jpg",
    includes: "Flights + Boutique City Stays + High-Speed Rail Connections",
    badge: "Europe",
  },
  {
    dest: "Maldives Overwater Retreat",
    duration: "5 Nights",
    img: "/assets/images/generated/resort_pool.jpg",
    includes: "Flights + Water Villa + Speedboat Island Transfers",
    badge: "Luxury",
  },
];

export function PackagesClient() {
  const { openPartnerRouter } = useApp();

  return (
    <div className="space-y-16 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Package className="h-3.5 w-3.5" /> Curated Collections
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Global <span className="gold-gradient-text">Holiday Packages</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Curated multi-night destination collections routed straight to live partner availability
            with zero price discrepancies.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.dest}
              className="glass-panel flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-[#00a8e8]/40 sm:flex-row"
            >
              <div className="relative h-56 shrink-0 sm:h-auto sm:w-56">
                <img src={pkg.img} alt={pkg.dest} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#090d16]/85 px-3 py-1 text-[11px] font-bold text-[#00a8e8]">
                  {pkg.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" /> {pkg.duration}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white">{pkg.dest}</h2>
                  <p className="mt-2 text-sm text-slate-300">{pkg.includes}</p>
                </div>

                <div className="mt-6 flex items-center justify-end border-t border-white/10 pt-4">
                  <button
                    onClick={() =>
                      openPartnerRouter({
                        title: `${pkg.dest} (${pkg.duration})`,
                        subtitle: pkg.includes,
                        partnerName: "Klook & Global Packages",
                        partnerColor: "#FF5722",
                        category: "Packages",
                        url: `https://klook.tpm.li/87gS6fKW?marker=${TRAVELPAYOUTS_MARKER}`,
                      })
                    }
                    className="gold-btn inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-extrabold"
                  >
                    Check Live Availability <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
