import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, HelpCircle } from "lucide-react";
import { getSeededArticles } from "@/lib/data";

export async function generateStaticParams() {
  return getSeededArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const art = getSeededArticles().find((a) => a.slug === slug);
  if (!art) return { title: "Article Not Found" };
  return { title: art.title, description: art.excerpt, keywords: art.keywords };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const art = getSeededArticles().find((a) => a.slug === slug);
  if (!art) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: art.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-white"><article className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Link
        href="/articles"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Articles
      </Link>

      <header className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">
          {art.category} · {art.read_time}
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">{art.title}</h1>
        <p className="text-sm text-slate-400">
          By {art.author} · Published {art.published_at}
        </p>
      </header>

      <img src={art.image} alt={art.title} className="h-72 w-full rounded-3xl object-cover" />

      <div className="glass-panel space-y-4 rounded-3xl p-8 text-base leading-relaxed text-slate-200">
        {art.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {art.faqs.length > 0 && (
        <div className="glass-panel space-y-4 rounded-3xl p-8">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
            <HelpCircle className="h-5 w-5 text-[#00a8e8]" /> Quick Answers
          </h2>
          {art.faqs.map((f, i) => (
            <div key={i} className="border-t border-white/10 pt-4">
              <h3 className="font-bold text-[#00a8e8]">{f.q}</h3>
              <p className="mt-1 text-sm text-slate-300">{f.a}</p>
            </div>
          ))}
        </div>
      )}
    </article></div>
  );
}
