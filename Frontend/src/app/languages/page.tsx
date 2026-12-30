import type { Metadata } from "next";
import { LanguagesClient } from "./languages-client";

export const metadata: Metadata = {
  title: "Languages",
  description:
    "Explore public code snippets cataloged across programming languages, runtimes, and formats.",
  alternates: {
    canonical: "/languages",
  },
  openGraph: {
    title: "Languages & Grammars — paste.himanshugunwant.com",
    description:
      "Explore public code snippets cataloged across programming languages, runtimes, and formats.",
    url: "/languages",
  },
};

export default function LanguagesPage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-enter delay-1">
      <div className="pb-4 border-b border-white/10 space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
          Languages & Grammars
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Explore snippets cataloged across languages, runtimes, and formats.
        </p>
      </div>

      <LanguagesClient />
    </div>
  );
}
