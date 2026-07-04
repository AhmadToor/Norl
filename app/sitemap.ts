import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/blog";
import { tools } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://norl.vercel.app";
  const articles = await getAllArticles();

  const staticRoutes = [
    "",
    "/about",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
    "/tools"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8
  }));

  const toolRoutes = tools.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));

  return [...staticRoutes, ...toolRoutes, ...articleRoutes];
}
