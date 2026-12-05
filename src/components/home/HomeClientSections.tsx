"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  ChevronDown,
  Compass,
  HeartPulse,
  Hotel,
  Package,
  ShieldCheck,
  Star,
} from "lucide-react";
import { GLOBAL_DESTINATIONS, GLOBAL_FAQS, PARTNER_BRANDS } from "@/lib/constants";
import type { UserStory } from "@/lib/types";

export function HomeClientSections({ stories }: { stories: UserStory[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-20 pb-20">
      {/* Explore the World (Clean Editorial Photography — No Fake Prices) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c17b]">
              Curated Global Destinations
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Explore the World
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Iconic cities and coastal escapes—search live departures directly above.
            </p>
          </div>
          <Link
            href="/tours"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
          >
            View All Regions <ArrowRight className="h-3.5 w-3.5 text-[#e5c17b]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GLOBAL_DESTINATIONS.map((dest) => (
            <a
              key={dest.slug}
              href="#live-flight-search"
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#091a34] transition duration-300 hover:-translate-y-1 hover:border-[#e5c17b]/40"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={dest.image}
                  alt={`${dest.city}, ${dest.country}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050f20] via-[#050f20]/30 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {dest.region}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">{dest.city}</h3>
                    <p className="text-xs text-slate-300">{dest.country}</p>
                  </div>
                  <span className="rounded-lg border border-white/20 bg-black/40 px-2.5 py-1 text-xs font-bold text-[#e5c17b] backdrop-blur">
                    {dest.airportCode}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-300">
                <span>Best Season: {dest.bestTime}</span>
                <span className="font-bold text-[#e5c17b]">Check Live Fares ↑</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Editorial Feature Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/15">
          <img
            src="/assets/images/generated/resort_pool.jpg"
            alt="Luxury Coastal Resort"
            className="h-72 w-full object-cover sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040d1d]/95 via-[#040d1d]/75 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 sm:max-w-xl sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c17b]">
              Direct Partner Ecosystem
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Your Next Journey Awaits
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              Every search routes straight to verified global travel platforms—live airline fares,
              hotel maps, fixed-price airport transfers, and guided expeditions in one seamless
              hub.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services" className="gold-btn rounded-xl px-6 py-3 text-xs font-extrabold">
                Open All Services Hub →
              </Link>
              <Link
                href="/tours"
                className="rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white backdrop-blur hover:bg-white/20"
              >
                Explore Guided Tours
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Verticals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
            One Platform · Every Vertical
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Complete Travel & Medical Routing
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              href: "/hotels",
              icon: Hotel,
              title: "Hotels & Stays",
              desc: "Live interactive hotel price maps and global property search powered directly by Travelpayouts & Booking.com.",
            },
            {
              href: "/cars",
              icon: Car,
              title: "Car Hire & Transfers",
              desc: "Fixed-fare airport pickups and worldwide car rental comparison via Kiwitaxi, GetTransfer, and EconomyBookings.",
            },
            {
              href: "/tours",
              icon: Compass,
              title: "Tours & Activities",
              desc: "Multi-day guided cultural expeditions, safaris, and river cruises across six continents.",
            },
            {
              href: "/packages",
              icon: Package,
              title: "Holiday Packages",
              desc: "Curated multi-night destination collections routed directly to verified partner networks.",
            },
            {
              href: "/insurance",
              icon: ShieldCheck,
              title: "Travel Insurance & Claims",
              desc: "Global trip protection plus instant flight delay compensation eligibility checks via Compensair.",
            },
            {
              href: "/medical-tourism",
              icon: HeartPulse,
              title: "Medical Tourism",
              desc: "Connect directly with JCI & NABH accredited international hospitals for dental, hair, IVF, and surgical care.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="glass-panel group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[#e5c17b]/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e5c17b]/15 text-[#e5c17b]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#e5c17b]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trusted Global Partners Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-panel rounded-2xl px-6 py-8">
          <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            Connected Official Travel Networks
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {PARTNER_BRANDS.map((b) => (
              <div
                key={b.name}
                className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-center"
              >
                <span className="text-sm font-extrabold text-white">{b.name}</span>
                <span className="mt-0.5 text-[10px] text-slate-400">{b.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Stories Preview */}
      {stories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c17b]">
                Community Voices
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-white">
                Travel Stories
              </h2>
            </div>
            <Link
              href="/travel-stories"
              className="text-xs font-bold text-[#e5c17b] hover:underline"
            >
              Read & Share Stories →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {stories.slice(0, 3).map((story) => (
              <div key={story.id} className="glass-panel flex flex-col rounded-2xl p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-[11px] font-semibold text-cyan-300">
                    {story.destination}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#e5c17b]">
                    <Star className="h-3.5 w-3.5 fill-[#e5c17b]" /> {story.rating}.0
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{story.title}</h3>
                <p className="mt-2 line-clamp-4 flex-1 text-sm leading-relaxed text-slate-400">
                  {story.story}
                </p>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs font-semibold text-slate-300">
                  — {story.name} · {story.trip_type}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Global FAQs */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            How Bhuraro connects you directly to live official travel search engines.
          </p>
        </div>
        <div className="space-y-3">
          {GLOBAL_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="glass-panel overflow-hidden rounded-2xl transition">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-bold text-white sm:text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#e5c17b] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-6 py-4 text-sm leading-relaxed text-slate-300">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
