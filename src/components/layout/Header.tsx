"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Car,
  ChevronDown,
  Compass,
  HeartPulse,
  Hotel,
  LayoutGrid,
  Menu,
  Plane,
  X,
} from "lucide-react";

const PRIMARY_NAV = [
  { href: "/", label: "Flights", icon: Plane },
  { href: "/hotels", label: "Hotels", icon: Hotel },
  { href: "/cars", label: "Cars", icon: Car },
  { href: "/tours", label: "Tours", icon: Compass },
  { href: "/medical-tourism", label: "Medical Tourism", icon: HeartPulse },
  { href: "/services", label: "All Services", icon: LayoutGrid },
];

const EXPLORE_NAV = [
  { href: "/blog", label: "Travel Blog" },
  { href: "/articles", label: "Travel Articles & FAQs" },
  { href: "/news", label: "Aviation News" },
  { href: "/travel-stories", label: "Travel Stories" },
  { href: "/bucket-list", label: "Bucket List" },
  { href: "/packages", label: "Holiday Packages" },
  { href: "/insurance", label: "Travel Insurance" },
  { href: "/about", label: "About Bhuraro" },
  { href: "/help", label: "Help Center" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        {/* Authentic Bhuraro Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src="/assets/images/logo_with_png.png"
            alt="Bhuraro"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* Clean Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/" || pathname.startsWith("/flights")
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#0B3C5D] text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#0B3C5D]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Explore Dropdown (Blog, Articles, Stories, News, About, Help) */}
          <div className="relative">
            <button
              onClick={() => setExploreOpen((v) => !v)}
              onBlur={() => setTimeout(() => setExploreOpen(false), 180)}
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-[#0B3C5D]"
            >
              <span>Explore</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {exploreOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                {EXPLORE_NAV.map((m) => (
                  <Link
                    key={m.href}
                    href={m.href}
                    className="block rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#0B3C5D]"
                  >
                    {m.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-800 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-800"
                >
                  <Icon className="h-4 w-4 text-[#0B3C5D]" />
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
            {EXPLORE_NAV.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-[#0B3C5D]"
              >
                {m.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
