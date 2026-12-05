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
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [language, setLanguageState] = useState<string>("en");
  const [user, setUserState] = useState<AuthUser | null>(null);
  const [routerTarget, setRouterTarget] = useState<PartnerRouterTarget | null>(null);

  useEffect(() => {
    try {
      const savedCurr = localStorage.getItem("bhuraro_currency") as CurrencyCode | null;
      if (savedCurr && CURRENCIES[savedCurr]) setCurrencyState(savedCurr);
      const savedLang = localStorage.getItem("bhuraro_lang");
      if (savedLang) setLanguageState(savedLang);
      const savedUser = localStorage.getItem("bhuraro_user");
      if (savedUser) setUserState(JSON.parse(savedUser));
    } catch {
      // Ignore storage failures
    }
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
