"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, CheckCircle2, Copy, KeyRound, ShieldCheck } from "lucide-react";
import { PARTNER_TYPES } from "@/lib/constants";

interface PartnerProfile {
  partnerId: string;
  partnerType: string;
  name: string;
  email: string;
  city: string;
  country: string;
  listingPlan: string;
  status: string;
}

export default function PartnersPortalPage() {
  const [mode, setMode] = useState<"register" | "login">("register");
  const [partner, setPartner] = useState<PartnerProfile | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [regForm, setRegForm] = useState({
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
    city: "",
    country: "",
    partner_type: "HOSP",
    accreditation: "",
    password: "",
    consent_agreed: false,
  });

  const [loginForm, setLoginForm] = useState({
    identifier: "",
    password: "",
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "register", ...regForm }),
      });
      const data = await res.json();
      if (data.success) setPartner(data.partner);
      else setError(data.error || "Registration failed.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", ...loginForm }),
      });
      const data = await res.json();
      if (data.success) setPartner(data.partner);
      else setError(data.error || "Login failed.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (partner) {
    const typeInfo = PARTNER_TYPES[partner.partnerType] || PARTNER_TYPES.HOSP;
    return (
      <div className="min-h-screen bg-[#090d16] px-4 py-16 text-white sm:px-6"><div className="mx-auto max-w-4xl">
        <div className="glass-panel rounded-3xl p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> Active Partner Account
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-white">{partner.name}</h1>
              <p className="text-sm text-slate-400">
                {partner.city}, {partner.country} · {typeInfo.icon} {typeInfo.label}
              </p>
            </div>

            <div className="rounded-2xl border border-[#00a8e8]/40 bg-[#090d16] px-5 py-4 text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Bhuraro Partnership ID
              </p>
              <p className="mt-1 font-mono text-xl font-extrabold text-[#00a8e8]">
                {partner.partnerId}
              </p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(partner.partnerId);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }}
                className="mt-2 inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1 text-[11px] font-semibold text-white hover:bg-white/20"
              >
                <Copy className="h-3 w-3" /> {copied ? "Copied!" : "Copy ID"}
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-slate-400">Listing Tier</p>
              <p className="mt-1 text-lg font-bold capitalize text-white">{partner.listingPlan}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-slate-400">Verification Status</p>
              <p className="mt-1 text-lg font-bold capitalize text-emerald-300">
                {partner.status}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-slate-400">Registered Contact</p>
              <p className="mt-1 truncate text-sm font-bold text-white">{partner.email}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-between gap-3">
            <Link
              href="/medical-tourism/hospitals"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
            >
              View Public Directory
            </Link>
            <button
              onClick={() => setPartner(null)}
              className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-5 py-2.5 text-xs font-bold text-rose-300"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div></div>
    );
  }

  return (
    <div className="space-y-12 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Building2 className="h-3.5 w-3.5" /> Bhuraro Partnership ID System
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Become a Bhuraro Global Partner
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Join across 12 travel & medical verticals (`BHU-HOSP`, `BHU-CLIN`, `BHU-FLGT`,
            `BHU-HTLS`, `BHU-TOUR`, and more) and receive verified global routing leads.
          </p>

          <div className="mt-6 inline-flex rounded-xl border border-white/15 bg-white/5 p-1">
            <button
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className={`rounded-lg px-5 py-2 text-xs font-bold transition ${
                mode === "register" ? "bg-[#00a8e8] text-white" : "text-slate-300"
              }`}
            >
              Register New Partner
            </button>
            <button
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`rounded-lg px-5 py-2 text-xs font-bold transition ${
                mode === "login" ? "bg-[#00a8e8] text-white" : "text-slate-300"
              }`}
            >
              Partner Sign In
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-10">
          {error && (
            <div className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-300">
              {error}
            </div>
          )}

          {mode === "register" ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Organization / Hospital / Brand Name *"
                  value={regForm.name}
                  onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
                />
                <select
                  value={regForm.partner_type}
                  onChange={(e) => setRegForm({ ...regForm, partner_type: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#111827] px-4 py-3 text-sm text-white focus:border-[#00a8e8] focus:outline-none"
                >
                  {Object.entries(PARTNER_TYPES).map(([code, info]) => (
                    <option key={code} value={code}>
                      {info.icon} {info.label} ({code})
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="email"
                  placeholder="Official Business Email *"
                  value={regForm.email}
                  onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
                />
                <input
                  required
                  type="password"
                  placeholder="Create Portal Password *"
                  value={regForm.password}
                  onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
                />
                <input
                  required
                  placeholder="City *"
                  value={regForm.city}
                  onChange={(e) => setRegForm({ ...regForm, city: e.target.value })}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
                />
                <input
                  required
                  placeholder="Country *"
                  value={regForm.country}
                  onChange={(e) => setRegForm({ ...regForm, country: e.target.value })}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
                />
                <input
                  placeholder="Phone / WhatsApp"
                  value={regForm.phone}
                  onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
                />
                <input
                  placeholder="Accreditation (JCI, NABH, IATA, etc.)"
                  value={regForm.accreditation}
                  onChange={(e) => setRegForm({ ...regForm, accreditation: e.target.value })}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 pt-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={regForm.consent_agreed}
                  onChange={(e) => setRegForm({ ...regForm, consent_agreed: e.target.checked })}
                  className="mt-0.5 accent-[#00a8e8]"
                />
                <span>
                  I accept the{" "}
                  <Link href="/partnership-terms" className="font-bold text-[#00a8e8] underline">
                    Bhuraro Partnership Terms & Conditions
                  </Link>{" "}
                  and confirm our organization holds valid operating credentials.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="gold-btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold"
              >
                <ShieldCheck className="h-4 w-4" />
                {loading ? "Generating Partnership ID..." : "Generate Partnership ID & Register"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                required
                placeholder="Email or Partnership ID (e.g. BHU-HOSP-00011)"
                value={loginForm.identifier}
                onChange={(e) => setLoginForm({ ...loginForm, identifier: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
              />
              <input
                required
                type="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#00a8e8] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="gold-btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-extrabold"
              >
                <KeyRound className="h-4 w-4" />
                {loading ? "Signing In..." : "Access Partner Dashboard"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
