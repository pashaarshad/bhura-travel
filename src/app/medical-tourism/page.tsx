import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HeartPulse, ShieldCheck, Star } from "lucide-react";
import { getTreatments, SEEDED_HOSPITALS } from "@/lib/data";
import { SITE_URL } from "@/lib/constants";
import { MedicalInquiryForm } from "@/components/medical/MedicalInquiryForm";

export const metadata: Metadata = {
  title: "Global Medical Tourism — Verified Hospitals & 60–80% Savings",
  description:
    "Compare JCI & NABH accredited hospitals globally for dental, hair transplant, IVF, cosmetic, and orthopedic care—with flights, stays, and airport pickups bundled.",
};

export default function MedicalTourismPage() {
  const treatments = getTreatments();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Bhuraro Medical Tourism",
    url: `${SITE_URL}/medical-tourism`,
    description:
      "Bhuraro connects international patients with accredited hospitals worldwide for affordable dental, hair transplant, IVF, cosmetic, and orthopedic care.",
    areaServed: ["United States", "United Kingdom", "Canada", "Australia", "UAE", "Europe", "Africa"],
  };

  return (
    <div className="space-y-16 bg-[#090d16] text-white pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300">
              <HeartPulse className="h-3.5 w-3.5" /> Global Medical Travel Platform
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              World-Class Healthcare Abroad.{" "}
              <span className="gold-gradient-text">Save 60–80%</span> on Costs.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Compare JCI & NABH accredited hospitals across global medical hubs—then route your
              treatment plan, flights, recovery hotel, and airport transfers in one seamless journey.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#treatments" className="gold-btn rounded-xl px-6 py-3 text-sm font-extrabold">
                Browse Treatments →
              </a>
              <Link
                href="/medical-tourism/hospitals"
                className="rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                Verified Hospitals
              </Link>
              <Link
                href="/medical-tourism/visa-guide"
                className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-bold text-cyan-300 hover:bg-cyan-500/20"
              >
                Medical Visa Guide
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {treatments.slice(0, 4).map((t) => (
              <Link
                key={t.slug}
                href={`/medical-tourism/treatments/${t.slug}`}
                className="glass-panel rounded-2xl p-5 transition hover:-translate-y-1 hover:border-[#00a8e8]/40"
              >
                <span className="text-3xl">{t.icon}</span>
                <h2 className="mt-2 text-base font-bold text-white">{t.name}</h2>
                <p className="mt-1 text-xs font-bold text-[#00a8e8]">{t.cost_range_usd}</p>
                <p className="mt-0.5 text-[11px] text-emerald-300">Save {t.savings}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments Directory */}
      <section id="treatments" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
              Accredited Specialties
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white">
              Medical Treatments & Cost Ranges
            </h2>
          </div>
          <Link href="/partners" className="text-xs font-bold text-cyan-300 hover:underline">
            Hospital Partner? Register here →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => (
            <div
              key={t.slug}
              className="glass-panel flex flex-col overflow-hidden rounded-2xl transition hover:border-[#00a8e8]/40"
            >
              <div className="relative h-44">
                <img src={t.hero_image} alt={t.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#090d16]/85 px-3 py-1 text-xs font-bold text-emerald-300">
                  Save {t.savings}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">
                    {t.icon} {t.name}
                  </h3>
                  <span className="text-sm font-extrabold text-[#00a8e8]">{t.cost_range_usd}</span>
                </div>
                <p className="mt-2 flex-1 text-sm text-slate-300">{t.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {t.popular_procedures.slice(0, 3).map((proc) => (
                    <span
                      key={proc}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300"
                    >
                      {proc}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/medical-tourism/treatments/${t.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
                >
                  Explore Procedures & Clinics <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Accredited Hospitals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">
              Featured Partner Hospitals
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Verified international medical centers with dedicated patient coordinators.
            </p>
          </div>
          <Link
            href="/medical-tourism/hospitals"
            className="gold-btn rounded-xl px-5 py-2.5 text-xs font-extrabold"
          >
            View All Hospitals →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SEEDED_HOSPITALS.slice(0, 3).map((h) => (
            <div key={h.id} className="glass-panel flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-bold text-emerald-300">
                    {h.accreditation}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#00a8e8]">
                    <Star className="h-3.5 w-3.5 fill-[#00a8e8]" /> {h.rating}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{h.name}</h3>
                <p className="text-xs text-cyan-300">
                  {h.city}, {h.country} · ID: {h.partnerId}
                </p>
                <p className="mt-3 text-sm text-slate-300">{h.description}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="text-slate-400">From ${h.startingPriceUsd}</span>
                <a href="#inquiry" className="font-bold text-[#00a8e8] hover:underline">
                  Request Quote →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-10">
          <div className="mb-6 text-center">
            <ShieldCheck className="mx-auto mb-2 h-8 w-8 text-[#00a8e8]" />
            <h2 className="font-display text-3xl font-bold text-white">
              Get a Free Treatment & Travel Estimate
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Share your medical preferences and receive transparent quotes directly from verified
              accredited hospitals—zero coordination fee.
            </p>
          </div>
          <MedicalInquiryForm treatments={treatments} />
          <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Bhuraro routes your inquiry
            securely to JCI/NABH partners and does not provide direct medical advice.
          </p>
        </div>
      </section>
    </div>
  );
}
