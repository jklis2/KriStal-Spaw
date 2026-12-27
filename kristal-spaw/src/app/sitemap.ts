import type { MetadataRoute } from "next";
import { featuredPreview, galleryPreviewItems } from "@/consts/galleryPreviewItems";
import { galleryItems } from "@/consts/galleryItems";
import { publishedArticles } from "@/consts/guideArticles";
import { offers } from "@/consts/offerItems";
import { isIndexable, pages, type PagePath } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

// Photographs are listed so that image search finds those that open only in the gallery viewer.
const images: Partial<Record<PagePath, string[]>> = {
  "/": [featuredPreview, ...galleryPreviewItems].map(({ src }) => src),
  "/oferta": offers.map(({ image }) => image),
  "/galeria": galleryItems.flatMap((project) => project.images),
};

export default function sitemap(): MetadataRoute.Sitemap {
  const mainPages = (Object.keys(pages) as PagePath[]).filter(isIndexable).map((path) => ({
    url: siteUrl(path),
    images: images[path]?.map(siteUrl),
  }));
  const articles = publishedArticles.map(({ slug, image }) => ({
    url: siteUrl(`/poradnik/${slug}`),
    images: [siteUrl(image)],
  }));
  return [...mainPages, ...articles];
}
