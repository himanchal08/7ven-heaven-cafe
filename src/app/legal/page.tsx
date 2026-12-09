import { permanentRedirect } from "next/navigation";

export default function LegalRedirectPage() {
  permanentRedirect("/policies");
}
