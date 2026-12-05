"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { WHATSAPP_DISPLAY, WHATSAPP_LINK } from "@/lib/nz-tours-data";

const INTEREST_OPTIONS = [
  "Scenery",
  "Adventure",
  "Culture",
  "Food & Wine",
  "Wildlife",
  "Family",
  "Honeymoon",
];

export function CustomTripFormClient() {
  const sp = useSearchParams();
  const initialPackage = sp.get("package") || "Custom New Zealand Trip";

  const [form, setForm] = useState({
    package_interest: initialPackage,
    full_name: "",
    email: "",
    whatsapp: "",
    country: "",
    travel_dates: "",
    flexible_dates: true,
    adults: 2,
    children: 0,
    children_ages: "",
    tour_style: "Private",
    hotel_level: "Mid",
    interests: ["Scenery", "Culture"],
    dietary_needs: "None",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string; id?: string } | null>(null);

  useEffect(() => {
    const p = sp.get("package");
    if (p) setForm((prev) => ({ ...prev, package_interest: p }));
  }, [sp]);

  const toggleInterest = (item: string) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(item)
        ? prev.interests.filter((x) => x !== item)
        : [...prev.interests, item],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch("/api/custom-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setResult({ ok: true, msg: data.message, id: data.quoteId });
      } else {
        setResult({ ok: false, msg: data.error || "Please complete required fields." });
      }
    } catch {
      setResult({ ok: false, msg: "Network error. Please try again or reach us on WhatsApp." });
    } finally {
      setSubmitting(false);
    }
  };

  if (result?.ok) {
    return (
      <div className="glass-panel rounded-3xl p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-400" />
        <h2 className="font-display text-3xl font-bold text-white">
          Quote Request Received ({result.id})
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-300">{result.msg}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-5 py-3 text-xs font-bold text-emerald-300"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp ({WHATSAPP_DISPLAY})
          </a>
          <button
            onClick={() => setResult(null)}
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-white"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel space-y-5 rounded-3xl p-6 sm:p-10">
      {result && !result.ok && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-300">
          {result.msg}
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
          Selected Itinerary / Package
        </label>
        <input
          value={form.package_interest}
          onChange={(e) => setForm({ ...form, package_interest: e.target.value })}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white focus:border-[#00a8e8] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          required
          placeholder="Full Name *"
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
        />
        <input
          required
          type="email"
          placeholder="Email Address *"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
        />
        <input
          placeholder="WhatsApp Number (with country code)"
          value={form.whatsapp}
          onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
        />
        <input
          required
          placeholder="Country Travelling From (e.g. UK, India, Australia, USA) *"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <input
          placeholder="Travel Dates or Month"
          value={form.travel_dates}
          onChange={(e) => setForm({ ...form, travel_dates: e.target.value })}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none sm:col-span-2"
        />
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-slate-200">
          <input
            type="checkbox"
            checked={form.flexible_dates}
            onChange={(e) => setForm({ ...form, flexible_dates: e.target.checked })}
            className="accent-[#00a8e8]"
          />
          Flexible Dates
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs text-slate-400">Adults</label>
          <input
            type="number"
            min={1}
            max={30}
            value={form.adults}
            onChange={(e) => setForm({ ...form, adults: Number(e.target.value) })}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#00a8e8] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">Children</label>
          <input
            type="number"
            min={0}
            max={20}
            value={form.children}
            onChange={(e) => setForm({ ...form, children: Number(e.target.value) })}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#00a8e8] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">Children Ages</label>
          <input
            placeholder="e.g. 6, 10"
            value={form.children_ages}
            onChange={(e) => setForm({ ...form, children_ages: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00a8e8] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs text-slate-400">Tour Style</label>
          <select
            value={form.tour_style}
            onChange={(e) => setForm({ ...form, tour_style: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-[#111827] px-4 py-3 text-sm text-white"
          >
            <option value="Private">Private Tour</option>
            <option value="Small Group">Small Group</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">Hotel Level</label>
          <select
            value={form.hotel_level}
            onChange={(e) => setForm({ ...form, hotel_level: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-[#111827] px-4 py-3 text-sm text-white"
          >
            <option value="Budget">Budget</option>
            <option value="Mid">Mid-range</option>
            <option value="Premium">Premium</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">Dietary Needs</label>
          <select
            value={form.dietary_needs}
            onChange={(e) => setForm({ ...form, dietary_needs: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-[#111827] px-4 py-3 text-sm text-white"
          >
            <option value="None">No special dietary preference</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Halal">Halal</option>
            <option value="Vegan">Vegan</option>
            <option value="Other">Other (specify below)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
          Interests
        </label>
        <div className="flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((item) => {
            const active = form.interests.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleInterest(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-[#00a8e8] text-white"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <textarea
        rows={3}
        placeholder="Anything else you would like us to include (arrival city, rest day, special occasions, accessibility)..."
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
      />

      <button
        type="submit"
        disabled={submitting}
        className="brand-btn flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-extrabold"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Sending Request..." : "Request My Quote"}
      </button>

      <p className="text-center text-xs text-slate-400">
        We will only use your details to reply about your trip. See our{" "}
        <Link href="/privacy" className="text-[#00a8e8] underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
