"use client";

import React, { useState } from "react";
import { Compass, Plane } from "lucide-react";
import { POPULAR_GLOBAL_ROUTES } from "@/lib/constants";

export function GlobalRouteExplorer() {
  const [selectedId, setSelectedId] = useState(POPULAR_GLOBAL_ROUTES[0].id);
  const selectedRoute =
    POPULAR_GLOBAL_ROUTES.find((r) => r.id === selectedId) || POPULAR_GLOBAL_ROUTES[0];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#090d16] p-6 shadow-2xl sm:p-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Interactive Corridor Selector */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#00a8e8]">
              <Compass className="h-3.5 w-3.5" /> Interactive Network
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
              Global Route Explorer
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              Select any international corridor below to preview its animated flight arc across
              our global network.
            </p>
          </div>

          <div className="space-y-2.5">
            {POPULAR_GLOBAL_ROUTES.map((route) => {
              const active = route.id === selectedId;
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => setSelectedId(route.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                    active
                      ? "border-[#00a8e8] bg-white/10 shadow-lg"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Plane
                      className={`h-4 w-4 transition ${
                        active ? "text-[#00a8e8]" : "text-slate-500"
                      }`}
                    />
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
                    <span
                      className={`text-xs font-bold ${
                        active ? "text-[#00a8e8]" : "text-slate-300"
                      }`}
                    >
                      {route.duration}
                    </span>
                    <p className="text-[10px] text-slate-400">{route.distance}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Illuminated Animated World Map */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#05080f] p-4">
            <div className="relative overflow-hidden rounded-xl">
              <img
                src="/assets/images/map.png"
                alt="Global Flight Route Network"
                className="block h-auto w-full opacity-35 mix-blend-screen"
              />
              <svg
                viewBox="0 0 1000 500"
                className="absolute inset-0 h-full w-full"
                aria-label="Animated global flight arcs"
              >
                <defs>
                  <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00a8e8" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#3b4cca" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {POPULAR_GLOBAL_ROUTES.map((route) => {
                  const [x1, y1] = route.fromCoords;
                  const [x2, y2] = route.toCoords;
                  const cx = (x1 + x2) / 2;
                  const cy = Math.min(y1, y2) - 70;
                  const active = route.id === selectedId;
                  return (
                    <g
                      key={route.id}
                      onClick={() => setSelectedId(route.id)}
                      className="cursor-pointer"
                    >
                      <path
                        d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                        fill="none"
                        stroke={active ? "#00a8e8" : "#64748b"}
                        strokeWidth={active ? 2.8 : 1.2}
                        strokeOpacity={active ? 0.95 : 0.35}
                        className="route-arc"
                      />
                      <circle cx={x1} cy={y1} r={active ? 15 : 8} fill="url(#nodeGlow)" />
                      <circle cx={x1} cy={y1} r={active ? 4.5 : 3} fill="#ffffff" />
                      <circle cx={x2} cy={y2} r={active ? 15 : 8} fill="url(#nodeGlow)" />
                      <circle cx={x2} cy={y2} r={active ? 4.5 : 3} fill="#00a8e8" />
                      {active && (
                        <>
                          <text
                            x={x1}
                            y={y1 - 12}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="13"
                            fontWeight="700"
                          >
                            {route.fromCity} ({route.fromCode})
                          </text>
                          <text
                            x={x2}
                            y={y2 - 12}
                            textAnchor="middle"
                            fill="#38bdf8"
                            fontSize="13"
                            fontWeight="700"
                          >
                            {route.toCity} ({route.toCode})
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-slate-300">
              <span>
                Active Corridor:{" "}
                <strong className="text-white">
                  {selectedRoute.fromCity} ({selectedRoute.fromCode}) → {selectedRoute.toCity} (
                  {selectedRoute.toCode})
                </strong>
              </span>
              <span className="font-semibold text-[#00a8e8]">
                {selectedRoute.duration} · {selectedRoute.distance}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
