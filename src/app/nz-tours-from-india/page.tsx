import type { Metadata } from "next";
import { NZ_MARKETS } from "@/lib/nz-tours-data";
import { NzMarketView } from "@/components/nz/NzMarketView";

const market = NZ_MARKETS.india;

export const metadata: Metadata = {
  title: market.seoTitle,
  description: market.seoDescription,
};

export default function NzToursFromIndiaPage() {
  return <NzMarketView market={market} />;
}
