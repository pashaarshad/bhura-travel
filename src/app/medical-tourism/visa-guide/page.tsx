import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileText, Globe2, Plane } from "lucide-react";

export const metadata: Metadata = {
  title: "International Medical Visa Guide",
  description:
    "Step-by-step guide to medical travel visas, hospital invitation letters, companion passes, and airport arrival tips.",
};

export default function MedicalVisaPage() {
  return (
    <div className="space-y-12 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <FileText className="h-3.5 w-3.5" /> Patient Travel Checklist
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Global Medical Visa Guide
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Everything international patients and companions need before flying for scheduled
            treatment abroad.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
        {[
          {
            step: "01",
            title: "Obtain Your Official Hospital Invitation Letter",
            desc: "Once you submit an inquiry on Bhuraro and select your accredited clinic, the hospital issues a stamped Medical Invitation Letter stating your procedure and expected stay.",
          },
          {
            step: "02",
            title: "Prepare Core Visa Documents",
            desc: "Valid passport (6+ months validity), passport-size photos, preliminary medical reports, proof of treatment funds, and confirmed return flight + hotel itinerary.",
          },
          {
            step: "03",
            title: "Apply Online for an e-Medical Visa",
            desc: "Many major medical destinations (including India, Turkey, and Thailand) offer streamlined online e-Medical portals with 48–72 hour approval and up to 2 companion visas.",
          },
          {
            step: "04",
            title: "Bundle Flights, Recovery Hotel & Airport Pickup",
            desc: "Use Bhuraro to compare flexible flights, book a quiet hotel near your clinic, and reserve a fixed-price Kiwitaxi or GetTransfer arrival pickup.",
          },
        ].map((item) => (
          <div key={item.step} className="glass-panel flex gap-5 rounded-2xl p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00a8e8] text-base font-extrabold text-[#090d16]">
              {item.step}
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.desc}</p>
            </div>
          </div>
        ))}

        <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <div className="flex items-center gap-3 text-sm text-slate-200">
            <Globe2 className="h-5 w-5 text-cyan-400" />
            <span>Ready to plan your medical journey?</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/medical-tourism#inquiry"
              className="gold-btn inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-extrabold"
            >
              <CheckCircle2 className="h-4 w-4" /> Request Hospital Quote
            </Link>
            <Link
              href="/flights"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
            >
              <Plane className="h-4 w-4" /> Compare Flights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
