import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  HelpCircle,
  Info,
  MapPin,
  MessageCircle,
  XCircle,
} from "lucide-react";
import type { NzFlagshipPackage } from "@/lib/nz-tours-data";
import { WHATSAPP_LINK } from "@/lib/nz-tours-data";
import { NzTrustBlock } from "./NzTrustBlock";

export function NzPackageDetailView({ pkg }: { pkg: NzFlagshipPackage }) {
  return (
    <div className="space-y-14 bg-[#090d16] pb-20 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src={pkg.heroImage}
            alt={pkg.name}
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090d16]/85 via-[#090d16]/80 to-[#090d16]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
          <Link
            href="/nz-tours"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All New Zealand Tours
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#00a8e8]/15 px-3 py-1 text-xs font-bold text-[#00a8e8]">
              {pkg.code} · {pkg.durationDays} Days / {pkg.nights} Nights
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
              Door-to-Door Pickup Included
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            {pkg.headline}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{pkg.overview}</p>
          <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#00a8e8]">
            <MapPin className="h-4 w-4" /> {pkg.routeSummary}
          </p>

          {/* Pricing Banner */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-3xl">
            <div className="glass-panel rounded-2xl p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
                Private Tour (Your Group Only)
              </p>
              <p className="mt-1 text-2xl font-extrabold text-white">
                From NZ${pkg.privatePriceNzd.toLocaleString("en-US")}{" "}
                <span className="text-xs font-normal text-slate-400">pp twin share</span>
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Small Group Departure
              </p>
              <p className="mt-1 text-2xl font-extrabold text-white">
                From NZ${pkg.smallGroupPriceNzd.toLocaleString("en-US")}{" "}
                <span className="text-xs font-normal text-slate-400">pp twin share</span>
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/custom-trip?package=${encodeURIComponent(`${pkg.name} (${pkg.durationDays} Days)`)}`}
              className="brand-btn rounded-xl px-6 py-3.5 text-sm font-extrabold"
            >
              Get a Quote for This Trip →
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" /> Ask on WhatsApp
            </a>
            <Link
              href="/private-or-small-group"
              className="inline-flex items-center rounded-xl border border-white/15 px-5 py-3.5 text-sm font-semibold text-slate-300 hover:bg-white/5"
            >
              Private vs Small Group
            </Link>
          </div>
        </div>
      </section>

      {/* Day by Day Itinerary */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-[#00a8e8]" />
          <h2 className="font-display text-3xl font-bold text-white">Day-by-Day Itinerary</h2>
        </div>

        <div className="space-y-3">
          {pkg.dayByDay.map((d) => (
            <div
              key={d.day}
              className="glass-panel flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-start sm:gap-6"
            >
              <span className="inline-block w-24 shrink-0 rounded-lg bg-[#00a8e8]/15 px-3 py-1.5 text-center text-xs font-extrabold text-[#00a8e8]">
                {d.day}
              </span>
              <div>
                <h3 className="text-base font-bold text-white">{d.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{d.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Included / Not Included / Good to Know */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-3">
        <div className="glass-panel rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" /> What&apos;s Included
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {pkg.included.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
            <XCircle className="h-5 w-5 text-rose-400" /> Not Included
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {pkg.notIncluded.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
            <Info className="h-5 w-5 text-[#00a8e8]" /> Good to Know
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {pkg.goodToKnow.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a8e8]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="mb-5 flex items-center gap-2 font-display text-2xl font-bold text-white">
            <HelpCircle className="h-5 w-5 text-[#00a8e8]" /> Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {pkg.faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-sm font-bold text-[#00a8e8]">{faq.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Terms Block near Quote CTA */}
      <section className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        <NzTrustBlock />
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#00a8e8]/30 bg-[#00a8e8]/10 p-6">
          <div>
            <h3 className="text-lg font-bold text-white">Ready to customize {pkg.name}?</h3>
            <p className="text-xs text-slate-300">
              Tell us your travel dates and hotel tier—we reply within 24 hours.
            </p>
          </div>
          <Link
            href={`/custom-trip?package=${encodeURIComponent(`${pkg.name} (${pkg.durationDays} Days)`)}`}
            className="brand-btn rounded-xl px-6 py-3 text-xs font-extrabold"
          >
            Get a Free Quote →
          </Link>
        </div>
      </section>
    </div>
  );
}
