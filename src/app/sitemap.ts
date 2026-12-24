import type { MetadataRoute } from "next";
import { POSTS, PROJECTS } from "@/config";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ["/", 1],
    ["/services", 0.9],
    ["/projects", 0.9],
    ["/pricing", 0.9],
    ["/contact", 0.9],
    ["/about", 0.8],
    ["/process", 0.8],
    ["/blog", 0.8],
    ["/faq", 0.7],
    ["/testimonials", 0.7],
    ["/privacy", 0.3],
    ["/terms", 0.3],
  ];
  return [
    ...pages.map(([path, priority]) => ({
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...PROJECTS.map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...POSTS.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
