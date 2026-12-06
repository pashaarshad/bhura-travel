"use client";

import React from "react";
import { TRAVELPAYOUTS_WIDGETS } from "@/lib/constants";
import { useApp } from "@/components/providers/AppProvider";
import { TravelpayoutsWidget } from "@/components/TravelpayoutsWidget";

export function HomeFlightWidgetCard() {
  const { flightPrefill } = useApp();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
      {flightPrefill.destination && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs text-slate-700">
          <span>
            Selected Route:{" "}
            <strong className="text-[#090d16]">
              {flightPrefill.origin} → {flightPrefill.destination}
            </strong>{" "}
            · Depart Tomorrow · Return in 5 Days · 1 Passenger
          </span>
          <span className="font-bold text-[#0086c9]">Click Search below →</span>
        </div>
      )}
      <TravelpayoutsWidget
        scriptSrc={TRAVELPAYOUTS_WIDGETS.aviasalesSearch}
        minHeight={135}
        prefillKey={flightPrefill.key}
      />
    </div>
  );
}
