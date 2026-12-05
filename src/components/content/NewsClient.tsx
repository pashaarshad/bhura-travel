"use client";

import React, { useMemo, useState } from "react";
import { Newspaper } from "lucide-react";
import type { NewsArticle } from "@/lib/types";

export function NewsClient({ articles }: { articles: NewsArticle[] }) {
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const perPage = 9;

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const filtered = useMemo(() => {
    return selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-12 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Newspaper className="h-3.5 w-3.5" /> Aviation & Industry Wire
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Latest Global <span className="gold-gradient-text">Aviation News</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Stay ahead of airline fleet launches, airport safety tech, and international route
            expansions.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setPage(1);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? "bg-[#00a8e8] text-white"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {current.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="glass-panel flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative h-44">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#090d16]/85 px-3 py-1 text-[11px] font-bold text-[#00a8e8]">
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] text-slate-400">
                    {item.date} · {item.author}
                  </p>
                  <h2 className="mt-1.5 text-lg font-bold text-white">{item.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                    {isOpen ? item.content : item.excerpt}
                  </p>
                  <button
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    className="mt-4 w-fit text-xs font-bold text-[#00a8e8] hover:underline"
                  >
                    {isOpen ? "Show Less" : "Read Full Dispatch →"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`h-9 w-9 rounded-lg text-xs font-bold transition ${
                  page === p
                    ? "bg-[#00a8e8] text-white"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
