"use client";

import React, { useState } from "react";
import { Send, Sparkles, Star } from "lucide-react";
import type { UserStory } from "@/lib/types";

export function StoriesClient({ initialStories }: { initialStories: UserStory[] }) {
  const [stories, setStories] = useState<UserStory[]>(initialStories);
  const [form, setForm] = useState({
    name: "",
    destination: "",
    trip_type: "Solo",
    title: "",
    story: "",
    rating: 5,
  });
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success && data.story) {
        setStories((prev) => [data.story, ...prev]);
        setForm({ name: "", destination: "", trip_type: "Solo", title: "", story: "", rating: 5 });
        setStatus({ ok: true, msg: "Your story is now live in the Bhuraro community!" });
      } else {
        setStatus({ ok: false, msg: data.error || "Please complete all fields." });
      }
    } catch {
      setStatus({ ok: false, msg: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-14 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" /> Global Traveller Voices
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Travel Stories & <span className="gold-gradient-text">Verified Reviews</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Real adventures, route hacks, and honest hotel & tour reviews from travellers around
            the world.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          {stories.map((s) => (
            <article key={s.id} className="glass-panel rounded-2xl p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-300">
                  {s.destination} · {s.trip_type}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00a8e8]">
                  <Star className="h-3.5 w-3.5 fill-[#00a8e8]" /> {s.rating}.0 / 5
                </span>
              </div>
              <h2 className="text-xl font-bold text-white">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.story}</p>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs font-semibold text-slate-400">
                Shared by {s.name}
              </p>
            </article>
          ))}
        </div>

        <aside className="lg:col-span-5">
          <div className="glass-panel sticky top-24 rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-white">Share Your Journey</h2>
            <p className="mt-1 text-xs text-slate-400">
              Inspire fellow global explorers with your favourite trip or routing tip.
            </p>

            {status && (
              <p
                className={`mt-4 rounded-xl px-4 py-2.5 text-xs font-semibold ${
                  status.ok
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-rose-500/15 text-rose-300"
                }`}
              >
                {status.msg}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <input
                required
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
              />
              <input
                required
                placeholder="Destination (e.g. Tokyo & Kyoto, Japan) *"
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.trip_type}
                  onChange={(e) => setForm({ ...form, trip_type: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#111827] px-3 py-3 text-sm text-white"
                >
                  <option>Solo</option>
                  <option>Couple</option>
                  <option>Family</option>
                  <option>Group</option>
                </select>
                <select
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                  className="rounded-xl border border-white/15 bg-[#111827] px-3 py-3 text-sm text-white"
                >
                  <option value={5}>5 Stars ★★★★★</option>
                  <option value={4}>4 Stars ★★★★</option>
                  <option value={3}>3 Stars ★★★</option>
                </select>
              </div>
              <input
                required
                placeholder="Story Headline *"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
              />
              <textarea
                required
                rows={4}
                placeholder="Tell us about your trip (min 30 characters)..."
                value={form.story}
                onChange={(e) => setForm({ ...form, story: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="gold-btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold"
              >
                <Send className="h-4 w-4" /> {submitting ? "Publishing..." : "Publish Story"}
              </button>
            </form>
          </div>
        </aside>
      </section>
    </div>
  );
}
