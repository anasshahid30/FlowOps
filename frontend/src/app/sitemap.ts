import type { MetadataRoute } from "next";
import { FEATURES_DATA } from "@/data/marketing/features-data";
import { INDUSTRIES_DATA } from "@/data/marketing/industries-data";
import { RESOURCE_ARTICLES } from "@/data/marketing/resources-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://flowops.app";

  const staticRoutes = [
    "",
    "/features",
    "/industries",
    "/solutions",
    "/resources",
    "/pricing",
    "/about",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const featureRoutes = FEATURES_DATA.map((f) => ({
    url: `${baseUrl}/features/${f.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const industryRoutes = INDUSTRIES_DATA.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const resourceRoutes = RESOURCE_ARTICLES.map((a) => ({
    url: `${baseUrl}/resources/${a.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...featureRoutes, ...industryRoutes, ...resourceRoutes];
}
