import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Car, CheckCircle2, Users } from "lucide-react";
import { NzTrustBlock } from "@/components/nz/NzTrustBlock";

export const metadata: Metadata = {
  title: "Private vs Small Group NZ Tours | Bhuraro",
  description:
    "Compare private and small group New Zealand tours: pricing, flexibility, group size and door to door pickup explained.",
};

const COMPARISON_ROWS = [
  {
    feature: "Who Travels",
    privateVal: "Only your family, couple, or private party",
    smallGroupVal: "Shared departure with fellow guests",
  },
  {
    feature: "Itinerary",
    privateVal: "Fully flexible—tailored to your dates, pace, and interests",
    smallGroupVal: "Fixed scheduled dates and set route",
  },
  {
    feature: "Pickup",
    privateVal: "Door-to-door every day from your hotel, airport, or address",
    smallGroupVal: "Door-to-door in primary hub areas or designated central pickup",
  },
  {
    feature: "Price Per Person",
    privateVal: "Higher per person (exclusive vehicle & guide)",
    smallGroupVal: "Lower per person (shared vehicle cost)",
  },
  {
    feature: "Guide / Driver",
    privateVal: "Dedicated driver or driver-guide for your group only",
    smallGroupVal: "Shared touring guide / coach driver",
  },
];

export default function PrivateOrSmallGroupPage() {
  return (
    <div className="space-y-14 bg-[#090d16] pb-20 text-white">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            href="/nz-tours"
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to New Zealand Tours
          </Link>
          <span className="block w-fit rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            Tour Styles Explained
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Private vs. Small Group Touring
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Choose total privacy and custom pacing for your family, or join a small group departure
            for lower per-person pricing.
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="glass-panel overflow-hidden rounded-3xl">
          <div className="grid grid-cols-1 border-b border-white/10 bg-white/[0.04] px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 md:grid-cols-12">
            <div className="md:col-span-3">Comparison</div>
            <div className="text-[#00a8e8] md:col-span-5">Private Tour</div>
            <div className="text-white md:col-span-4">Small Group</div>
          </div>

          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.feature}
              className="grid grid-cols-1 gap-3 border-b border-white/10 px-6 py-5 text-sm last:border-b-0 md:grid-cols-12 md:items-center"
            >
              <div className="font-bold text-white md:col-span-3">{row.feature}</div>
              <div className="flex items-start gap-2 text-slate-200 md:col-span-5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00a8e8]" />
                <span>{row.privateVal}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-300 md:col-span-4">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{row.smallGroupVal}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Door to Door Pickup */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00a8e8]/15 text-[#00a8e8]">
              <Car className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              What &ldquo;Door-to-Door Pickup&rdquo; Means
            </h2>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            We collect you directly from your airport, hotel, or accommodation address at the start
            of each touring day and return you to your door at the end. You never need to hunt for
            a coach terminal, haul luggage across city streets, or rent a car on unfamiliar
            mountain passes.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/custom-trip" className="brand-btn rounded-xl px-6 py-3 text-xs font-extrabold">
              Request Your Custom Quote →
            </Link>
            <Link
              href="/nz-tours"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-white hover:bg-white/10"
            >
              Explore NZ Packages
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <NzTrustBlock />
      </section>
    </div>
  );
}
