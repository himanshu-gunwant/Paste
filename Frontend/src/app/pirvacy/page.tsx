import { permanentRedirect } from "next/navigation";

export default function PrivacyTypoRedirect() {
  permanentRedirect("/privacy");
}
