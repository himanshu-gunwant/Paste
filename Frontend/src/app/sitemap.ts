import type { MetadataRoute } from "next";
import { getBackendBaseUrl, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface SitemapPasteItem {
  id: string;
  authorUsername: string | null;
  createdAt: string;
}

interface SitemapPastePage {
  data: SitemapPasteItem[];
  pagination?: {
    cursor?: string;
    hasMore: boolean;
  };
}

const MAX_PASTE_PAGES = 10; // up to 500 recent public pastes
const PAGE_LIMIT = 50;

async function fetchPublicPastesForSitemap(): Promise<SitemapPasteItem[]> {
  const backendUrl = getBackendBaseUrl();
  const items: SitemapPasteItem[] = [];
  let cursor: string | undefined;

  for (let page = 0; page < MAX_PASTE_PAGES; page++) {
    try {
      const params = new URLSearchParams({
        sort: "latest",
        limit: String(PAGE_LIMIT),
      });
      if (cursor) params.set("cursor", cursor);

      const res = await fetch(`${backendUrl}/api/v1/pastes?${params.toString()}`, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3000),
      });
      if (!res.ok) break;

      const json = (await res.json()) as SitemapPastePage;
      if (!Array.isArray(json.data) || json.data.length === 0) break;

      items.push(...json.data);
      if (!json.pagination?.hasMore || !json.pagination.cursor) break;
      cursor = json.pagination.cursor;
    } catch {
      break;
    }
  }

  return items;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteUrl}/explore`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/languages`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/new`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: new Date("2026-11-18"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/tos`,
      lastModified: new Date("2026-11-18"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const publicPastes = await fetchPublicPastesForSitemap();
  const pasteEntries: MetadataRoute.Sitemap = [];
  const profileLastMod = new Map<string, Date>();

  for (const paste of publicPastes) {
    const createdAt = new Date(paste.createdAt);
    const lastModified = Number.isNaN(createdAt.getTime()) ? now : createdAt;

    pasteEntries.push({
      url: `${siteUrl}/p/${encodeURIComponent(paste.id)}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    });

    if (paste.authorUsername) {
      const existing = profileLastMod.get(paste.authorUsername);
      if (!existing || lastModified > existing) {
        profileLastMod.set(paste.authorUsername, lastModified);
      }
    }
  }

  const profileEntries: MetadataRoute.Sitemap = Array.from(
    profileLastMod.entries()
  ).map(([username, lastModified]) => ({
    url: `${siteUrl}/u/${encodeURIComponent(username)}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...pasteEntries, ...profileEntries];
}
