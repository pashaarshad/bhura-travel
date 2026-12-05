"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Car,
  ChevronDown,
  Compass,
  Globe2,
  HeartPulse,
  Hotel,
  LayoutGrid,
  Menu,
  Plane,
  User,
  X,
} from "lucide-react";
import { CURRENCIES, LANGUAGES } from "@/lib/constants";
import type { CurrencyCode } from "@/lib/types";
import { useApp } from "@/components/providers/AppProvider";

const PRIMARY_NAV = [
  { href: "/", label: "Flights", icon: Plane },
  { href: "/hotels", label: "Hotels", icon: Hotel },
  { href: "/cars", label: "Cars", icon: Car },
  { href: "/tours", label: "Tours", icon: Compass },
  { href: "/medical-tourism", label: "Medical", icon: HeartPulse },
  { href: "/services", label: "All Services", icon: LayoutGrid },
];

const MORE_NAV = [
  { href: "/packages", label: "Holiday Packages" },
  { href: "/insurance", label: "Travel Insurance" },
  { href: "/bucket-list", label: "Bucket List" },
  { href: "/blog", label: "Travel Blog" },
  { href: "/articles", label: "Guides & FAQs" },
  { href: "/news", label: "Aviation News" },
  { href: "/travel-stories", label: "Travel Stories" },
  { href: "/partners", label: "Become a Partner" },
  { href: "/affiliates", label: "Affiliates" },
  { href: "/about", label: "About Bhuraro" },
  { href: "/help", label: "Help Center" },
];

export function Header() {
  const pathname = usePathname();
  const { currency, setCurrency, language, setLanguage, user, setUser } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const currInfo = CURRENCIES[currency];
  const langInfo = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050f20]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <img
            src="/assets/images/logo_with_png.png"
            alt="Bhuraro Global Travel"
            className="h-11 w-auto object-contain brightness-0 invert sm:h-12"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/" ? pathname === "/" || pathname.startsWith("/flights") : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-white/10 text-[#e5c17b]"
                    : "text-slate-200 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Explore Dropdown */}
          <div className="relative">
            <button
              onClick={() => setMoreOpen((v) => !v)}
              onBlur={() => setTimeout(() => setMoreOpen(false), 180)}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
            >
              <span>Explore</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-white/15 bg-[#091a34] p-2 shadow-2xl">
                {MORE_NAV.map((m) => (
                  <Link
                    key={m.href}
                    href={m.href}
                    className="block rounded-lg px-3 py-2 text-sm text-slate-200 transition hover:bg-white/10 hover:text-[#e5c17b]"
                  >
                    {m.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Locale & Currency Switcher */}
          <div className="relative">
            <button
              onClick={() => setLocaleOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:bg-white/10 sm:text-sm"
            >
              <Globe2 className="h-3.5 w-3.5 text-[#e5c17b]" />
              <span className="hidden sm:inline">{langInfo.code.toUpperCase()}</span>
              <span className="text-white/30">|</span>
              <span>
                {currInfo.flag} {currInfo.code}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {localeOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-white/15 bg-[#091a34] p-4 shadow-2xl">
                <div className="mb-3">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Global Currency
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
                      const info = CURRENCIES[code];
                      return (
                        <button
                          key={code}
                          onClick={() => {
                            setCurrency(code);
                            setLocaleOpen(false);
                          }}
                          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                            currency === code
                              ? "bg-[#e5c17b] text-[#071426]"
                              : "bg-white/5 text-slate-200 hover:bg-white/10"
                          }`}
                        >
                          <span>{info.flag}</span>
                          <span>{info.code}</span>
                          <span className="ml-auto opacity-75">{info.symbol.trim()}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Language Region
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLanguage(l.code);
                          setLocaleOpen(false);
                        }}
                        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                          language === l.code
                            ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/40"
                            : "bg-white/5 text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        <span>{l.flag}</span>
                        <span className="truncate">{l.label.split(" ")[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Partner CTA */}
          <Link
            href="/partners"
            className="hidden rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 xl:inline-flex"
          >
            Become a Partner
          </Link>

          {/* Auth */}
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="text-xs font-semibold text-[#e5c17b]">
                Hi, {user.name.split(" ")[0]}
              </span>
              <button
                onClick={() => setUser(null)}
                className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:inline-flex"
            >
              <User className="h-3.5 w-3.5 text-[#e5c17b]" /> Sign In
            </Link>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#07152a] px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-semibold text-slate-100"
                >
                  <Icon className="h-4 w-4 text-[#e5c17b]" />
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            {MORE_NAV.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {m.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="gold-btn flex-1 rounded-xl py-2.5 text-center text-sm font-bold"
            >
              {user ? `Account (${user.name.split(" ")[0]})` : "Sign In / Join"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
