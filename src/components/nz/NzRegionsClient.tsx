"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Compass, MapPin } from "lucide-react";
import type { NzRegionalPackage } from "@/lib/nz-tours-data";
import { NzTrustBlock } from "./NzTrustBlock";

export function NzRegionsClient({ packages }: { packages: NzRegionalPackage[] }) {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", "North Island", "South Island", "West Coast", "Fiordland & South"];

  const filtered = useMemo(() => {
    if (filter === "All") return packages;
    return packages.filter((p) => p.island === filter);
  }, [packages, filter]);

  return (
    <div className="space-y-14 bg-[#090d16] pb-20 text-white">
      <section className="border-b border-white/10 bg-[#090d16] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/nz-tours"
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to New Zealand Tours
          </Link>

          <span className="ml-0 block w-fit rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            3 to 5 Day Focused Breaks
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Short New Zealand <span className="brand-gradient-text">Regional Packages</span>
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Short on time, or want to focus on one area? Pick a region—or combine any two regions
            into a seamless itinerary. Every tour can be private or small group, with hotels,
            vehicle, and daily door-to-door pickup included.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  filter === cat
                    ? "bg-[#00a8e8] text-white"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => (
            <div
              key={pkg.id}
              className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[#00a8e8]/50"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#00a8e8]">
                    <MapPin className="h-3 w-3" /> {pkg.island}
                  </span>
                  {pkg.popular && (
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      Most Searched
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-white">{pkg.title}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <Compass className="h-3.5 w-3.5 text-[#00a8e8]" /> {pkg.days} Days / {pkg.nights}{" "}
                  Nights
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{pkg.summary}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <span className="block text-[11px] text-slate-400">From (NZD twin share)</span>
                  <span className="text-xl font-extrabold text-[#00a8e8]">
                    NZ${pkg.priceNzd.toLocaleString("en-US")} pp
                  </span>
                </div>
                <Link
                  href={`/custom-trip?package=${encodeURIComponent(`${pkg.title} (${pkg.days} Days)`)}`}
                  className="brand-btn rounded-xl px-4 py-2.5 text-xs font-extrabold"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <NzTrustBlock />
      </section>
    </div>
  );
}
