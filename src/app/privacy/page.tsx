import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy",
  description: "How Bhuraro handles user preferences, currency storage, and medical inquiry data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-white"><div className="mx-auto max-w-4xl space-y-6 px-4 py-16 text-slate-300 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-white">Privacy & Cookie Policy</h1>
      <div className="glass-panel space-y-4 rounded-3xl p-8 text-sm leading-relaxed">
        <p>
          Bhuraro respects your privacy globally. Currency and language preferences are stored locally
          in your browser. When you submit a medical inquiry or bucket list plan, your information is
          used strictly to coordinate your requested quotes.
        </p>
        <p>
          When you click a partner deal, you are routed to official third-party booking partners
          (such as Aviasales, Booking.com, Klook, TourRadar, Kiwitaxi, and GetTransfer), whose
          respective privacy policies govern final checkout transactions.
        </p>
      </div>
    </div>
    </div>
  );
}
