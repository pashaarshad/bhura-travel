import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNzFlagshipBySlug } from "@/lib/nz-tours-data";
import { NzPackageDetailView } from "@/components/nz/NzPackageDetailView";

const pkg = getNzFlagshipBySlug("south-island-10-days");

export const metadata: Metadata = {
  title: pkg?.seoTitle || "10 Day South Island Tour | Bhuraro",
  description: pkg?.seoDescription,
};

export default function SouthIsland10DaysPage() {
  if (!pkg) notFound();
  return <NzPackageDetailView pkg={pkg} />;
}
