import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin",
          "/admin/",
          "/dashboard",
          "/my-pastes",
          "/bookmarks",
          "/analytics",
          "/settings",
          "/settings/",
          "/auth/callback",
          "/verified",
          "/embed/",
          "/p/*/edit",
          "/p/*/revisions",
          "/p/*/raw",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
