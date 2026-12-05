"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, ExternalLink, Search } from "lucide-react";
import type { AffiliateLinkItem } from "@/lib/types";
import { useApp } from "@/components/providers/AppProvider";

interface Props {
  deals: AffiliateLinkItem[];
  destinations: (AffiliateLinkItem & { image: string })[];
  styles: (AffiliateLinkItem & { image: string })[];
}

export function ToursClient({ deals, destinations, styles }: Props) {
  const { openPartnerRouter } = useApp();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const target = query.trim() || "Europe";
    openPartnerRouter({
      title: `Tours & Experiences in ${target}`,
      subtitle: "50,000+ guided multi-day tours and day activities via TourRadar & Klook.",
      partnerName: "TourRadar",
      partnerColor: "#E8490F",
      category: "Tours & Activities",
      url: `https://www.tourradar.com/d/${encodeURIComponent(
        target.toLowerCase().replace(/\s+/g, "-")
      )}?utm_source=partner-traveller-1352228&utm_medium=ambassador&utm_campaign=search`,
    });
  };

  return (
    <div className="space-y-16 bg-[#090d16] text-white pb-20">
      {/* Hero */}
      <section className="relative border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Compass className="h-3.5 w-3.5" /> 50,000+ Guided Adventures
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Discover Amazing <span className="gold-gradient-text">Tours & Activities</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            From African safaris and European river cruises to cultural treks across Asia—browse
            curated experiences and route directly to TourRadar.
          </p>

          <form
            onSubmit={handleSearch}
            className="glass-light mt-8 flex max-w-2xl items-center gap-2 rounded-2xl p-2 text-slate-900 shadow-2xl"
          >
            <Search className="ml-3 h-5 w-5 text-[#0b3c5d]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search region or style (e.g. Europe, Japan, Safari, Peru)..."
              className="w-full bg-transparent px-2 py-2.5 text-sm font-bold focus:outline-none"
            />
            <button type="submit" className="gold-btn shrink-0 rounded-xl px-6 py-3 text-sm font-extrabold">
              Explore Tours
            </button>
          </form>
        </div>
      </section>

      {/* Featured New Zealand Private & Small Group Tours */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-panel flex flex-col justify-between gap-6 rounded-3xl border border-[#00a8e8]/30 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#00a8e8]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
              Featured Collection · Door-to-Door Included
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              New Zealand Private &amp; Small Group Tours
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              7-day North Island, 10-day South Island, 14-day Both Islands, and 11 short regional
              packages—with hotels and daily pickup included for UK, India, Australia &amp; USA
              guests.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/nz-tours" className="brand-btn rounded-xl px-5 py-3 text-xs font-extrabold">
              Explore NZ Packages →
            </Link>
            <Link
              href="/custom-trip"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-white hover:bg-white/10"
            >
              Custom NZ Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Deals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-6 font-display text-2xl font-bold text-white sm:text-3xl">
          Featured Tour Offers
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {deals.map((d) => (
            <button
              key={d.name}
              onClick={() =>
                openPartnerRouter({
                  title: d.name,
                  subtitle: "Curated multi-day adventure deals via TourRadar.",
                  partnerName: "TourRadar",
                  partnerColor: "#E8490F",
                  category: "Tours & Activities",
                  url: d.url,
                })
              }
              className="glass-panel group flex items-center justify-between rounded-2xl p-6 text-left transition hover:-translate-y-1 hover:border-[#00a8e8]/40"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
                  Limited Deal
                </p>
                <h3 className="mt-1 text-xl font-bold text-white group-hover:text-[#00a8e8]">
                  {d.name}
                </h3>
              </div>
              <ExternalLink className="h-5 w-5 text-slate-400 group-hover:text-[#00a8e8]" />
            </button>
          ))}
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-6 font-display text-2xl font-bold text-white sm:text-3xl">
          Browse by Global Region
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <button
              key={dest.name}
              onClick={() =>
                openPartnerRouter({
                  title: `${dest.name} Guided Tours`,
                  subtitle: "Explore verified local operators and itineraries.",
                  partnerName: "TourRadar",
                  partnerColor: "#E8490F",
                  category: "Tours & Activities",
                  url: dest.url,
                })
              }
              className="group relative h-56 overflow-hidden rounded-2xl border border-white/10 text-left"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold text-white">{dest.name}</h3>
                <span className="rounded-lg bg-[#00a8e8] px-3 py-1 text-xs font-extrabold text-[#090d16]">
                  Explore →
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Travel Styles */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-6 font-display text-2xl font-bold text-white sm:text-3xl">
          Explore by Adventure Style
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {styles.map((st) => (
            <button
              key={st.name}
              onClick={() =>
                openPartnerRouter({
                  title: `${st.name} Expeditions`,
                  subtitle: "Handpicked adventure tours worldwide.",
                  partnerName: "TourRadar",
                  partnerColor: "#E8490F",
                  category: "Tours & Activities",
                  url: st.url,
                })
              }
              className="group relative h-44 overflow-hidden rounded-2xl border border-white/10 text-left"
            >
              <img
                src={st.image}
                alt={st.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-sm font-bold text-white group-hover:text-[#00a8e8]">
                  {st.name} →
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
