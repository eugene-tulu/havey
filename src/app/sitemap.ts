import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = [
  { path: "", priority: 1, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "yearly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "yearly" as const },
  { path: "/industries", priority: 0.8, changeFrequency: "yearly" as const },
  { path: "/approach", priority: 0.8, changeFrequency: "yearly" as const },
  { path: "/programmes", priority: 0.8, changeFrequency: "yearly" as const },
  { path: "/consultation", priority: 0.9, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  return routes.map((route) => ({
    url: route.path ? `${base}${route.path}` : base,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
