"use client";

import React, { useState } from "react";
import { Calendar, ExternalLink, Hotel, MapPin, Search, ShieldCheck, Star, Users } from "lucide-react";
import { TRAVELPAYOUTS_MARKER, TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { useApp } from "@/components/providers/AppProvider";
import { TravelpayoutsEmbed } from "@/components/TravelpayoutsEmbed";

const FEATURED_STAYS = [
  {
    name: "Marina Bay Horizon Suites",
    city: "Singapore",
    rating: 4.9,
    priceUsd: 245,
    img: "/assets/images/generated/luxury_hotel.jpg",
    badge: "Top Pick",
  },
  {
    name: "Caldera Sunset Cliff Villas",
    city: "Santorini, Greece",
    rating: 4.8,
    priceUsd: 290,
    img: "/assets/images/generated/resort_pool.jpg",
    badge: "Oceanfront",
  },
  {
    name: "Champs-Élysées Boutique Residence",
    city: "Paris, France",
    rating: 4.7,
    priceUsd: 215,
    img: "/assets/images/generated/europe_landmark.jpg",
    badge: "City Center",
  },
  {
    name: "Ubud Emerald Sanctuary",
    city: "Bali, Indonesia",
    rating: 4.9,
    priceUsd: 135,
    img: "/assets/images/generated/hotel_room.jpg",
    badge: "Best Value",
  },
];

export function HotelsClient() {
  const { formatPrice, openPartnerRouter } = useApp();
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
      partnerName: "Booking.com & Travelpayouts",
      partnerColor: "#003580",
      category: "Hotels",
      url: bookingUrl,
      embedSupported: false,
    });
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#06152b] py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,193,123,0.14),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5c17b]/30 bg-[#e5c17b]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#e5c17b]">
            <Hotel className="h-3.5 w-3.5" /> 2M+ Global Properties
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Compare Hotel Deals{" "}
            <span className="gold-gradient-text">Worldwide</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            From five-star beachfront resorts to boutique city apartments—compare rates and route
            directly to Booking.com and verified hotel networks.
          </p>

          {/* Search Bar */}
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
                <Search className="h-4 w-4" /> Compare Stays
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Global Stays */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#e5c17b]">
              Curated Stays
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white">
              Popular Global Hotels & Resorts
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
            <ShieldCheck className="h-4 w-4" /> Free cancellation available on select rates
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_STAYS.map((stay) => (
            <div
              key={stay.name}
              className="glass-panel flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-[#e5c17b]/40"
            >
              <div className="relative h-48">
                <img src={stay.img} alt={stay.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#071426]/80 px-3 py-1 text-[11px] font-bold text-[#e5c17b] backdrop-blur">
                  {stay.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{stay.city}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#e5c17b]">
                    <Star className="h-3.5 w-3.5 fill-[#e5c17b]" /> {stay.rating}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-white">{stay.name}</h3>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <div>
                    <span className="text-lg font-extrabold text-[#e5c17b]">
                      {formatPrice(stay.priceUsd)}
                    </span>
                    <span className="text-xs text-slate-400"> / night</span>
                  </div>
                  <button
                    onClick={() =>
                      openPartnerRouter({
                        title: stay.name,
                        subtitle: `${stay.city} · Live Partner Availability`,
                        partnerName: "Booking.com",
                        partnerColor: "#003580",
                        category: "Hotels",
                        url: `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(
                          stay.city
                        )}&aid=${TRAVELPAYOUTS_MARKER}`,
                        priceLabel: `${formatPrice(stay.priceUsd)}/night`,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-[#e5c17b] hover:text-[#071426]"
                  >
                    View Deal <ExternalLink className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Embedded Hotels Map */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="mb-2 font-display text-2xl font-bold text-white">
            Interactive Hotels Price Map
          </h2>
          <p className="mb-5 text-sm text-slate-400">
            Explore live hotel prices directly inside Bhuraro powered by Travelpayouts.
          </p>
          <TravelpayoutsEmbed
            title="Bhuraro Live Hotels Map"
            scriptSrc={TRAVELPAYOUTS_WIDGETS.hotelsMap}
            height={460}
          />
        </div>
      </section>
    </div>
  );
}
