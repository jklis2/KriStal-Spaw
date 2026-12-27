import type { MetadataRoute } from "next";
import { pages } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((path) => ({ url: siteUrl(path) }));
}
