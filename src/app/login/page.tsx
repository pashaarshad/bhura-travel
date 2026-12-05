"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Lock, Mail, User } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export default function LoginPage() {
  const router = useRouter();
  const { user, setUser } = useApp();
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName =
      tab === "signup" && name.trim() ? name.trim() : email.split("@")[0] || "Traveller";
    setUser({
      id: `usr-${Date.now()}`,
      name: displayName,
      email,
    });
    router.push("/");
  };

  if (user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="glass-panel rounded-3xl p-8">
          <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-400" />
          <h1 className="font-display text-2xl font-bold text-white">
            Signed in as {user.name}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{user.email}</p>
          <button
            onClick={() => setUser(null)}
            className="mt-6 w-full rounded-xl border border-rose-500/30 bg-rose-500/10 py-3 text-xs font-bold text-rose-300"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] py-16 text-white"><div className="mx-auto max-w-md px-4 sm:px-6">
      <div className="glass-panel rounded-3xl p-8">
        <div className="mb-6 text-center">
          <img
            src="/assets/images/icon.png"
            alt="Bhuraro"
            className="mx-auto mb-3 h-12 w-12 rounded-xl"
          />
          <h1 className="font-display text-3xl font-bold text-white">
            {tab === "signin" ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Access your saved bucket list, currency preferences, and partner deals.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-white/5 p-1">
          <button
            type="button"
            onClick={() => setTab("signin")}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              tab === "signin" ? "bg-[#00a8e8] text-white" : "text-slate-300"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setTab("signup")}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              tab === "signup" ? "bg-[#00a8e8] text-white" : "text-slate-300"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "signup" && (
            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-3">
              <User className="h-4 w-4 text-slate-400" />
              <input
                required
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          )}
          <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-3">
            <Mail className="h-4 w-4 text-slate-400" />
            <input
              required
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-3">
            <Lock className="h-4 w-4 text-slate-400" />
            <input
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
          </div>
          <button type="submit" className="gold-btn w-full rounded-xl py-3.5 text-sm font-extrabold">
            {tab === "signin" ? "Sign In to Bhuraro" : "Join Bhuraro Free"}
          </button>
        </form>
      </div>
    </div></div>
  );
}
