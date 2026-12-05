"use client";

import React from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import type { AffiliateLinkItem } from "@/lib/types";
import { useApp } from "@/components/providers/AppProvider";

interface Props {
  deals: AffiliateLinkItem[];
  destinations: AffiliateLinkItem[];
  styles: AffiliateLinkItem[];
}

export function AffiliatesClient({ deals, destinations, styles }: Props) {
  const { openPartnerRouter } = useApp();

  const renderGroup = (title: string, subtitle: string, items: AffiliateLinkItem[]) => (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.name}
            onClick={() =>
              openPartnerRouter({
                title: item.name,
                subtitle: "Verified Bhuraro Partner Affiliate Route",
                partnerName: "TourRadar Global",
                partnerColor: "#E8490F",
                category: "Tours & Activities",
                url: item.url,
              })
            }
            className="glass-panel group flex items-center justify-between rounded-2xl p-5 text-left transition hover:-translate-y-0.5 hover:border-[#00a8e8]/40"
          >
            <div>
              <p className="text-xs font-semibold text-cyan-300">Direct Affiliate Route</p>
              <h3 className="mt-1 text-lg font-bold text-white group-hover:text-[#00a8e8]">
                {item.name}
              </h3>
            </div>
            <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#00a8e8]" />
          </button>
        ))}
      </div>
    </section>
  );

  return (
    <div className="space-y-14 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Sparkles className="h-3.5 w-3.5" /> Partner Network
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Global <span className="gold-gradient-text">Affiliate Showcase</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Browse curated tour deals, regional corridors, and travel styles connected directly to
            our global partner links.
          </p>
        </div>
      </section>

      {renderGroup("Hot Deals & Last Minute", "High-demand seasonal promotions.", deals)}
      {renderGroup("Popular Global Regions", "Direct regional tour landing routes.", destinations)}
      {renderGroup("Travel Styles", "Curated experiential categories.", styles)}
    </div>
  );
}
