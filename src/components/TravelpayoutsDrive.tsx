"use client";

import { useEffect } from "react";

/**
 * Loads Travelpayouts scripts safely:
 * 1. Wraps Travelpayouts WL CSS in @layer tp_wl so its global tag resets
 *    (nav/section/header/footer display:block) never override Tailwind v4 utilities.
 * 2. Loads Travelpayouts Drive (tp-em.com) only on live/production domains so
 *    localhost does not trigger "config is not valid" console errors.
 */
export function TravelpayoutsDrive() {
  useEffect(() => {
    const wrapTpCssInLayer = (node: Node) => {
      if (
        node instanceof HTMLStyleElement &&
        node.dataset.styleId === "travelpayouts-css" &&
        !node.dataset.layered
      ) {
        node.dataset.layered = "true";
        node.textContent = `@layer tp_wl { ${node.textContent || ""} }`;
      }
    };

    document.head.querySelectorAll('style[data-style-id="travelpayouts-css"]').forEach(wrapTpCssInLayer);

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach(wrapTpCssInLayer);
      }
    });
    observer.observe(document.head, { childList: true });

    // Load Travelpayouts WL Web script cleanly once
    if (!document.getElementById("tp-wl-web-script")) {
      const wl = document.createElement("script");
      wl.id = "tp-wl-web-script";
      wl.type = "module";
      wl.async = true;
      wl.src = "https://tpwdgt.com/wl_web/main.js?wl_id=19544";
      document.head.appendChild(wl);
    }

    // Load Travelpayouts Drive only on registered non-local domains
    const host = window.location.hostname;
    if (
      host !== "localhost" &&
      host !== "127.0.0.1" &&
      !host.endsWith(".local") &&
      !document.getElementById("tp-drive-script")
    ) {
      const drive = document.createElement("script");
      drive.id = "tp-drive-script";
      drive.async = true;
      drive.src = "https://tp-em.com/NDk3ODA4.js?t=497808";
      document.head.appendChild(drive);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
