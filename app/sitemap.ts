import type { MetadataRoute } from "next";

import { publicSiteUrl } from "@/lib/public-site";
import { projectPages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: publicSiteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${publicSiteUrl}/products/sortoai`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...projectPages.map((project) => ({
      url: `${publicSiteUrl}/products/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
