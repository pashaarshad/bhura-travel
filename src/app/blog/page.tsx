import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, User } from "lucide-react";
import { getSeededBlogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Global Travel Blog & Destination Guides",
  description:
    "Explore expert destination itineraries, flight routing hacks, medical travel guides, and budget travel tips from the Bhuraro editorial team.",
};

export default function BlogPage() {
  const posts = getSeededBlogPosts();

  return (
    <div className="space-y-12 bg-[#090d16] text-white pb-20">
      <section className="border-b border-white/10 bg-[#090d16] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <BookOpen className="h-3.5 w-3.5" /> Bhuraro Editorial
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Travel Blog & <span className="gold-gradient-text">Global Guides</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Curated itineraries, fare-hacking guides, and cross-border travel blueprints written for
            global explorers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="glass-panel group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-[#00a8e8]/40"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#090d16]/85 px-3 py-1 text-[11px] font-bold uppercase text-[#00a8e8]">
                  {post.destination}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex items-center gap-3 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.published_at}
                  </span>
                  <span>·</span>
                  <span>{post.read_time}</span>
                </div>
                <h2 className="text-lg font-bold text-white group-hover:text-[#00a8e8]">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-300">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                  <span className="flex items-center gap-1 text-slate-400">
                    <User className="h-3 w-3" /> {post.author}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#00a8e8]">
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
