import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Globe2, ShieldCheck } from "lucide-react";
import { PARTNER_BRANDS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Bhuraro — See Mother Earth",
  description:
    "Learn about Bhuraro's mission to make global travel transparent, borderless, and accessible through real-time metasearch and direct partner routing.",
};

export default function AboutPage() {
  return (
    <div className="space-y-16 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
              <Globe2 className="h-3.5 w-3.5" /> See Mother Earth
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
              One Search. <span className="gold-gradient-text">Global Travel.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Bhuraro was built on a simple principle: comparing flights, hotels, airport
              transfers, guided tours, and international medical care should feel effortless,
              transparent, and free of middleman markups.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/flights" className="gold-btn rounded-xl px-6 py-3 text-xs font-extrabold">
                Compare Flights
              </Link>
              <Link
                href="/partners"
                className="rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-xs font-bold text-white hover:bg-white/10"
              >
                Partner With Us
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/assets/images/about-img.png"
              alt="About Bhuraro Global Travel"
              className="w-full rounded-3xl border border-white/15 object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: Compass,
              title: "Pure Routing Transparency",
              desc: "We never sell marked-up tickets. Bhuraro routes you directly to official airlines, OTAs, and verified clinics.",
            },
            {
              icon: Globe2,
              title: "Built For Every Continent",
              desc: "9,000+ airports indexed, multi-currency pricing across 8 major currencies, and worldwide partners.",
            },
            {
              icon: ShieldCheck,
              title: "Trusted Partner Ecosystem",
              desc: "Connected with Aviasales, Booking.com, Klook, TourRadar, Kiwitaxi, GetTransfer, and Compensair.",
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="glass-panel rounded-2xl p-6">
                <Icon className="mb-3 h-6 w-6 text-[#00a8e8]" />
                <h2 className="text-lg font-bold text-white">{c.title}</h2>
                <p className="mt-2 text-sm text-slate-300">{c.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="glass-panel mt-10 rounded-3xl p-8 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
            Connected Travel Networks
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {PARTNER_BRANDS.map((b) => (
              <span
                key={b.name}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white"
              >
                {b.name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
