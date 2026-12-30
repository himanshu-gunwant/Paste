import { Suspense } from "react";
import type { Metadata } from "next";
import { Loader2 } from "lucide-react";
import {
  SITE_NAME,
  absoluteUrl,
  fetchPublicPasteMeta,
  formatBytes,
  serializeJsonLd,
} from "@/lib/seo";
import { PastePageClient } from "./paste-page-client";

interface PastePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PastePageProps): Promise<Metadata> {
  const { id } = await params;
  const meta = await fetchPublicPasteMeta(id);

  if (!meta) {
    return {
      title: "Paste",
      description: "View a shared code snippet on paste.himanshugunwant.com.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const language = meta.language || meta.detectedLanguage || "plaintext";
  const title = meta.title?.trim() || `Untitled ${language} paste`;
  const parts = [
    language.toUpperCase(),
    formatBytes(meta.contentSize),
    meta.authorUsername ? `by @${meta.authorUsername}` : "anonymous",
  ];
  const description = meta.description?.trim()
    ? `${meta.description.trim()} (${parts.join(" · ")})`
    : `Shared ${parts.join(" · ")} on ${SITE_NAME}.`;
  const canonicalPath = `/p/${encodeURIComponent(meta.id)}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url: absoluteUrl(canonicalPath),
      type: "article",
      publishedTime: meta.createdAt,
      modifiedTime: meta.updatedAt,
      ...(meta.authorUsername ? { authors: [meta.authorUsername] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
    },
  };
}

export default async function PastePage({ params }: PastePageProps) {
  const { id } = await params;
  const meta = await fetchPublicPasteMeta(id);

  const jsonLd = meta
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: meta.title?.trim() || `Untitled paste (${meta.id})`,
        description:
          meta.description?.trim() ||
          `Shared code snippet on ${SITE_NAME}`,
        programmingLanguage:
          meta.language || meta.detectedLanguage || "plaintext",
        url: absoluteUrl(`/p/${encodeURIComponent(meta.id)}`),
        dateCreated: meta.createdAt,
        dateModified: meta.updatedAt,
        ...(meta.authorUsername
          ? {
              author: {
                "@type": "Person",
                name: meta.authorUsername,
                url: absoluteUrl(
                  `/u/${encodeURIComponent(meta.authorUsername)}`
                ),
              },
            }
          : {}),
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
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
            <Loader2 className="h-6 w-6 animate-spin text-muted" />
            <p className="text-sm text-muted">Loading paste...</p>
          </div>
        }
      >
        <PastePageClient id={id} />
      </Suspense>
    </>
  );
}
