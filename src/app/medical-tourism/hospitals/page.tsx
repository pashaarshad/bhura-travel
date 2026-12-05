"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Building2, MapPin, ShieldCheck, Star } from "lucide-react";
import { SEEDED_HOSPITALS } from "@/lib/hospitals-data";

export default function HospitalsDirectoryPage() {
  const [cityFilter, setCityFilter] = useState("all");
  const [treatmentFilter, setTreatmentFilter] = useState("all");

  const cities = useMemo(
    () => Array.from(new Set(SEEDED_HOSPITALS.map((h) => h.city))),
    []
  );

  const filtered = useMemo(() => {
    return SEEDED_HOSPITALS.filter((h) => {
      if (cityFilter !== "all" && h.city !== cityFilter) return false;
      if (treatmentFilter !== "all" && !h.treatments.includes(treatmentFilter)) return false;
      return true;
    });
  }, [cityFilter, treatmentFilter]);

  return (
    <div className="space-y-12 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Building2 className="h-3.5 w-3.5" /> JCI & NABH Partner Network
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Verified Global Hospitals
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Browse accredited medical partners equipped for international fly-in patients.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <option value="all">All Cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={treatmentFilter}
              onChange={(e) => setTreatmentFilter(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <option value="all">All Specialties</option>
              <option value="dental">Dental Treatment</option>
              <option value="hair-transplant">Hair Transplant</option>
              <option value="ivf-fertility">IVF & Fertility</option>
              <option value="cosmetic-surgery">Cosmetic Surgery</option>
              <option value="orthopedic">Orthopedic Surgery</option>
            </select>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((h) => (
            <div key={h.id} className="glass-panel flex flex-col overflow-hidden rounded-2xl">
              <div className="relative h-48">
                <img src={h.image} alt={h.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#090d16]/85 px-3 py-1 text-[11px] font-bold text-emerald-300">
                  {h.accreditation}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#00a8e8]" /> {h.city}, {h.country}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#00a8e8]">
                    <Star className="h-3.5 w-3.5 fill-[#00a8e8]" /> {h.rating} ({h.reviewsCount})
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-white">{h.name}</h2>
                <p className="mt-1 text-xs font-mono text-cyan-300">{h.partnerId}</p>
                <p className="mt-2 flex-1 text-sm text-slate-300">{h.description}</p>
                <p className="mt-3 text-xs text-slate-400">
                  <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-emerald-400" />
                  {h.airportDistance} · Languages: {h.languages.join(", ")}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-sm font-extrabold text-[#00a8e8]">
                    From ${h.startingPriceUsd}
                  </span>
                  <Link
                    href="/medical-tourism#inquiry"
                    className="gold-btn rounded-xl px-4 py-2 text-xs font-extrabold"
                  >
                    Book Consultation
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
