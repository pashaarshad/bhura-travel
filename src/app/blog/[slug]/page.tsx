import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { getSeededBlogPosts } from "@/lib/data";
import { SITE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return getSeededBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getSeededBlogPosts().find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getSeededBlogPosts().find((p) => p.slug === slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "Bhuraro" },
    datePublished: post.published_at,
    url: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-white"><article className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Travel Blog
      </Link>

      <header className="space-y-4">
        <span className="rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3 py-1 text-xs font-bold text-[#00a8e8]">
          {post.destination}
        </span>
        <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> {post.published_at}
          </span>
          <span>{post.read_time}</span>
        </div>
      </header>

      <img
        src={post.image}
        alt={post.title}
        className="h-72 w-full rounded-3xl object-cover sm:h-96"
      />

      <div className="glass-panel space-y-5 rounded-3xl p-8 text-base leading-relaxed text-slate-200">
        <p className="text-lg font-medium text-white">{post.excerpt}</p>
        <p>{post.content}</p>
        <div className="border-t border-white/10 pt-5">
          <Link href="/flights" className="gold-btn inline-block rounded-xl px-6 py-3 text-xs font-extrabold">
            Compare Live Flights for {post.destination} →
          </Link>
        </div>
      </div>
    </article></div>
  );
}
