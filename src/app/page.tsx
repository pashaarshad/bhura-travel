import React from "react";
import Link from "next/link";
import { Car, Compass, Hotel, LayoutGrid, Plane } from "lucide-react";
import { TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { getUserStories } from "@/lib/data";
import { TravelpayoutsWidget } from "@/components/TravelpayoutsWidget";
import { GlobalRouteExplorer } from "@/components/home/GlobalRouteExplorer";
import { HomeClientSections } from "@/components/home/HomeClientSections";

export default function HomePage() {
  const stories = getUserStories();

  return (
    <div className="space-y-16 bg-white">
      {/* Obsidian & White Luxury Hero with Official In-Frame Search Widget */}
      <section
        id="live-flight-search"
        className="relative overflow-hidden border-b border-slate-200 bg-[#090d16]"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/images/news/airplane_sunset_1783521929952.png"
            alt="Global aviation"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090d16]/85 via-[#090d16]/75 to-[#090d16]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16">
          {/* Vertical Switcher */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {[
              { href: "/", label: "Flights", icon: Plane, active: true },
              { href: "/hotels", label: "Hotels", icon: Hotel, active: false },
              { href: "/cars", label: "Cars & Transfers", icon: Car, active: false },
              { href: "/tours", label: "Tours", icon: Compass, active: false },
              { href: "/services", label: "All Services", icon: LayoutGrid, active: false },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    tab.active
                      ? "bg-[#00a8e8] text-white shadow-md"
                      : "border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </Link>
              );
            })}
          </div>

          {/* Headline */}
          <div className="mb-8 max-w-3xl">
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
              Your World. <span className="brand-gradient-text">Without Boundaries.</span>
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Search live international flights directly via our official global partner engine—real
              fares, direct booking links, and zero Bhuraro markup.
            </p>
          </div>

          {/* Official Travelpayouts / Aviasales In-Frame Search Widget */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <TravelpayoutsWidget
              scriptSrc={TRAVELPAYOUTS_WIDGETS.aviasalesSearch}
              minHeight={135}
            />
          </div>
        </div>
      </section>

      {/* Global Route Explorer (Interactive Animated Map) */}
      <section className="mx-auto -mt-12 max-w-7xl px-4 sm:px-6">
        <GlobalRouteExplorer />
      </section>

      {/* Curated World & Ecosystem Sections */}
      <HomeClientSections stories={stories} />
    </div>
  );
}
