import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, Mail, Phone } from "lucide-react";
import { GLOBAL_FAQS, SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Help Center & Traveller Support",
  description:
    "Find answers on how Bhuraro routes flight, hotel, car hire, and medical tourism bookings directly to official partners.",
};

export default function HelpPage() {
  return (
    <div className="space-y-12 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <HelpCircle className="h-3.5 w-3.5" /> 24/7 Support Desk
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Bhuraro Help Center
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Questions about partner routing, flight delay compensation, or medical inquiries?
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6">
            <Mail className="mb-2 h-5 w-5 text-[#00a8e8]" />
            <h2 className="font-bold text-white">Email Support</h2>
            <p className="mt-1 text-sm text-slate-300">{SUPPORT_EMAIL}</p>
          </div>
          <div className="glass-panel rounded-2xl p-6">
            <Phone className="mb-2 h-5 w-5 text-[#00a8e8]" />
            <h2 className="font-bold text-white">Concierge Phone</h2>
            <p className="mt-1 text-sm text-slate-300">{SUPPORT_PHONE}</p>
          </div>
        </div>

        <div className="space-y-4">
          {GLOBAL_FAQS.map((f, i) => (
            <div key={i} className="glass-panel rounded-2xl p-6">
              <h3 className="text-base font-bold text-[#00a8e8]">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/services" className="gold-btn inline-block rounded-xl px-6 py-3 text-xs font-extrabold">
            Open All Search Tools →
          </Link>
        </div>
      </section>
    </div>
  );
}
