import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Plane,
} from "lucide-react";
import type { NzMarketConfig } from "@/lib/nz-tours-data";
import {
  NZ_FLAGSHIP_PACKAGES,
  WHATSAPP_DISPLAY,
  WHATSAPP_LINK,
  formatMarketPrice,
} from "@/lib/nz-tours-data";
import { NzTrustBlock } from "./NzTrustBlock";

export function NzMarketView({ market }: { market: NzMarketConfig }) {
  const orderedPackages = market.recommendedSlugs
    .map((slug) => NZ_FLAGSHIP_PACKAGES.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="space-y-14 bg-[#090d16] pb-20 text-white">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/nz-tours"
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All New Zealand Tours
          </Link>

          <span className="block w-fit rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            For Visitors From {market.country} · {market.currencyCode}
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            {market.headline}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{market.intro}</p>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="glass-panel rounded-2xl p-5">
              <Calendar className="mb-2 h-5 w-5 text-[#00a8e8]" />
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Best Travel Window
              </p>
              <p className="mt-1 text-sm text-slate-200">{market.bestWindow}</p>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <Plane className="mb-2 h-5 w-5 text-[#00a8e8]" />
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Flight & Arrival Tip
              </p>
              <p className="mt-1 text-sm text-slate-200">{market.flightTip}</p>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <Clock className="mb-2 h-5 w-5 text-[#00a8e8]" />
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Support Window
              </p>
              <p className="mt-1 text-sm text-slate-200">{market.supportHours}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/custom-trip?package=${encodeURIComponent(`NZ Trip from ${market.country}`)}`}
              className="brand-btn rounded-xl px-6 py-3 text-sm font-extrabold"
            >
              Get a Free Quote in {market.currencyCode} →
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" /> WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* Packages in Local Currency */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-bold text-white">
            Recommended Itineraries ({market.currencyCode} Estimates)
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Indicative {market.currencyCode} equivalents shown alongside base NZD rates; final
            quotes are confirmed transparently in your preferred currency.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {orderedPackages.map((pkg) => (
            <div
              key={pkg.slug}
              className="glass-panel flex flex-col justify-between overflow-hidden rounded-2xl"
            >
              <div>
                <img src={pkg.heroImage} alt={pkg.name} className="h-44 w-full object-cover" />
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
                    {pkg.durationDays} Days · {pkg.nights} Nights
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">{pkg.name}</h3>
                  <p className="mt-2 text-xs text-slate-400">{pkg.routeSummary}</p>

                  <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs">
                    <p className="flex justify-between">
                      <span className="text-slate-400">Private from:</span>
                      <span className="font-extrabold text-[#00a8e8]">
                        {formatMarketPrice(pkg.privatePriceNzd, market)}
                      </span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-slate-400">Small group from:</span>
                      <span className="font-bold text-white">
                        {formatMarketPrice(pkg.smallGroupPriceNzd, market)}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      (Base: NZ${pkg.privatePriceNzd.toLocaleString("en-US")} / NZ$
                      {pkg.smallGroupPriceNzd.toLocaleString("en-US")})
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 px-6 py-4">
                <Link
                  href={`/nz-tours/${pkg.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
                >
                  View Full Itinerary <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Market Highlights & Visa Link */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-6">
          <h2 className="mb-4 text-lg font-bold text-white">
            Designed for {market.country} Guests
          </h2>
          <ul className="space-y-3 text-sm text-slate-300">
            {market.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00a8e8]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-2xl p-6">
          <div>
            <h2 className="mb-2 text-lg font-bold text-white">Entry & Visa Guidance</h2>
            <p className="text-sm leading-relaxed text-slate-300">{market.visaNote}</p>
          </div>
          <a
            href={market.visaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-xl border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-4 py-2.5 text-xs font-bold text-[#00a8e8] hover:bg-[#00a8e8]/20"
          >
            {market.visaLabel} <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <NzTrustBlock />
      </section>
    </div>
  );
}
