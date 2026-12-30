import type { Metadata } from "next";
import {
  SITE_NAME,
  absoluteUrl,
  fetchPublicUserProfile,
  serializeJsonLd,
} from "@/lib/seo";
import { UserProfileClient } from "./user-profile-client";

interface UserProfilePageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({
  params,
}: UserProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  const profile = await fetchPublicUserProfile(username);

  if (!profile) {
    return {
      title: `@${username}`,
      description: `Developer profile on ${SITE_NAME}.`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const label = profile.displayName
    ? `${profile.displayName} (@${profile.username})`
    : `@${profile.username}`;
  const description =
    profile.bio?.trim() ||
    `Browse public code snippets and collections shared by @${profile.username} on ${SITE_NAME}.`;
  const canonicalPath = `/u/${encodeURIComponent(profile.username)}`;

  return {
    title: label,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${label} — ${SITE_NAME}`,
      description,
      url: absoluteUrl(canonicalPath),
      type: "profile",
      username: profile.username,
    },
    twitter: {
      card: "summary_large_image",
      title: `${label} — ${SITE_NAME}`,
      description,
    },
  };
}

export default async function UserProfilePage({
  params,
}: UserProfilePageProps) {
  const { username } = await params;
  const profile = await fetchPublicUserProfile(username);

  const jsonLd = profile
    ? {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: absoluteUrl(`/u/${encodeURIComponent(profile.username)}`),
        mainEntity: {
          "@type": "Person",
          name: profile.displayName || profile.username,
          alternateName: `@${profile.username}`,
          ...(profile.bio ? { description: profile.bio } : {}),
          ...(profile.websiteUrl ? { url: profile.websiteUrl } : {}),
        },
      }
    : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      ) : null}
      <UserProfileClient username={username} />
    </>
  );
}
