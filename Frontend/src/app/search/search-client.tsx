"use client";

import { useSearchParams } from "next/navigation";
import { PasteFeed } from "@/components/discovery/paste-feed";

export function SearchClient() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const lang = searchParams.get("language") || undefined;

  return <PasteFeed initialQuery={query} initialLanguage={lang} />;
}
