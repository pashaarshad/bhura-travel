import React from "react";
import Link from "next/link";
import { Car, Compass, HeartPulse, Hotel, Plane, ShieldCheck } from "lucide-react";
import { getUserStories } from "@/lib/data";
import { FlightSearchBar } from "@/components/home/FlightSearchBar";
import { GlobalRouteExplorer } from "@/components/home/GlobalRouteExplorer";
import { HomeClientSections } from "@/components/home/HomeClientSections";

export default function HomePage() {
  const stories = getUserStories();

  return (
    <div className="space-y-16">
      {/* Scenic Luxury Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* Background Atmospheric Image */}
        <div className="absolute inset-0">
          <img
            src="/assets/images/news/airplane_sunset_1783521929952.png"
            alt="Global aviation above twilight coast"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050f20]/80 via-[#050f20]/65 to-[#050f20]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,193,123,0.16),transparent_55%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          {/* Quick Vertical Switcher */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {[
              { href: "/", label: "Flights", icon: Plane, active: true },
              { href: "/hotels", label: "Hotels", icon: Hotel, active: false },
              { href: "/cars", label: "Cars & Transfers", icon: Car, active: false },
              { href: "/tours", label: "Tours & Activities", icon: Compass, active: false },
              { href: "/insurance", label: "Insurance", icon: ShieldCheck, active: false },
              { href: "/medical-tourism", label: "Medical Travel", icon: HeartPulse, active: false },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    tab.active
                      ? "bg-[#e5c17b] text-[#071426] shadow-lg"
                      : "border border-white/15 bg-white/5 text-slate-200 backdrop-blur-md hover:bg-white/15"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </Link>
              );
            })}
          </div>

          {/* Headline */}
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e5c17b]/30 bg-[#e5c17b]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#e5c17b]">
              One Search · 500+ Global Airlines · 190+ Countries
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
              Your World.{" "}
              <span className="gold-gradient-text">Without Boundaries.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Compare live international airfares, explore global route maps, and connect directly
              with verified airline, hotel, transfer, and medical travel partners—zero booking markup.
            </p>
          </div>

          {/* Floating Flight Search Engine */}
          <FlightSearchBar />

          {/* Trust Micro-Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
            <span>✓ 9,000+ Global Airports Indexed</span>
            <span>✓ Real-Time Partner Deep-Links & In-App Widget Preview</span>
            <span>✓ Zero Agency Convenience Fees</span>
          </div>
        </div>
      </section>

      {/* Global Route Explorer Card */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6">
        <GlobalRouteExplorer />
      </section>

      {/* Curated World & Ecosystem Sections */}
      <HomeClientSections stories={stories} />
    </div>
  );
}
