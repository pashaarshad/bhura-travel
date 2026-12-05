import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of use for Bhuraro's global travel metasearch and affiliate routing service.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-white"><div className="mx-auto max-w-4xl space-y-6 px-4 py-16 text-slate-300 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-white">Terms of Service</h1>
      <div className="glass-panel space-y-4 rounded-3xl p-8 text-sm leading-relaxed">
        <p>
          Bhuraro is an independent global metasearch and travel routing platform. We do not issue
          airline tickets, manage hotel reservations, or perform medical services directly.
        </p>
        <p>
          Indicative prices displayed on Bhuraro are sourced from partner APIs and widgets and are
          confirmed in real time on the destination partner website at checkout.
        </p>
      </div>
    </div>
    </div>
  );
}
