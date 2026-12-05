"use client";

import React, { useState } from "react";
import { Calendar, ExternalLink, Hotel, MapPin, Search, ShieldCheck, Users } from "lucide-react";
import { TRAVELPAYOUTS_MARKER, TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { useApp } from "@/components/providers/AppProvider";
import { TravelpayoutsWidget } from "@/components/TravelpayoutsWidget";

const CURATED_STAYS = [
  {
    name: "Marina Bay Waterfront Stays",
    city: "Singapore",
    img: "/assets/images/generated/luxury_hotel.jpg",
    badge: "City Skyline",
  },
  {
    name: "Caldera Cliffside Villas",
    city: "Santorini, Greece",
    img: "/assets/images/generated/resort_pool.jpg",
    badge: "Coastal Sanctuary",
  },
  {
    name: "Right Bank Boutique Residences",
    city: "Paris, France",
    img: "/assets/images/generated/europe_landmark.jpg",
    badge: "Historic Quarter",
  },
  {
    name: "Ubud Rainforest Retreats",
    city: "Bali, Indonesia",
    img: "/assets/images/generated/hotel_room.jpg",
    badge: "Wellness & Villas",
  },
];

export function HotelsClient() {
  const { openPartnerRouter } = useApp();
  const [city, setCity] = useState("Paris, France");
  const [checkin, setCheckin] = useState(
    new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10)
  );
  const [checkout, setCheckout] = useState(
    new Date(Date.now() + 19 * 86400000).toISOString().slice(0, 10)
  );
  const [guests, setGuests] = useState("2 Adults · 1 Room");

  const handleHotelSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const bookingUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(
      city
    )}&checkin=${checkin}&checkout=${checkout}&aid=${TRAVELPAYOUTS_MARKER}`;
    openPartnerRouter({
      title: `Hotels in ${city}`,
      subtitle: `${checkin} to ${checkout} · ${guests}`,
      partnerName: "Booking.com",
      partnerColor: "#003580",
      category: "Hotels",
      url: bookingUrl,
      embedSupported: false,
    });
  };

  return (
    <div className="space-y-16 bg-[#090d16] text-white pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#090d16] py-16">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Hotel className="h-3.5 w-3.5" /> Global Accommodations
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Search Global <span className="gold-gradient-text">Hotels & Stays</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Explore real-time availability directly on the embedded Hotels Map or route your exact
            dates straight to Booking.com.
          </p>

          <form
            onSubmit={handleHotelSearch}
            className="glass-light mt-8 grid grid-cols-1 gap-3 rounded-2xl p-3 text-slate-900 shadow-2xl md:grid-cols-12 md:items-center"
          >
            <div className="flex items-center gap-2 border-slate-200 px-3 md:col-span-4 md:border-r">
              <MapPin className="h-4 w-4 text-[#0b3c5d]" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City, hotel, or landmark"
                className="w-full bg-transparent py-2 text-sm font-bold focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 border-slate-200 px-3 md:col-span-3 md:border-r">
              <Calendar className="h-4 w-4 text-slate-400" />
              <input
                type="date"
                value={checkin}
                onChange={(e) => setCheckin(e.target.value)}
                className="w-full bg-transparent py-2 text-xs font-bold focus:outline-none"
              />
              <span className="text-slate-400">–</span>
              <input
                type="date"
                value={checkout}
                onChange={(e) => setCheckout(e.target.value)}
                className="w-full bg-transparent py-2 text-xs font-bold focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 px-3 md:col-span-3">
              <Users className="h-4 w-4 text-[#0b3c5d]" />
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-transparent py-2 text-sm font-bold focus:outline-none"
              >
                <option>1 Adult · 1 Room</option>
                <option>2 Adults · 1 Room</option>
                <option>2 Adults, 2 Children · 1 Room</option>
                <option>4 Adults · 2 Rooms</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="gold-btn flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-extrabold"
              >
                <Search className="h-4 w-4" /> Check Live Rates
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Live Embedded Hotels Map */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Interactive Hotels Price Map
              </h2>
              <p className="text-sm text-slate-400">
                Live rates directly from Travelpayouts—no simulated pricing.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
              <ShieldCheck className="h-4 w-4" /> Live Partner Feed
            </span>
          </div>
          <div className="overflow-hidden rounded-2xl bg-white p-2">
            <TravelpayoutsWidget scriptSrc={TRAVELPAYOUTS_WIDGETS.hotelsMap} minHeight={440} />
          </div>
        </div>
      </section>

      {/* Curated Stays */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-6 font-display text-3xl font-bold text-white">
          Featured Destination Stays
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CURATED_STAYS.map((stay) => (
            <div
              key={stay.name}
              className="glass-panel flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-[#00a8e8]/40"
            >
              <div className="relative h-48">
                <img src={stay.img} alt={stay.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#090d16]/80 px-3 py-1 text-[11px] font-bold text-[#00a8e8] backdrop-blur">
                  {stay.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-slate-400">{stay.city}</p>
                  <h3 className="mt-1 text-base font-bold text-white">{stay.name}</h3>
                </div>
                <button
                  onClick={() =>
                    openPartnerRouter({
                      title: stay.name,
                      subtitle: `${stay.city} · Live Availability & Rates`,
                      partnerName: "Booking.com",
                      partnerColor: "#003580",
                      category: "Hotels",
                      url: `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(
                        stay.city
                      )}&aid=${TRAVELPAYOUTS_MARKER}`,
                    })
                  }
                  className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-[#00a8e8] hover:text-white"
                >
                  Check Live Rates <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
