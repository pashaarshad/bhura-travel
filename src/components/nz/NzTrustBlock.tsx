import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { WHATSAPP_DISPLAY, WHATSAPP_LINK } from "@/lib/nz-tours-data";

export function NzTrustBlock() {
  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00a8e8]/15 text-[#00a8e8]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
              Trust & Booking Terms
            </p>
            <h3 className="text-lg font-bold text-white">Bhuraro Travel Protection & Terms</h3>
          </div>
        </div>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp {WHATSAPP_DISPLAY}
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 text-sm text-slate-300 md:grid-cols-2">
        <div>
          <p className="font-bold text-white">Who We Are & Operations</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Bhuraro coordinates complete New Zealand journeys—combining dedicated itinerary
            planning with vetted, licensed New Zealand touring operators and accommodation partners.
          </p>
        </div>

        <div>
          <p className="font-bold text-white">Payment & Cancellation</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Deposit percentages, balance due dates, and accepted payment methods are itemized clearly
            on your written quote. Review our{" "}
            <Link href="/terms" className="font-semibold text-[#00a8e8] underline">
              Terms & Cancellation Policy
            </Link>
            .
          </p>
        </div>

        <div>
          <p className="font-bold text-white">Travel Insurance Recommended</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            We strongly recommend comprehensive travel insurance covering alpine weather changes,
            medical emergencies, and flight disruptions.{" "}
            <Link href="/insurance" className="font-semibold text-[#00a8e8] underline">
              Compare Travel Insurance
            </Link>
            .
          </p>
        </div>

        <div>
          <p className="font-bold text-white">Direct Contact</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3.5 w-3.5 text-[#00a8e8]" /> {SUPPORT_EMAIL}
            </span>
            <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
