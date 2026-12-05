"use client";

import React from "react";
import { ExternalLink, Package, Sparkles } from "lucide-react";
import { TRAVELPAYOUTS_MARKER } from "@/lib/constants";
import { useApp } from "@/components/providers/AppProvider";

const PACKAGES = [
  {
    dest: "Dubai Luxury Escape",
    duration: "7 Nights",
    priceUsd: 780,
    wasUsd: 1190,
    img: "/assets/images/generated/luxury_hotel.jpg",
    includes: "Return Flights + 5★ Resort + Breakfast + Desert Safari",
    badge: "Best Seller",
    query: "Dubai",
  },
  {
    dest: "Bali Island & Villas",
    duration: "10 Nights",
    priceUsd: 890,
    wasUsd: 1320,
    img: "/assets/images/generated/asia_temple.jpg",
    includes: "Flights + Private Pool Villa + Ubud Cultural Tours",
    badge: "Popular",
    query: "Bali",
  },
  {
    dest: "Paris & Swiss Alps",
    duration: "8 Nights",
    priceUsd: 1240,
    wasUsd: 1750,
    img: "/assets/images/generated/europe_landmark.jpg",
    includes: "Flights + Boutique Stays + High-Speed Rail Pass",
    badge: "Great Value",
    query: "Paris",
  },
  {
    dest: "Maldives Overwater Retreat",
    duration: "5 Nights",
    priceUsd: 1590,
    wasUsd: 2290,
    img: "/assets/images/generated/resort_pool.jpg",
    includes: "Flights + Water Villa + Speedboat Transfer + All-Inclusive",
    badge: "Luxury",
    query: "Maldives",
  },
];

export function PackagesClient() {
  const { formatPrice, openPartnerRouter } = useApp();

  return (
    <div className="space-y-16 pb-20">
      <section className="border-b border-white/10 bg-[#06152b] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5c17b]/30 bg-[#e5c17b]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#e5c17b]">
            <Package className="h-3.5 w-3.5" /> Flight + Hotel Bundles
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Save up to 40% with{" "}
            <span className="gold-gradient-text">Global Holiday Packages</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Curated multi-night packages pairing international airfares, vetted resorts, and local
            transfers—routed to trusted global holiday providers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.dest}
              className="glass-panel flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-[#e5c17b]/40 sm:flex-row"
            >
              <div className="relative h-56 shrink-0 sm:h-auto sm:w-56">
                <img src={pkg.img} alt={pkg.dest} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#071426]/85 px-3 py-1 text-[11px] font-bold text-[#e5c17b]">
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

                <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
                  <div>
                    <span className="block text-xs text-slate-400 line-through">
                      {formatPrice(pkg.wasUsd)}
                    </span>
                    <span className="text-2xl font-extrabold text-[#e5c17b]">
                      {formatPrice(pkg.priceUsd)}
                    </span>
                    <span className="text-xs text-slate-400"> / person</span>
                  </div>
                  <button
                    onClick={() =>
                      openPartnerRouter({
                        title: `${pkg.dest} (${pkg.duration})`,
                        subtitle: pkg.includes,
                        partnerName: "Klook & Global Packages",
                        partnerColor: "#FF5722",
                        category: "Packages",
                        url: `https://klook.tpm.li/87gS6fKW?marker=${TRAVELPAYOUTS_MARKER}`,
                        priceLabel: formatPrice(pkg.priceUsd),
                      })
                    }
                    className="gold-btn inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-extrabold"
                  >
                    View Package <ExternalLink className="h-3.5 w-3.5" />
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
