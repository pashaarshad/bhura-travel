"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Filter,
  Plane,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import type { FlightResult } from "@/lib/types";
import { useApp } from "@/components/providers/AppProvider";
import { FlightSearchBar } from "@/components/home/FlightSearchBar";

type SortTab = "recommended" | "cheapest" | "fastest" | "direct";

function parseDurationMins(dur: string): number {
  const m = dur.match(/(\d+)h\s*(\d+)m/);
  if (!m) return 999;
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
}

export function FlightResultsClient() {
  const sp = useSearchParams();
  const { formatPrice, openPartnerRouter } = useApp();

  const origin = sp.get("origin") || "JFK";
  const destination = sp.get("destination") || "LHR";
  const originLabel = sp.get("originLabel") || `Origin (${origin})`;
  const destLabel = sp.get("destLabel") || `Destination (${destination})`;
  const depart =
    sp.get("depart") || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  const returnDate = sp.get("return") || "";
  const passengers = Number(sp.get("passengers") || "1") || 1;
  const cabin = sp.get("cabin") || "Economy";
  const tripType = (sp.get("tripType") as "roundtrip" | "oneway" | "multicity") || "roundtrip";

  const [loading, setLoading] = useState(true);
  const [flights, setFlights] = useState<FlightResult[]>([]);
  const [liveCount, setLiveCount] = useState(0);

  const [sortTab, setSortTab] = useState<SortTab>("recommended");
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [stopsFilter, setStopsFilter] = useState<"all" | "direct" | "1stop">("all");
  const [maxPriceUsd, setMaxPriceUsd] = useState<number>(3500);
  const [freeCancelOnly, setFreeCancelOnly] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const qs = new URLSearchParams({
      origin,
      destination,
      depart,
      passengers: String(passengers),
      cabin,
      tripType,
    });
    if (returnDate) qs.set("return", returnDate);

    fetch(`/api/flights/search?${qs.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setFlights(data.flights || []);
        setLiveCount(data.meta?.livePricesFound || 0);
        setSelectedAirlines([]);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [origin, destination, depart, returnDate, passengers, cabin, tripType]);

  const airlineList = useMemo(() => {
    const map = new Map<string, string>();
    for (const f of flights) {
      map.set(f.outbound.airline, f.outbound.airlineName);
    }
    return Array.from(map.entries());
  }, [flights]);

  const filteredFlights = useMemo(() => {
    const list = flights.filter((f) => {
      if (selectedAirlines.length > 0 && !selectedAirlines.includes(f.outbound.airline)) {
        return false;
      }
      if (stopsFilter === "direct" && f.outbound.stops !== 0) return false;
      if (stopsFilter === "1stop" && f.outbound.stops > 1) return false;
      if (f.priceUsd > maxPriceUsd) return false;
      if (freeCancelOnly && !f.freeCancellation) return false;
      if (sortTab === "direct" && f.outbound.stops !== 0) return false;
      return true;
    });

    if (sortTab === "cheapest") {
      list.sort((a, b) => a.priceUsd - b.priceUsd);
    } else if (sortTab === "fastest") {
      list.sort(
        (a, b) =>
          parseDurationMins(a.outbound.duration) - parseDurationMins(b.outbound.duration)
      );
    } else {
      // Recommended balances price and stops
      list.sort(
        (a, b) =>
          a.priceUsd + a.outbound.stops * 85 - (b.priceUsd + b.outbound.stops * 85)
      );
    }
    return list;
  }, [flights, selectedAirlines, stopsFilter, maxPriceUsd, freeCancelOnly, sortTab]);

  const toggleAirline = (code: string) => {
    setSelectedAirlines((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  return (
    <div className="min-h-screen bg-[#050f20] pb-16">
      {/* Top Search Header */}
      <div className="border-b border-white/10 bg-[#08172e] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#e5c17b]">
                Global Flight Comparison
              </p>
              <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {origin} → {destination} Flights
              </h1>
            </div>
            <div className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              {liveCount > 0
                ? `${liveCount} Live API Fares Anchored`
                : "Live Partner Routing Ready"}
            </div>
          </div>

          <FlightSearchBar
            initialOrigin={originLabel}
            initialDestination={destLabel}
            initialDepart={depart}
            initialReturn={returnDate || undefined}
            initialPassengers={passengers}
            initialCabin={cabin}
            initialTripType={tripType}
            compact
          />
        </div>
      </div>

      {/* Main Results Grid */}
      <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside className="space-y-5 lg:col-span-3">
          <div className="glass-panel rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold text-white">
                <SlidersHorizontal className="h-4 w-4 text-[#e5c17b]" /> Filters
              </h2>
              <button
                onClick={() => {
                  setSelectedAirlines([]);
                  setStopsFilter("all");
                  setMaxPriceUsd(3500);
                  setFreeCancelOnly(false);
                }}
                className="text-xs font-semibold text-cyan-400 hover:underline"
              >
                Reset
              </button>
            </div>

            {/* Stops */}
            <div className="border-b border-white/10 pb-4">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                Stops
              </p>
              <div className="space-y-2 text-xs text-slate-200">
                {[
                  { id: "all", label: "Any stops" },
                  { id: "direct", label: "Direct flights only" },
                  { id: "1stop", label: "Up to 1 stop" },
                ].map((opt) => (
                  <label key={opt.id} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="stops"
                      checked={stopsFilter === opt.id}
                      onChange={() => setStopsFilter(opt.id as typeof stopsFilter)}
                      className="accent-[#e5c17b]"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Max Price */}
            <div className="border-b border-white/10 py-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-slate-400">Max Fare</span>
                <span className="font-bold text-[#e5c17b]">{formatPrice(maxPriceUsd)}</span>
              </div>
              <input
                type="range"
                min={150}
                max={3500}
                step={50}
                value={maxPriceUsd}
                onChange={(e) => setMaxPriceUsd(Number(e.target.value))}
                className="w-full accent-[#e5c17b]"
              />
            </div>

            {/* Airlines */}
            <div className="border-b border-white/10 py-4">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                Airlines
              </p>
              <div className="space-y-2 text-xs text-slate-200">
                {airlineList.map(([code, name]) => (
                  <label key={code} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedAirlines.includes(code)}
                      onChange={() => toggleAirline(code)}
                      className="accent-[#e5c17b]"
                    />
                    <span className="truncate">{name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Flexibility */}
            <div className="pt-4">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-200">
                <input
                  type="checkbox"
                  checked={freeCancelOnly}
                  onChange={(e) => setFreeCancelOnly(e.target.checked)}
                  className="accent-[#e5c17b]"
                />
                Flexible / Free Cancellation Options
              </label>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 text-xs text-slate-300">
            <ShieldCheck className="mb-2 h-5 w-5 text-[#e5c17b]" />
            <p className="font-bold text-white">Bhuraro Direct Routing Guarantee</p>
            <p className="mt-1 leading-relaxed text-slate-400">
              Select any flight to preview the verified partner checkout or jump straight to
              Aviasales / Klook with zero Bhuraro markup.
            </p>
          </div>
        </aside>

        {/* Flight Cards */}
        <div className="space-y-4 lg:col-span-9">
          {/* Sort Tabs */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(
              [
                { id: "recommended", label: "Recommended" },
                { id: "cheapest", label: "Cheapest" },
                { id: "fastest", label: "Fastest" },
                { id: "direct", label: "Direct Only" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSortTab(tab.id)}
                className={`rounded-xl px-4 py-3 text-xs font-bold transition sm:text-sm ${
                  sortTab === tab.id
                    ? "bg-[#e5c17b] text-[#071426] shadow-lg"
                    : "border border-white/10 bg-[#091a34] text-slate-300 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-32 animate-pulse rounded-2xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : filteredFlights.length === 0 ? (
            <div className="glass-panel rounded-2xl p-10 text-center">
              <Filter className="mx-auto mb-3 h-8 w-8 text-[#e5c17b]" />
              <h3 className="text-lg font-bold text-white">No flights match your current filters</h3>
              <p className="mt-1 text-sm text-slate-400">
                Try relaxing your stops or maximum fare filter to view all partner options.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFlights.map((flight) => (
                <div
                  key={flight.id}
                  className="glass-light flex flex-col justify-between gap-4 rounded-2xl p-5 text-slate-900 shadow-lg transition hover:-translate-y-0.5 md:flex-row md:items-center"
                >
                  {/* Airline & Legs */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <img
                        src={flight.outbound.airlineLogo}
                        alt={flight.outbound.airlineName}
                        className="h-10 w-10 rounded-lg border border-slate-200 bg-white object-contain p-1"
                      />
                      <div className="min-w-[130px]">
                        <p className="text-sm font-extrabold text-slate-900">
                          {flight.outbound.airlineName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {flight.outbound.flightNumber} · {flight.cabinClass}
                        </p>
                      </div>

                      <div className="flex flex-1 items-center justify-between gap-4 sm:justify-start sm:gap-8">
                        <div>
                          <p className="text-lg font-extrabold text-slate-900">
                            {flight.outbound.departureTime}
                          </p>
                          <p className="text-xs font-bold text-slate-500">
                            {flight.outbound.departureAirport}
                          </p>
                        </div>

                        <div className="flex flex-col items-center text-center">
                          <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                            <Clock className="h-3 w-3" /> {flight.outbound.duration}
                          </span>
                          <div className="my-1 flex w-24 items-center gap-1">
                            <span className="h-px flex-1 bg-slate-300" />
                            <Plane className="h-3.5 w-3.5 text-[#0b3c5d]" />
                            <span className="h-px flex-1 bg-slate-300" />
                          </div>
                          <span
                            className={`text-[11px] font-bold ${
                              flight.outbound.stops === 0 ? "text-emerald-600" : "text-amber-600"
                            }`}
                          >
                            {flight.outbound.stops === 0
                              ? "Direct"
                              : `${flight.outbound.stops} stop (${flight.outbound.stopCities.join(
                                  ", "
                                )})`}
                          </span>
                        </div>

                        <div>
                          <p className="text-lg font-extrabold text-slate-900">
                            {flight.outbound.arrivalTime}
                          </p>
                          <p className="text-xs font-bold text-slate-500">
                            {flight.outbound.arrivalAirport}
                          </p>
                        </div>
                      </div>
                    </div>

                    {flight.inbound && (
                      <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                          Return
                        </span>
                        <span className="font-bold text-slate-900">
                          {flight.inbound.departureTime} {flight.inbound.departureAirport} →{" "}
                          {flight.inbound.arrivalTime} {flight.inbound.arrivalAirport}
                        </span>
                        <span>({flight.inbound.duration})</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" /> {flight.baggage}
                      </span>
                      {flight.freeCancellation && (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                          Free Cancellation Option
                        </span>
                      )}
                      {flight.outbound.isLiveAPI && (
                        <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 font-semibold text-cyan-700">
                          Live Fare Feed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price & Route Actions */}
                  <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t border-slate-100 pt-4 md:w-52 md:flex-col md:items-end md:border-l md:border-t-0 md:pl-5 md:pt-0">
                    <div className="md:text-right">
                      <p className="text-2xl font-extrabold text-[#071426]">
                        {formatPrice(flight.priceUsd)}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Total for {passengers} {passengers === 1 ? "adult" : "adults"}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 md:w-full">
                      <button
                        onClick={() =>
                          openPartnerRouter({
                            title: `${flight.outbound.airlineName} · ${flight.outbound.departureAirport} → ${flight.outbound.arrivalAirport}`,
                            subtitle: `Departure ${depart}${
                              returnDate ? ` · Return ${returnDate}` : ""
                            } · ${passengers} Passenger(s) · ${flight.cabinClass}`,
                            partnerName: flight.bookingOptions[0]?.platform || "Aviasales",
                            partnerColor: flight.bookingOptions[0]?.color || "#FF6C00",
                            category: "Flights",
                            url: flight.deepLink,
                            priceLabel: formatPrice(flight.priceUsd),
                            embedSupported: false,
                          })
                        }
                        className="gold-btn flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold shadow"
                      >
                        Select Flight <ExternalLink className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center justify-end gap-2">
                        {flight.bookingOptions.map((opt) => (
                          <button
                            key={opt.platform}
                            onClick={() =>
                              openPartnerRouter({
                                title: `${flight.outbound.departureAirport} → ${flight.outbound.arrivalAirport} via ${opt.platform}`,
                                subtitle: `${flight.outbound.airlineName} (${flight.outbound.flightNumber}) · ${flight.outbound.duration}`,
                                partnerName: opt.platform,
                                partnerColor: opt.color,
                                category: "Flights",
                                url: opt.link,
                                priceLabel: formatPrice(flight.priceUsd),
                              })
                            }
                            className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-[#0b3c5d] hover:text-[#0b3c5d]"
                          >
                            {opt.platform.split(" ")[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
