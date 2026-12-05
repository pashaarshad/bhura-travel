import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { getSeededArticles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Travel Articles, Tips & Expert FAQs",
  description:
    "Data-backed how-to travel guides, insurance checklists, and multi-country routing advice from Bhuraro.",
};

export default function ArticlesPage() {
  const articles = getSeededArticles();

  return (
    <div className="space-y-12 pb-20">
      <section className="border-b border-white/10 bg-[#06152b] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5c17b]/30 bg-[#e5c17b]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#e5c17b]">
            <FileText className="h-3.5 w-3.5" /> Expert Advice & FAQs
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Global Travel <span className="gold-gradient-text">Articles & Guides</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Actionable how-to guides on booking windows, travel protection, and smart multi-city
            routing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map((art) => (
            <Link
              key={art.slug}
              href={`/articles/${art.slug}`}
              className="glass-panel group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-[#e5c17b]/40"
            >
              <img src={art.image} alt={art.title} className="h-44 w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  {art.category} · {art.read_time}
                </span>
                <h2 className="mt-2 text-lg font-bold text-white group-hover:text-[#e5c17b]">
                  {art.title}
                </h2>
                <p className="mt-2 flex-1 text-sm text-slate-300">{art.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#e5c17b]">
                  Read Article & FAQs <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
