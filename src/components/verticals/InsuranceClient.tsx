"use client";

import React from "react";
import { Compass, ExternalLink, Globe2, Plane, ShieldCheck } from "lucide-react";
import { TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { useApp } from "@/components/providers/AppProvider";
import { TravelpayoutsWidget } from "@/components/TravelpayoutsWidget";

const PROVIDERS = [
  {
    name: "World Nomads",
    badge: "Adventure Ready",
    desc: "Built for international explorers. Covers 200+ adventure activities, emergency medical evacuation, and gear protection.",
    url: "https://www.worldnomads.com/",
    icon: Compass,
    color: "#0EA5E9",
  },
  {
    name: "Allianz Global Travel",
    badge: "Global Leader",
    desc: "Comprehensive single-trip and annual multi-trip policies with 24/7 multilingual emergency medical assistance.",
    url: "https://www.allianztravelinsurance.com/",
    icon: Globe2,
    color: "#1D4ED8",
  },
  {
    name: "Cover-More Protection",
    badge: "Top Rated",
    desc: "Medical, trip cancellation, luggage delay, and overseas hospital cashless support worldwide.",
    url: "https://www.covermore.com/",
    icon: ShieldCheck,
    color: "#10B981",
  },
  {
    name: "Compensair Flight Claims",
    badge: "Up to €600",
    desc: "Delayed, cancelled, or overbooked flight? Check your air passenger compensation claim in 2 minutes.",
    url: TRAVELPAYOUTS_WIDGETS.compensair,
    icon: Plane,
    color: "#F59E0B",
    embed: true,
  },
];

export function InsuranceClient() {
  const { openPartnerRouter } = useApp();

  return (
    <div className="space-y-16 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <ShieldCheck className="h-3.5 w-3.5" /> Worldwide Protection
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Travel Insurance &{" "}
            <span className="gold-gradient-text">Flight Compensation</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Compare global travel protection plans for medical emergencies, baggage loss, and
            delayed flight claims—routed directly to trusted insurers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROVIDERS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.name}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:border-[#00a8e8]/40"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#00a8e8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#00a8e8]">
                      {p.badge}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white">{p.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.desc}</p>
                </div>
                <button
                  onClick={() =>
                    openPartnerRouter({
                      title: p.name,
                      subtitle: p.desc,
                      partnerName: p.name,
                      partnerColor: p.color,
                      category: "Insurance",
                      url: p.url,
                      embedSupported: Boolean(p.embed),
                    })
                  }
                  className="gold-btn mt-6 inline-flex w-fit items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-extrabold"
                >
                  Check Partner Plans <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="mb-2 text-center font-display text-2xl font-bold text-white">
            Instant Flight Delay & Cancellation Compensation Check
          </h2>
          <p className="mb-6 text-center text-sm text-slate-400">
            Powered by Compensair inside Bhuraro—verify eligibility directly.
          </p>
          <div className="overflow-hidden rounded-2xl bg-white p-2">
            <TravelpayoutsWidget scriptSrc={TRAVELPAYOUTS_WIDGETS.compensair} minHeight={360} />
          </div>
        </div>
      </section>
    </div>
  );
}
