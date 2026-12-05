"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Plane } from "lucide-react";
import { POPULAR_GLOBAL_ROUTES, TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { useApp } from "@/components/providers/AppProvider";

export function GlobalRouteExplorer() {
  const { formatPrice, openPartnerRouter } = useApp();
  const [selectedId, setSelectedId] = useState(POPULAR_GLOBAL_ROUTES[0].id);

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Route List */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#e5c17b]">
              <Compass className="h-3.5 w-3.5" /> Live Global Network
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Global Route Explorer
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Discover trending intercontinental corridors routed with real-time partner pricing.
            </p>
          </div>

          <div className="space-y-2.5">
            {POPULAR_GLOBAL_ROUTES.map((route) => {
              const active = route.id === selectedId;
              return (
                <Link
                  key={route.id}
                  href={`/flights?origin=${route.fromCode}&destination=${route.toCode}&originLabel=${encodeURIComponent(
                    `${route.fromCity} (${route.fromCode})`
                  )}&destLabel=${encodeURIComponent(`${route.toCity} (${route.toCode})`)}`}
                  onMouseEnter={() => setSelectedId(route.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 transition ${
                    active
                      ? "border-[#e5c17b]/60 bg-white/10 shadow-lg"
                      : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Plane className="h-4 w-4 text-[#e5c17b]" />
                    <div>
                      <p className="text-sm font-bold text-white">
                        {route.fromCity} → {route.toCity}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {route.fromCode}–{route.toCode} · {route.tag}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-[#e5c17b]">
                      {formatPrice(route.priceUsd)}
                    </span>
                    <p className="text-[10px] text-slate-400">from</p>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                openPartnerRouter({
                  title: "Interactive Global Flight Price Map",
                  subtitle: "Explore live airline fares across every continent.",
                  partnerName: "Travelpayouts Flight Map",
                  partnerColor: "#00bcd4",
                  category: "Flights",
                  url: TRAVELPAYOUTS_WIDGETS.flightMap,
                  embedSupported: true,
                })
              }
              className="gold-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
            >
              Explore Live Map <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              All Search Tools
            </Link>
          </div>
        </div>

        {/* Right Illuminated World Map SVG */}
        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#040d1b] p-4">
            <img
              src="/assets/images/map.png"
              alt="Global Flight Route Network"
              className="h-auto w-full rounded-xl opacity-35 mix-blend-screen"
            />
            <svg
              viewBox="0 0 1000 500"
              className="absolute inset-0 h-full w-full"
              aria-label="Animated global flight arcs"
            >
              <defs>
                <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e5c17b" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#e5c17b" stopOpacity="0" />
                </radialGradient>
              </defs>

              {POPULAR_GLOBAL_ROUTES.map((route) => {
                const [x1, y1] = route.fromCoords;
                const [x2, y2] = route.toCoords;
                const cx = (x1 + x2) / 2;
                const cy = Math.min(y1, y2) - 70;
                const active = route.id === selectedId;
                return (
                  <g key={route.id}>
                    <path
                      d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                      fill="none"
                      stroke={active ? "#e5c17b" : "#38bdf8"}
                      strokeWidth={active ? 2.6 : 1.3}
                      strokeOpacity={active ? 0.95 : 0.45}
                      className="route-arc"
                    />
                    <circle cx={x1} cy={y1} r={active ? 14 : 9} fill="url(#nodeGlow)" />
                    <circle cx={x1} cy={y1} r={3.5} fill="#e5c17b" />
                    <circle cx={x2} cy={y2} r={active ? 14 : 9} fill="url(#nodeGlow)" />
                    <circle cx={x2} cy={y2} r={3.5} fill="#38bdf8" />
                    {active && (
                      <>
                        <text
                          x={x1}
                          y={y1 - 10}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="13"
                          fontWeight="700"
                        >
                          {route.fromCity}
                        </text>
                        <text
                          x={x2}
                          y={y2 - 10}
                          textAnchor="middle"
                          fill="#e5c17b"
                          fontSize="13"
                          fontWeight="700"
                        >
                          {route.toCity}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
