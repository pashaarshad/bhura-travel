import React, { Suspense } from "react";
import type { Metadata } from "next";
import { FlightResultsClient } from "@/components/flights/FlightResultsClient";

export const metadata: Metadata = {
  title: "Flight Search Results — Compare Global Airlines",
  description:
    "Compare live international flight fares across 500+ airlines and route directly to official booking partners with zero markup on Bhuraro.",
};

export default function FlightsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-slate-400">
          Loading global flight search results...
        </div>
      }
    >
      <FlightResultsClient />
    </Suspense>
  );
}
