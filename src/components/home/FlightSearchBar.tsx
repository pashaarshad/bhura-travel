"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight, Calendar, MapPin, Search, Users } from "lucide-react";
import type { Airport } from "@/lib/types";

interface Props {
  initialOrigin?: string;
  initialDestination?: string;
  initialDepart?: string;
  initialReturn?: string;
  initialPassengers?: number;
  initialCabin?: string;
  initialTripType?: "roundtrip" | "oneway" | "multicity";
  compact?: boolean;
}

export function FlightSearchBar({
  initialOrigin = "New York (JFK)",
  initialDestination = "London (LHR)",
  initialDepart,
  initialReturn,
  initialPassengers = 1,
  initialCabin = "Economy",
  initialTripType = "roundtrip",
}: Props) {
  const router = useRouter();

  const defaultDepart =
    initialDepart || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  const defaultReturn =
    initialReturn || new Date(Date.now() + 21 * 86400000).toISOString().slice(0, 10);

  const [tripType, setTripType] = useState<"roundtrip" | "oneway" | "multicity">(initialTripType);
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const [departDate, setDepartDate] = useState(defaultDepart);
  const [returnDate, setReturnDate] = useState(defaultReturn);
  const [passengers, setPassengers] = useState(initialPassengers);
  const [cabin, setCabin] = useState(initialCabin);
  const [paxOpen, setPaxOpen] = useState(false);

  const [originResults, setOriginResults] = useState<Airport[]>([]);
  const [destResults, setDestResults] = useState<Airport[]>([]);
  const [activeField, setActiveField] = useState<"origin" | "destination" | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveField(null);
        setPaxOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const fetchAirports = async (q: string, target: "origin" | "destination") => {
    try {
      const clean = q.replace(/\([A-Z]{3}\)/g, "").trim();
      const res = await fetch(`/api/airports?q=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (target === "origin") setOriginResults(data.airports || []);
      else setDestResults(data.airports || []);
    } catch {
      // ignore
    }
  };

  const extractCode = (val: string, fallback: string) => {
    const match = val.toUpperCase().match(/\(([A-Z]{3})\)/);
    if (match) return match[1];
    const letters = val.replace(/[^A-Za-z]/g, "").toUpperCase();
    return letters.slice(0, 3) || fallback;
  };

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const oCode = extractCode(origin, "JFK");
    const dCode = extractCode(destination, "LHR");
    const params = new URLSearchParams({
      origin: oCode,
      destination: dCode,
      originLabel: origin,
      destLabel: destination,
      depart: departDate,
      passengers: String(passengers),
      cabin,
      tripType,
    });
    if (tripType === "roundtrip" && returnDate) {
      params.set("return", returnDate);
    }
    router.push(`/flights?${params.toString()}`);
  };

  return (
    <div ref={containerRef} className="w-full">
      {/* Trip Type Pills */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {(
          [
            { id: "roundtrip", label: "Round Trip" },
            { id: "oneway", label: "One Way" },
            { id: "multicity", label: "Multi-City" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTripType(t.id)}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
              tripType === t.id
                ? "bg-white text-[#071426] shadow-md"
                : "border border-white/15 bg-[#091b36]/80 text-slate-200 hover:bg-white/15"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Main White Floating Search Bar */}
      <form
        onSubmit={handleSubmit}
        className="glass-light relative grid grid-cols-1 gap-2 rounded-2xl p-2.5 text-slate-900 shadow-2xl md:grid-cols-12 md:items-center md:gap-0 md:p-2"
      >
        {/* From */}
        <div className="relative md:col-span-3 md:border-r md:border-slate-200 md:pr-2">
          <label className="block px-3 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            From
          </label>
          <div className="flex items-center gap-2 px-3 pb-1.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#0b3c5d]" />
            <input
              type="text"
              value={origin}
              onFocus={() => {
                setActiveField("origin");
                fetchAirports(origin, "origin");
              }}
              onChange={(e) => {
                setOrigin(e.target.value);
                setActiveField("origin");
                fetchAirports(e.target.value, "origin");
              }}
              placeholder="City or Airport"
              className="w-full bg-transparent text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {activeField === "origin" && originResults.length > 0 && (
            <div className="absolute left-0 top-full z-40 mt-2 max-h-64 w-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xl">
              {originResults.map((a) => (
                <button
                  key={`${a.code}-${a.name}`}
                  type="button"
                  onClick={() => {
                    setOrigin(`${a.city} (${a.code})`);
                    setActiveField(null);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-slate-100"
                >
                  <div>
                    <p className="font-bold text-slate-900">
                      {a.city}, {a.country}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">{a.name}</p>
                  </div>
                  <span className="ml-2 rounded bg-[#0b3c5d]/10 px-2 py-0.5 font-extrabold text-[#0b3c5d]">
                    {a.code}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* To + Swap */}
        <div className="relative md:col-span-3 md:border-r md:border-slate-200 md:px-2">
          <button
            type="button"
            onClick={handleSwap}
            title="Swap origin and destination"
            className="absolute -left-3.5 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-[#d4af37] hover:text-[#0b3c5d] md:flex"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
          <label className="block px-3 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            To
          </label>
          <div className="flex items-center gap-2 px-3 pb-1.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#d4af37]" />
            <input
              type="text"
              value={destination}
              onFocus={() => {
                setActiveField("destination");
                fetchAirports(destination, "destination");
              }}
              onChange={(e) => {
                setDestination(e.target.value);
                setActiveField("destination");
                fetchAirports(e.target.value, "destination");
              }}
              placeholder="Where to?"
              className="w-full bg-transparent text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {activeField === "destination" && destResults.length > 0 && (
            <div className="absolute left-0 top-full z-40 mt-2 max-h-64 w-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xl">
              {destResults.map((a) => (
                <button
                  key={`${a.code}-${a.name}`}
                  type="button"
                  onClick={() => {
                    setDestination(`${a.city} (${a.code})`);
                    setActiveField(null);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-slate-100"
                >
                  <div>
                    <p className="font-bold text-slate-900">
                      {a.city}, {a.country}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">{a.name}</p>
                  </div>
                  <span className="ml-2 rounded bg-[#0b3c5d]/10 px-2 py-0.5 font-extrabold text-[#0b3c5d]">
                    {a.code}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-2 md:col-span-3 md:border-r md:border-slate-200 md:px-2">
          <div>
            <label className="block px-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Departure
            </label>
            <div className="flex items-center gap-1.5 px-2 pb-1.5">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <input
                type="date"
                value={departDate}
                onChange={(e) => setDepartDate(e.target.value)}
                className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div className={tripType === "oneway" ? "opacity-40" : ""}>
            <label className="block px-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Return
            </label>
            <div className="flex items-center gap-1.5 px-2 pb-1.5">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <input
                type="date"
                disabled={tripType === "oneway"}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full bg-transparent text-xs font-bold text-slate-900 focus:outline-none sm:text-sm"
              />
            </div>
          </div>
        </div>

        {/* Passengers & Cabin */}
        <div className="relative md:col-span-2 md:px-2">
          <button
            type="button"
            onClick={() => setPaxOpen((v) => !v)}
            className="w-full px-2 py-1 text-left"
          >
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Passengers & Class
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-slate-900 sm:text-sm">
              <Users className="h-3.5 w-3.5 text-[#0b3c5d]" />
              <span className="truncate">
                {passengers} {passengers === 1 ? "Adult" : "Adults"} · {cabin}
              </span>
            </span>
          </button>

          {paxOpen && (
            <div className="absolute right-0 top-full z-40 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Adults</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 font-bold hover:bg-slate-100"
                  >
                    −
                  </button>
                  <span className="w-5 text-center text-sm font-bold">{passengers}</span>
                  <button
                    type="button"
                    onClick={() => setPassengers((p) => Math.min(9, p + 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 font-bold hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Cabin Class
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {["Economy", "Premium Economy", "Business", "First"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setCabin(c);
                      setPaxOpen(false);
                    }}
                    className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                      cabin === c
                        ? "bg-[#071426] text-[#e5c17b]"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search CTA */}
        <div className="md:col-span-1 md:flex md:justify-end">
          <button
            type="submit"
            className="gold-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-extrabold shadow-lg md:w-full"
          >
            <Search className="h-4 w-4" />
            <span className="md:hidden lg:inline">Search</span>
          </button>
        </div>
      </form>
    </div>
  );
}
