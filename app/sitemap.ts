import type { MetadataRoute } from "next";
import { projects } from "@/src/data/projects";
import { absoluteUrl } from "@/src/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), priority: 1, changeFrequency: "monthly" },
    { url: absoluteUrl("/about"), priority: 0.8, changeFrequency: "monthly" },
    { url: absoluteUrl("/works"), priority: 0.9, changeFrequency: "monthly" },
    {
      url: absoluteUrl("/publications"),
      priority: 0.8,
      changeFrequency: "monthly",
    },
    { url: absoluteUrl("/contact"), priority: 0.6, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes,
    ...projects.map((project) => ({
      url: absoluteUrl(`/works/${project.slug}`),
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
  ];
}
