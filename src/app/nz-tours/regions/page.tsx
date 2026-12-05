import type { Metadata } from "next";
import { NZ_REGIONAL_PACKAGES } from "@/lib/nz-tours-data";
import { NzRegionsClient } from "@/components/nz/NzRegionsClient";

export const metadata: Metadata = {
  title: "Short New Zealand Regional Tours | North, South, West | Bhuraro",
  description:
    "Short regional tours of New Zealand: Northland, Rotorua, Queenstown, West Coast, Canterbury. Private or small group, hotels and pickup included.",
};

export default function NzRegionsPage() {
  return <NzRegionsClient packages={NZ_REGIONAL_PACKAGES} />;
}
