import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { CustomTripFormClient } from "@/components/nz/CustomTripFormClient";
import { NzTrustBlock } from "@/components/nz/NzTrustBlock";

export const metadata: Metadata = {
  title: "Plan Your Custom New Zealand Trip | Bhuraro",
  description:
    "Tell us your dates and interests and we will build a private New Zealand itinerary with hotels and pickup. Free quote.",
};

export default function CustomTripPage() {
  return (
    <div className="space-y-12 bg-[#090d16] pb-20 text-white">
      <section className="border-b border-white/10 bg-[#090d16] py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            href="/nz-tours"
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to New Zealand Tours
          </Link>

          <span className="block w-fit rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Compass className="mr-1 inline h-3.5 w-3.5" /> Custom Trip Request
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Plan Your Custom New Zealand Trip
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Tell us what you want to see. We reply within 24 hours with a tailored itinerary, hotel
            options, and transparent pricing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
        <Suspense
          fallback={
            <div className="glass-panel rounded-3xl p-8 text-center text-sm text-slate-400">
              Loading custom trip form...
            </div>
          }
        >
          <CustomTripFormClient />
        </Suspense>

        <NzTrustBlock />
      </section>
    </div>
  );
}
