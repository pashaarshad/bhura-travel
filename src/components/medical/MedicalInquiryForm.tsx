"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import type { Treatment } from "@/lib/types";

interface Props {
  treatments: Treatment[];
  defaultTreatment?: string;
  hospitalId?: string;
  hospitalName?: string;
}

export function MedicalInquiryForm({
  treatments,
  defaultTreatment,
  hospitalId,
  hospitalName,
}: Props) {
  const [form, setForm] = useState({
    patient_name: "",
    patient_email: "",
    patient_whatsapp: "",
    patient_country: "",
    treatment_slug: defaultTreatment || treatments[0]?.slug || "dental",
    budget_range: "$1,000 – $5,000",
    travel_date: "",
    urgency: "within_3_months",
    preferred_language: "English",
    medical_history: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string; id?: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch("/api/medical-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, hospital_id: hospitalId }),
      });
      const data = await res.json();
      if (data.success) {
        setResult({ ok: true, msg: data.message, id: data.inquiryId });
      } else {
        setResult({ ok: false, msg: data.error || "Please check all required fields." });
      }
    } catch {
      setResult({ ok: false, msg: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  if (result?.ok) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-400" />
        <h3 className="text-lg font-bold text-white">Inquiry Received ({result.id})</h3>
        <p className="mt-1 text-sm text-slate-300">{result.msg}</p>
        <button
          onClick={() => setResult(null)}
          className="mt-4 rounded-xl border border-white/20 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {hospitalName && (
        <p className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200">
          Direct Inquiry to: <strong>{hospitalName}</strong>
        </p>
      )}
      {result && !result.ok && (
        <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-300">
          {result.msg}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          required
          placeholder="Full Name *"
          value={form.patient_name}
          onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
        />
        <input
          required
          type="email"
          placeholder="Email Address *"
          value={form.patient_email}
          onChange={(e) => setForm({ ...form, patient_email: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
        />
        <input
          placeholder="WhatsApp / Phone (with country code)"
          value={form.patient_whatsapp}
          onChange={(e) => setForm({ ...form, patient_whatsapp: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
        />
        <input
          required
          placeholder="Your Country (e.g. UK, USA, UAE) *"
          value={form.patient_country}
          onChange={(e) => setForm({ ...form, patient_country: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
        />
        <select
          value={form.treatment_slug}
          onChange={(e) => setForm({ ...form, treatment_slug: e.target.value })}
          className="rounded-xl border border-white/15 bg-[#111827] px-4 py-3 text-sm text-white focus:border-[#00a8e8] focus:outline-none"
        >
          {treatments.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.name} ({t.cost_range_usd})
            </option>
          ))}
        </select>
        <select
          value={form.budget_range}
          onChange={(e) => setForm({ ...form, budget_range: e.target.value })}
          className="rounded-xl border border-white/15 bg-[#111827] px-4 py-3 text-sm text-white focus:border-[#00a8e8] focus:outline-none"
        >
          <option>Under $1,000</option>
          <option>$1,000 – $5,000</option>
          <option>$5,000 – $15,000</option>
          <option>$15,000+</option>
        </select>
      </div>

      <textarea
        rows={3}
        placeholder="Brief medical history, desired procedure, or preferred travel dates..."
        value={form.medical_history}
        onChange={(e) => setForm({ ...form, medical_history: e.target.value })}
        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
      />

      <button
        type="submit"
        disabled={submitting}
        className="gold-btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Submitting Inquiry..." : "Request Free Treatment Quote"}
      </button>
    </form>
  );
}
