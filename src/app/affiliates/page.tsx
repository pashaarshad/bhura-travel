import type { Metadata } from "next";
import { getAffiliateLinks } from "@/lib/data";
import { AffiliatesClient } from "@/components/verticals/AffiliatesClient";

export const metadata: Metadata = {
  title: "Affiliate Network & Global Travel Deals",
  description:
    "Explore Bhuraro's global travel affiliate network covering 50,000+ tours, regional offers, and adventure styles.",
};

export default function AffiliatesPage() {
  const links = getAffiliateLinks();
  return (
    <AffiliatesClient
      deals={links.deals}
      destinations={links.destinations}
      styles={links.styles}
    />
  );
}
