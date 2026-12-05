import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { getTreatmentBySlug, getTreatments, SEEDED_HOSPITALS } from "@/lib/data";
import { MedicalInquiryForm } from "@/components/medical/MedicalInquiryForm";

export async function generateStaticParams() {
  return getTreatments().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) return { title: "Treatment Not Found" };
  return {
    title: `${treatment.name} Abroad — Save ${treatment.savings}`,
    description: treatment.tagline,
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const allTreatments = getTreatments();
  const matchingHospitals = SEEDED_HOSPITALS.filter((h) => h.treatments.includes(treatment.slug));

  return (
    <div className="space-y-14 bg-[#090d16] text-white pb-20">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            href="/medical-tourism"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Medical Tourism
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-4xl">{treatment.icon}</span>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
              Save {treatment.savings}
            </span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            {treatment.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">{treatment.tagline}</p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="glass-panel rounded-2xl p-4">
              <p className="text-xs text-slate-400">Estimated Cost Range</p>
              <p className="mt-1 text-xl font-extrabold text-[#00a8e8]">
                {treatment.cost_range_usd}
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <p className="text-xs text-slate-400">Typical Recovery Stay</p>
              <p className="mt-1 flex items-center gap-1.5 text-base font-bold text-white">
                <Clock className="h-4 w-4 text-cyan-400" /> {treatment.recovery_time}
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <p className="text-xs text-slate-400">Top Hubs</p>
              <p className="mt-1 text-sm font-bold text-white">
                {treatment.top_cities.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white">Why Travel for {treatment.name}?</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{treatment.why_india}</p>
          </div>
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white">What to Expect</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {treatment.what_to_expect}
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="mb-3 text-xl font-bold text-white">Popular Procedures</h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {treatment.popular_procedures.map((proc) => (
                <div
                  key={proc}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {proc}
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-[#00a8e8]" /> {treatment.accreditation_note}
            </p>
          </div>

          {matchingHospitals.length > 0 && (
            <div className="glass-panel rounded-2xl p-6">
              <h2 className="mb-4 text-xl font-bold text-white">
                Verified Clinics Offering {treatment.name}
              </h2>
              <div className="space-y-3">
                {matchingHospitals.map((h) => (
                  <div
                    key={h.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <div>
                      <p className="font-bold text-white">{h.name}</p>
                      <p className="text-xs text-slate-400">
                        {h.city}, {h.country} · {h.accreditation}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#00a8e8]">
                      From ${h.startingPriceUsd}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="glass-panel sticky top-24 rounded-2xl p-6">
            <h3 className="mb-1 text-xl font-bold text-white">Request Free Quote</h3>
            <p className="mb-4 text-xs text-slate-400">
              Receive personalized treatment estimates & flight routing options.
            </p>
            <MedicalInquiryForm treatments={allTreatments} defaultTreatment={treatment.slug} />
          </div>
        </div>
      </section>
    </div>
  );
}
