import type { Metadata } from "next";
import { getAffiliateLinks, getTourImagePath } from "@/lib/data";
import { ToursClient } from "@/components/verticals/ToursClient";

export const metadata: Metadata = {
  title: "Global Tours, Safaris & Guided Adventures",
  description:
    "Explore 50,000+ curated multi-day adventures, cultural tours, river cruises, and regional escapes worldwide on Bhuraro.",
};

export default function ToursPage() {
  const links = getAffiliateLinks();
  const destinations = links.destinations.map((d) => ({
    ...d,
    image: getTourImagePath(d.name),
  }));
  const styles = links.styles.map((s) => ({
    ...s,
    image: getTourImagePath(s.name),
  }));

  return <ToursClient deals={links.deals} destinations={destinations} styles={styles} />;
}
