import type { Metadata } from "next";
import { HotelsClient } from "@/components/verticals/HotelsClient";

export const metadata: Metadata = {
  title: "Compare Hotel Deals Worldwide — 2M+ Stays",
  description:
    "Compare hotel rates across 2 million+ properties worldwide. Route directly to Booking.com and live hotel maps with zero markup on Bhuraro.",
};

export default function HotelsPage() {
  return <HotelsClient />;
}
