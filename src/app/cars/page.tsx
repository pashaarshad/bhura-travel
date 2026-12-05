import type { Metadata } from "next";
import { CarsClient } from "@/components/verticals/CarsClient";

export const metadata: Metadata = {
  title: "Car Hire & Global Airport Transfers",
  description:
    "Compare fixed-price private airport transfers and car rentals across 150+ countries via Kiwitaxi, GetTransfer, Klook, and EconomyBookings.",
};

export default function CarsPage() {
  return <CarsClient />;
}
