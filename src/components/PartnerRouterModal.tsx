"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Globe2,
  Lock,
  Monitor,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { PartnerRouterTarget } from "@/lib/types";
import { TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";

interface Props {
  target: PartnerRouterTarget | null;
  onClose: () => void;
}

export function PartnerRouterModal({ target, onClose }: Props) {
  const [viewMode, setViewMode] = useState<"embed" | "handoff">("handoff");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!target) return;
    setViewMode(target.embedSupported ? "embed" : "handoff");
    setProgress(0);
    const t1 = setTimeout(() => setProgress(60), 180);
    const t2 = setTimeout(() => setProgress(100), 650);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [target]);

  if (!target) return null;

  const getWidgetFallbackSrc = (): string => {
    switch (target.category) {
      case "Hotels":
        return TRAVELPAYOUTS_WIDGETS.hotelsMap;
      case "Cars & Transfers":
        return TRAVELPAYOUTS_WIDGETS.kiwitaxiTransfer;
      case "Flights":
      default:
        return TRAVELPAYOUTS_WIDGETS.flightMap;
    }
  };

  const iframeSrc = target.embedSupported ? target.url : getWidgetFallbackSrc();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#07162c] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0b2140] px-6 py-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white shadow-md"
              style={{ backgroundColor: target.partnerColor || "#00bcd4" }}
            >
              <Globe2 className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#e5c17b]">
                  Bhuraro Verified Partner Router
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  <ShieldCheck className="h-3 w-3" /> 0% Markup
                </span>
              </div>
              <h3 className="text-base font-bold text-white md:text-lg">{target.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close partner router"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher & Price Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#081932] px-6 py-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-400">Routing Partner:</span>
            <span className="font-bold text-white">{target.partnerName}</span>
            {target.priceLabel && (
              <span className="rounded-lg border border-[#e5c17b]/30 bg-[#e5c17b]/15 px-2.5 py-0.5 font-bold text-[#e5c17b]">
                {target.priceLabel}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("handoff")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === "handoff"
                  ? "bg-[#e5c17b] text-[#071426]"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" /> Express Handoff
            </button>
            <button
              onClick={() => setViewMode("embed")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === "embed"
                  ? "bg-[#e5c17b] text-[#071426]"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" /> In-Page Live Widget Frame
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === "handoff" ? (
            <div className="mx-auto max-w-2xl space-y-6 py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e5c17b]/30 bg-gradient-to-br from-[#0e2a50] to-[#061326] shadow-lg">
                <CheckCircle2 className="h-8 w-8 text-[#e5c17b]" />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  Live Offer Verified
                </p>
                <h4 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                  Ready to complete your reservation on {target.partnerName}
                </h4>
                {target.subtitle && (
                  <p className="mt-2 text-sm text-slate-300">{target.subtitle}</p>
                )}
              </div>

              {/* Progress bar */}
              <div className="mx-auto max-w-md space-y-2">
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-[#e5c17b] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400">
                  {progress < 100
                    ? `Syncing live ${target.category.toLowerCase()} deep-link with ${target.partnerName}...`
                    : `Direct affiliate link ready — zero agency surcharge applied.`}
                </p>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <Lock className="mb-1.5 h-4 w-4 text-emerald-400" />
                  <p className="text-xs font-bold text-white">Direct Official Checkout</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Your payment & ticket are issued directly by {target.partnerName}.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <ShieldCheck className="mb-1.5 h-4 w-4 text-[#e5c17b]" />
                  <p className="text-xs font-bold text-white">Price Match Transparency</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Bhuraro routes you with no hidden booking or convenience fees.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <Monitor className="mb-1.5 h-4 w-4 text-cyan-400" />
                  <p className="text-xs font-bold text-white">Embedded Explorer</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Switch to the live widget frame above to compare rates inside Bhuraro.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
                <a
                  href={target.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="gold-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold sm:w-auto"
                >
                  Continue to {target.partnerName} <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  onClick={() => setViewMode("embed")}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
                >
                  <Monitor className="h-4 w-4 text-cyan-400" /> Preview Live Widget Here
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-slate-300">
                <span>
                  Interactive live partner frame powered by Bhuraro & Travelpayouts. Need the full
                  checkout tab?
                </span>
                <a
                  href={target.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-1 font-bold text-[#e5c17b] hover:underline"
                >
                  Open {target.partnerName} in New Tab <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="overflow-hidden rounded-xl border border-white/15 bg-white">
                <iframe
                  title={`${target.partnerName} Live Booking Widget`}
                  src={iframeSrc}
                  className="h-[460px] w-full border-0"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
