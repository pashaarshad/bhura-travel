"use client";

import React, { useEffect, useRef } from "react";

interface Props {
  scriptSrc: string;
  className?: string;
  minHeight?: number;
}

/**
 * Mounts an official Travelpayouts widget script directly inside the DOM
 * so Travelpayouts White Label (wl_web/main.js) and native search forms work
 * seamlessly in-frame with 100% real partner pricing.
 */
export function TravelpayoutsWidget({ scriptSrc, className = "", minHeight = 140 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = "";

    const script = document.createElement("script");
    script.async = true;
    script.charset = "utf-8";
    script.src = scriptSrc.startsWith("//") ? `https:${scriptSrc}` : scriptSrc;
    el.appendChild(script);

    return () => {
      if (el) el.innerHTML = "";
    };
  }, [scriptSrc]);

  return (
    <div
      ref={containerRef}
      style={{ minHeight: `${minHeight}px` }}
      className={`w-full ${className}`}
    />
  );
}
