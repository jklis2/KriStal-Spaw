import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/", "/.env", "/.git", "/admin", "/wp-admin", "/wp-login",
        "/backup", "/database", "/sql", "/dump", "/config",
      ],
    },
    sitemap: siteUrl("/sitemap.xml"),
  };
}
