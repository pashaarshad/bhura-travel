"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CURRENCIES } from "@/lib/constants";
import type { CurrencyCode, PartnerRouterTarget } from "@/lib/types";
import { PartnerRouterModal } from "@/components/PartnerRouterModal";

interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface FlightPrefillState {
  origin: string;
  destination?: string;
  key: number;
}

declare global {
  interface Window {
    __BHURARO_FLIGHT_PREFILL?: {
      origin: string;
      destination?: string;
    };
  }
}

interface AppContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  language: string;
  setLanguage: (lang: string) => void;
  formatPrice: (usdAmount: number) => string;
  convertPrice: (usdAmount: number) => number;
  user: AuthUser | null;
  setUser: (u: AuthUser | null) => void;
  openPartnerRouter: (target: PartnerRouterTarget) => void;
  detectedOrigin: string;
  flightPrefill: FlightPrefillState;
  selectDestinationForSearch: (airportCode: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function fallbackOriginFromTimezone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("Kolkata") || tz.includes("Calcutta")) return "BLR";
    if (tz.includes("London")) return "LHR";
    if (tz.includes("Paris")) return "CDG";
    if (tz.includes("New_York")) return "JFK";
    if (tz.includes("Los_Angeles")) return "LAX";
    if (tz.includes("Dubai")) return "DXB";
    if (tz.includes("Singapore")) return "SIN";
    if (tz.includes("Tokyo")) return "HND";
    if (tz.includes("Sydney")) return "SYD";
    if (tz.includes("Auckland")) return "AKL";
  } catch {}
  return "BLR";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [language, setLanguageState] = useState<string>("en");
  const [user, setUserState] = useState<AuthUser | null>(null);
  const [routerTarget, setRouterTarget] = useState<PartnerRouterTarget | null>(null);

  const [detectedOrigin, setDetectedOrigin] = useState<string>("BLR");
  const [flightPrefill, setFlightPrefill] = useState<FlightPrefillState>({
    origin: "BLR",
    key: 0,
  });

  useEffect(() => {
    try {
      const savedCurr = localStorage.getItem("bhuraro_currency") as CurrencyCode | null;
      if (savedCurr && CURRENCIES[savedCurr]) setCurrencyState(savedCurr);
      const savedLang = localStorage.getItem("bhuraro_lang");
      if (savedLang) setLanguageState(savedLang);
      const savedUser = localStorage.getItem("bhuraro_user");
      if (savedUser) setUserState(JSON.parse(savedUser));
    } catch {}

    // Detect user's nearest airport via Travelpayouts GeoIP with BLR default fallback
    const tzFallback = fallbackOriginFromTimezone();
    if (typeof window !== "undefined") {
      window.__BHURARO_FLIGHT_PREFILL = { origin: tzFallback };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);

    fetch("https://www.apistp.com/whereami?locale=en-GB", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        clearTimeout(timer);
        const iata = data?.iata && typeof data.iata === "string" ? data.iata.toUpperCase() : tzFallback;
        setDetectedOrigin(iata);
        setFlightPrefill((prev) => {
          const next = { ...prev, origin: iata, key: prev.key + 1 };
          if (typeof window !== "undefined") {
            window.__BHURARO_FLIGHT_PREFILL = {
              origin: next.origin,
              destination: next.destination,
            };
          }
          return next;
        });
      })
      .catch(() => {
        clearTimeout(timer);
        setDetectedOrigin(tzFallback);
      });
  }, []);

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    try {
      localStorage.setItem("bhuraro_currency", c);
    } catch {}
  };

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("bhuraro_lang", lang);
    } catch {}
  };

  const setUser = (u: AuthUser | null) => {
    setUserState(u);
    try {
      if (u) localStorage.setItem("bhuraro_user", JSON.stringify(u));
      else localStorage.removeItem("bhuraro_user");
    } catch {}
  };

  const convertPrice = (usdAmount: number): number => {
    const info = CURRENCIES[currency] || CURRENCIES.USD;
    return Math.round(usdAmount * info.rateFromUsd);
  };

  const formatPrice = (usdAmount: number): string => {
    const info = CURRENCIES[currency] || CURRENCIES.USD;
    const converted = Math.round(usdAmount * info.rateFromUsd);
    return `${info.symbol}${converted.toLocaleString("en-US")}`;
  };

  const openPartnerRouter = (target: PartnerRouterTarget) => {
    setRouterTarget(target);
  };

  const selectDestinationForSearch = (airportCode: string) => {
    const origin = detectedOrigin || "BLR";
    if (typeof window !== "undefined") {
      window.__BHURARO_FLIGHT_PREFILL = {
        origin,
        destination: airportCode,
      };
    }
    setFlightPrefill((prev) => ({
      origin,
      destination: airportCode,
      key: prev.key + 1,
    }));
    const el = document.getElementById("live-flight-search");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AppContext.Provider
      value={{
        currency,
        setCurrency,
        language,
        setLanguage,
        formatPrice,
        convertPrice,
        user,
        setUser,
        openPartnerRouter,
        detectedOrigin,
        flightPrefill,
        selectDestinationForSearch,
      }}
    >
      {children}
      <PartnerRouterModal target={routerTarget} onClose={() => setRouterTarget(null)} />
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
