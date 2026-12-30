import { Metadata } from "next";
import { PasteCreator } from "@/components/editor/paste-creator";

export const metadata: Metadata = {
  title: "New Paste",
  description:
    "Create and share a code snippet with syntax highlighting, expiration controls, password protection, or burn-after-read.",
  alternates: {
    canonical: "/new",
  },
};

export default function NewPastePage() {
  return <PasteCreator />;
}
