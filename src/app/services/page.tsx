import type { Metadata } from "next";
import { ServicesHubClient } from "@/components/verticals/ServicesHubClient";

export const metadata: Metadata = {
  title: "All Services & Live Travel Search Hub",
  description:
    "Centralized hub for Bhuraro's embedded flight price maps, low-fare calendars, hotel maps, transfer search, and flight compensation widgets.",
};

export default function ServicesPage() {
  return <ServicesHubClient />;
}
