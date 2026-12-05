import type { Metadata } from "next";
import { getNewsArticles } from "@/lib/data";
import { NewsClient } from "@/components/content/NewsClient";

export const metadata: Metadata = {
  title: "Latest Global Aviation & Flight News",
  description:
    "Read aviation updates, airline fleet expansions, airport safety upgrades, and global travel insights on Bhuraro.",
};

export default function NewsPage() {
  const articles = getNewsArticles();
  const newsSchema = articles.slice(0, 5).map((a) => ({
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: a.title,
    datePublished: a.date,
    author: [{ "@type": "Person", name: a.author }],
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsSchema) }}
      />
      <NewsClient articles={articles} />
    </>
  );
}
