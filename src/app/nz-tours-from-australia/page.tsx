import type { Metadata } from "next";
import { NZ_MARKETS } from "@/lib/nz-tours-data";
import { NzMarketView } from "@/components/nz/NzMarketView";

const market = NZ_MARKETS.australia;

export const metadata: Metadata = {
  title: market.seoTitle,
  description: market.seoDescription,
};

export default function NzToursFromAustraliaPage() {
  return <NzMarketView market={market} />;
}
