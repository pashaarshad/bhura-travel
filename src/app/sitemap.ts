import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { getSeededArticles, getSeededBlogPosts, getTreatments } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/flights",
    "/hotels",
    "/cars",
    "/tours",
    "/nz-tours",
    "/nz-tours/north-island-7-days",
    "/nz-tours/south-island-10-days",
    "/nz-tours/best-of-nz-14-days",
    "/nz-tours/regions",
    "/private-or-small-group",
    "/custom-trip",
    "/nz-tours-from-uk",
    "/nz-tours-from-india",
    "/nz-tours-from-australia",
    "/nz-tours-from-usa",
    "/packages",
    "/insurance",
    "/services",
    "/medical-tourism",
    "/medical-tourism/hospitals",
    "/medical-tourism/visa-guide",
    "/partners",
    "/partnership-terms",
    "/blog",
    "/articles",
    "/news",
    "/travel-stories",
    "/bucket-list",
    "/affiliates",
    "/about",
    "/help",
    "/privacy",
    "/terms",
  ];

  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/news" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const t of getTreatments()) {
    entries.push({
      url: `${SITE_URL}/medical-tourism/treatments/${t.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    });
  }

  for (const post of getSeededBlogPosts()) {
    entries.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.published_at || now),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const art of getSeededArticles()) {
    entries.push({
      url: `${SITE_URL}/articles/${art.slug}`,
      lastModified: new Date(art.published_at || now),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
