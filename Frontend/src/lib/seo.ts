export const SITE_NAME = "paste.himanshugunwant.com";
export const SITE_SHORT_NAME = "paste";
export const SITE_TITLE = "paste — developer code sharing";
export const DEFAULT_DESCRIPTION =
  "High-performance, minimal code sharing platform with syntax highlighting, revision diffing, Argon2id encryption, and collections by Himanshu Gunwant.";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    "https://paste.himanshugunwant.com";
  return raw.replace(/\/+$/, "");
}

export function getBackendBaseUrl(): string {
  const raw =
    process.env.INTERNAL_BACKEND_URL ||
    process.env.BACKEND_URL ||
    "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface PublicPasteMetaResponse {
  id: string;
  title: string | null;
  description: string | null;
  language: string | null;
  detectedLanguage: string | null;
  contentSize: number;
  authorUsername: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function fetchPublicPasteMeta(
  idOrSlug: string
): Promise<PublicPasteMetaResponse | null> {
  try {
    const res = await fetch(
      `${getBackendBaseUrl()}/api/v1/pastes/${encodeURIComponent(idOrSlug)}/meta`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(2500),
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { meta?: PublicPasteMetaResponse };
    return json.meta ?? null;
  } catch {
    return null;
  }
}

export interface PublicUserProfileResponse {
  username: string;
  displayName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  websiteUrl: string | null;
  createdAt: string;
}

export async function fetchPublicUserProfile(
  username: string
): Promise<PublicUserProfileResponse | null> {
  try {
    const res = await fetch(
      `${getBackendBaseUrl()}/api/v1/users/${encodeURIComponent(username)}`,
      {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(2500),
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { profile?: PublicUserProfileResponse };
    return json.profile ?? null;
  } catch {
    return null;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
