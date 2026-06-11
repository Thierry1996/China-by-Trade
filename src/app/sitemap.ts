import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog";
import { LEGAL_DOCS } from "@/lib/legal";
import { SERVICE_DETAILS } from "@/lib/services";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://chinabytrade.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/retainer",
    "/marketplace",
    "/consultation",
    "/contact",
    "/testimonials",
    "/blog",
    "/legal",
    "/login",
    "/signup",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const services = Object.keys(SERVICE_DETAILS).map((slug) => ({
    url: `${BASE}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const legal = Object.keys(LEGAL_DOCS).map((slug) => ({
    url: `${BASE}/legal/${slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  const blog = POSTS.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...services, ...legal, ...blog];
}
