import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNzFlagshipBySlug } from "@/lib/nz-tours-data";
import { NzPackageDetailView } from "@/components/nz/NzPackageDetailView";

const pkg = getNzFlagshipBySlug("best-of-nz-14-days");

export const metadata: Metadata = {
  title: pkg?.seoTitle || "14 Day Best of New Zealand Tour | Bhuraro",
  description: pkg?.seoDescription,
};

export default function BestOfNz14DaysPage() {
  if (!pkg) notFound();
  return <NzPackageDetailView pkg={pkg} />;
}
