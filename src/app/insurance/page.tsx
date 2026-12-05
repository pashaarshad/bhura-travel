import type { Metadata } from "next";
import { InsuranceClient } from "@/components/verticals/InsuranceClient";

export const metadata: Metadata = {
  title: "Global Travel Insurance & Flight Delay Claims",
  description:
    "Compare international travel insurance policies and check flight delay compensation eligibility up to €600 via Compensair.",
};

export default function InsurancePage() {
  return <InsuranceClient />;
}
