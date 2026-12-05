import type { Metadata } from "next";
import { getUserStories } from "@/lib/data";
import { SITE_URL } from "@/lib/constants";
import { StoriesClient } from "@/components/content/StoriesClient";

export const metadata: Metadata = {
  title: "Community Travel Stories & Reviews",
  description:
    "Read verified trip stories and reviews from global travellers on Bhuraro, or publish your own adventure.",
};

export default function TravelStoriesPage() {
  const stories = getUserStories();
  const avg =
    stories.length > 0
      ? (stories.reduce((acc, s) => acc + s.rating, 0) / stories.length).toFixed(1)
      : "5.0";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Bhuraro",
    url: SITE_URL,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avg,
      bestRating: "5",
      worstRating: "1",
      ratingCount: Math.max(stories.length, 1),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StoriesClient initialStories={stories} />
    </>
  );
}
