"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Compass, Plus } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

interface BucketItem {
  id: string;
  name: string;
  destinations: string;
  dates: string;
  preferences: string;
  status: string;
  submitted_at: string;
}

export default function BucketListPage() {
  const { user } = useApp();
  const [items, setItems] = useState<BucketItem[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    destinations: "",
    dates: "",
    preferences: "",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/bucket-list")
      .then((r) => r.json())
      .then((d) => setItems(d.items || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({ ...prev, name: user.name, email: user.email }));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const res = await fetch("/api/bucket-list", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success && data.item) {
      setItems((prev) => [data.item, ...prev]);
      setForm((prev) => ({ ...prev, destinations: "", dates: "", preferences: "" }));
      setSaved(true);
    }
  };

  return (
    <div className="space-y-12 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Compass className="h-3.5 w-3.5" /> Dream Trip Planner
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Plan Your Global <span className="gold-gradient-text">Bucket List</span>
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Capture your dream destinations, preferred travel seasons, and custom itinerary goals.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-6">
          <h2 className="font-display text-2xl font-bold text-white">Add a Dream Trip</h2>
          {saved && (
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Bucket list destination saved!
            </div>
          )}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <input
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="email"
                placeholder="Email (optional)"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
              />
              <input
                placeholder="WhatsApp / Mobile"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
              />
            </div>
            <input
              required
              placeholder="Dream Destinations (e.g. Kyoto, Swiss Alps, Serengeti) *"
              value={form.destinations}
              onChange={(e) => setForm({ ...form, destinations: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
            />
            <input
              placeholder="Target Dates / Month (e.g. October 2027)"
              value={form.dates}
              onChange={(e) => setForm({ ...form, dates: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
            />
            <textarea
              rows={3}
              placeholder="Travel style, cabin preference, or must-do experiences..."
              value={form.preferences}
              onChange={(e) => setForm({ ...form, preferences: e.target.value })}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
            />
            <button
              type="submit"
              className="gold-btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold"
            >
              <Plus className="h-4 w-4" /> Save to Bucket List
            </button>
          </form>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <h2 className="font-display text-2xl font-bold text-white">Saved Bucket Lists</h2>
          {items.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
              No saved destinations yet. Add your first global adventure on the left!
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{item.destinations}</h3>
                  <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-300">
                    {item.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#00a8e8]">
                  Traveler: {item.name} · Target: {item.dates || "Flexible"}
                </p>
                {item.preferences && (
                  <p className="mt-2 text-sm text-slate-300">{item.preferences}</p>
                )}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
