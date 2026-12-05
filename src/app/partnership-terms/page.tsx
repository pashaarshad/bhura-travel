import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Partnership Terms & Conditions",
  description: "Bhuraro Global Partnership Program terms for medical and travel service partners.",
};

export default function PartnershipTermsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-16 text-slate-300 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-white">
        Bhuraro Partnership Terms & Conditions
      </h1>
      <p className="text-sm text-slate-400">Effective Date: December 2026</p>

      <div className="glass-panel space-y-5 rounded-3xl p-8 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-[#e5c17b]">1. Role of Bhuraro</h2>
          <p className="mt-1">
            Bhuraro operates strictly as an independent digital discovery, metasearch, and routing
            platform. Bhuraro does not directly provide airline tickets, medical procedures,
            accommodations, or ground transport.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#e5c17b]">2. Partnership ID & Verification</h2>
          <p className="mt-1">
            Approved partners are assigned a unique Bhuraro Partnership ID (`BHU-TYPE-XXXXX`).
            Medical partners must hold valid JCI, NABH, ISO, or regional health ministry licenses.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#e5c17b]">3. Lead Fees & Listing Plans</h2>
          <p className="mt-1">
            Free ($0/mo, $10/qualified lead), Premium ($49/mo, $8/lead), and Featured ($99/mo,
            $6/lead) plans govern placement priority and monthly partner invoicing.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#e5c17b]">4. Liability Disclaimer</h2>
          <p className="mt-1">
            All clinical outcomes, flight schedules, and service fulfillments remain the sole
            responsibility of the respective partner provider.
          </p>
        </section>
      </div>

      <Link href="/partners" className="inline-block text-xs font-bold text-[#e5c17b] hover:underline">
        ← Return to Partner Portal
      </Link>
    </div>
  );
}
