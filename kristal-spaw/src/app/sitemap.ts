import type { MetadataRoute } from "next";
import { pages } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(pages)
    .filter(([, page]) => !("noIndex" in page && page.noIndex))
    .map(([path]) => ({ url: siteUrl(path) }));
}
