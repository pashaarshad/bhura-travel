import type { Metadata } from "next";
import { PackagesClient } from "@/components/verticals/PackagesClient";

export const metadata: Metadata = {
  title: "Global Holiday Packages — Flight + Hotel Deals",
  description:
    "Save up to 40% with curated flight + resort holiday bundles across Dubai, Bali, Paris, and the Maldives on Bhuraro.",
};

export default function PackagesPage() {
  return <PackagesClient />;
}
