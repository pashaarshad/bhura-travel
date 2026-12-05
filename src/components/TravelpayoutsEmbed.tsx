"use client";

import React from "react";

interface Props {
  scriptSrc: string;
  title: string;
  height?: number;
}

export function TravelpayoutsEmbed({ scriptSrc, title, height = 420 }: Props) {
  const safeSrc = scriptSrc.startsWith("//") ? `https:${scriptSrc}` : scriptSrc;
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body { margin: 0; padding: 0; background: #ffffff; font-family: Inter, system-ui, sans-serif; }
    </style>
  </head>
  <body>
    <script async src="${safeSrc}" charset="utf-8"></script>
  </body>
</html>`;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-white shadow-xl">
      <iframe
        title={title}
        srcDoc={html}
        style={{ height: `${height}px` }}
        className="w-full border-0"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
}
