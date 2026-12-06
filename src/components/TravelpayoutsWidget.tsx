"use client";

import React, { useEffect, useRef } from "react";

interface Props {
  scriptSrc: string;
  className?: string;
  minHeight?: number;
  prefillKey?: number;
}

interface CascoonInitParams {
  config?: {
    id?: string;
    fields?: {
      origin_and_destination?: {
        params?: {
          value?: { origin?: string; destination?: string };
        };
      };
      DateRange?: {
        params?: {
          from_value?: (dayjs: (d?: Date) => { add: (n: number, u: string) => Date }) => Date;
          to_value?: (dayjs: (d?: Date) => { add: (n: number, u: string) => Date }) => Date;
        };
      };
      passengers?: {
        params?: {
          fields?: Array<{ field_name?: string; value?: number }>;
        };
      };
    };
  };
}

interface CascoonGlobalLike {
  init?: ((params: CascoonInitParams) => void) | null;
  registerInitFn?: (fn: (params: CascoonInitParams) => void) => void;
  __bhuraroPatched?: boolean;
  [key: string]: unknown;
}

declare global {
  interface Window {
    CASCOON_GLOBAL?: CascoonGlobalLike;
    __BHURARO_CASCOON_HOOKED?: boolean;
  }
}

function patchCascoonConfig(params: CascoonInitParams) {
  const cfg = params?.config;
  if (!cfg || cfg.id !== "7879" || !cfg.fields) return;

  const prefill = typeof window !== "undefined" ? window.__BHURARO_FLIGHT_PREFILL : undefined;

  // Tomorrow (+1 day) and +5 days return (+6 days from today)
  if (cfg.fields.DateRange?.params) {
    cfg.fields.DateRange.params.from_value = (dayjs) => new Date(dayjs().add(1, "day"));
    cfg.fields.DateRange.params.to_value = (dayjs) => new Date(dayjs().add(6, "day"));
  }

  // 1 Adult passenger default
  const paxFields = cfg.fields.passengers?.params?.fields;
  if (Array.isArray(paxFields) && paxFields[0]) {
    paxFields[0].value = 1;
  }

  // Origin (detected location or BLR default) & Destination (when selected)
  if (cfg.fields.origin_and_destination?.params && prefill) {
    cfg.fields.origin_and_destination.params.value = {
      origin: prefill.origin || "BLR",
      ...(prefill.destination ? { destination: prefill.destination } : {}),
    };
  }
}

function installCascoonHook() {
  if (typeof window === "undefined" || window.__BHURARO_CASCOON_HOOKED) return;
  window.__BHURARO_CASCOON_HOOKED = true;

  const patchObject = (obj: CascoonGlobalLike | undefined) => {
    if (!obj || obj.__bhuraroPatched) return obj;
    obj.__bhuraroPatched = true;

    const wrapInit = (fn: (params: CascoonInitParams) => void) => {
      return (params: CascoonInitParams) => {
        patchCascoonConfig(params);
        return fn(params);
      };
    };

    if (typeof obj.registerInitFn === "function") {
      const origReg = obj.registerInitFn.bind(obj);
      obj.registerInitFn = (fn: (params: CascoonInitParams) => void) => origReg(wrapInit(fn));
    }

    if (typeof obj.init === "function") {
      obj.init = wrapInit(obj.init);
    }

    return obj;
  };

  let current = patchObject(window.CASCOON_GLOBAL);

  try {
    Object.defineProperty(window, "CASCOON_GLOBAL", {
      configurable: true,
      get() {
        return current;
      },
      set(nextVal: CascoonGlobalLike) {
        current = patchObject(nextVal);
      },
    });
  } catch {
    // Ignore if property is non-configurable
  }
}

/**
 * Mounts an official Travelpayouts widget script directly inside the DOM
 * and applies Bhuraro prefill defaults (origin, destination, tomorrow + 5 days, 1 passenger).
 */
export function TravelpayoutsWidget({
  scriptSrc,
  className = "",
  minHeight = 140,
  prefillKey = 0,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    installCascoonHook();

    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = "";

    const script = document.createElement("script");
    script.async = true;
    script.charset = "utf-8";
    const baseSrc = scriptSrc.startsWith("//") ? `https:${scriptSrc}` : scriptSrc;
    script.src = prefillKey > 0 ? `${baseSrc}&_bh=${prefillKey}` : baseSrc;
    el.appendChild(script);

    return () => {
      if (el) el.innerHTML = "";
    };
  }, [scriptSrc, prefillKey]);

  return (
    <div
      ref={containerRef}
      style={{ minHeight: `${minHeight}px` }}
      className={`w-full ${className}`}
    />
  );
}
