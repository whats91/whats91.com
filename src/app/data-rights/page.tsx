import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { dataRightsDocument } from "@/lib/legal/documents";
import { generatePageMetadata } from "@/lib/seo/config";

export const metadata: Metadata = generatePageMetadata({
  title: "App Data Deletion and Data Rights | Whats91",
  description: "Request deletion of a Whats91 app organisation account and learn about retained data, privacy rights, and grievance support.",
  path: "/data-rights",
});

export default function DataRightsPage() {
  return <LegalDocument document={dataRightsDocument} />;
}
