"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { SITE_TAGLINE, SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/constants";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-slate-200 bg-[#090d16] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-6">
          {/* Large Brand Logo + Newsletter */}
          <div className="space-y-5 lg:col-span-2">
            <Link href="/" className="inline-flex rounded-2xl bg-white px-5 py-3.5 shadow-md">
              <img
                src="/assets/images/logo_header.png"
                alt="Bhuraro — Travel With Trust"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              <span className="font-semibold text-[#00a8e8]">{SITE_TAGLINE}</span> Bhuraro connects
              global travellers directly with verified airlines, hotel networks, transfers, tours,
              and accredited medical travel across 190+ countries.
            </p>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white">
                Travel Dispatches & Alerts
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> Subscribed to Bhuraro updates.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex max-w-sm items-center gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00a8e8] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="brand-btn flex h-10 w-11 shrink-0 items-center justify-center rounded-xl"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Travel */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
              Travel
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-white">Global Flights</Link></li>
              <li><Link href="/hotels" className="hover:text-white">Hotels & Stays</Link></li>
              <li><Link href="/cars" className="hover:text-white">Car Hire & Transfers</Link></li>
              <li><Link href="/tours" className="hover:text-white">Tours & Activities</Link></li>
              <li><Link href="/nz-tours" className="hover:text-white">New Zealand Tours</Link></li>
              <li><Link href="/custom-trip" className="hover:text-white">Custom NZ Trip</Link></li>
              <li><Link href="/packages" className="hover:text-white">Holiday Packages</Link></li>
              <li><Link href="/insurance" className="hover:text-white">Travel Insurance</Link></li>
              <li><Link href="/services" className="hover:text-white">All Services Hub</Link></li>
            </ul>
          </div>

          {/* Medical Tourism */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
              Medical Tourism
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/medical-tourism" className="hover:text-white">Overview</Link></li>
              <li><Link href="/medical-tourism/hospitals" className="hover:text-white">Verified Hospitals</Link></li>
              <li><Link href="/medical-tourism/visa-guide" className="hover:text-white">Medical Visa Guide</Link></li>
              <li><Link href="/partners" className="hover:text-white">Partner Registration</Link></li>
              <li><Link href="/partnership-terms" className="hover:text-white">Partnership Terms</Link></li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/blog" className="hover:text-white">Travel Blog</Link></li>
              <li><Link href="/articles" className="hover:text-white">Articles & FAQs</Link></li>
              <li><Link href="/news" className="hover:text-white">Aviation News</Link></li>
              <li><Link href="/travel-stories" className="hover:text-white">Travel Stories</Link></li>
              <li><Link href="/bucket-list" className="hover:text-white">Bucket List</Link></li>
              <li><Link href="/affiliates" className="hover:text-white">Affiliate Network</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-white">About Bhuraro</Link></li>
              <li><Link href="/help" className="hover:text-white">Help Center</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            </ul>
            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#00a8e8]" /> {SUPPORT_EMAIL}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#00a8e8]" /> {SUPPORT_PHONE}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Bhuraro. All rights reserved. Travel With Trust.
          </p>
          <p className="font-display italic text-[#00a8e8]/90">See Mother Earth.</p>
        </div>
      </div>
    </footer>
  );
}
