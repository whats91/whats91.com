import { EditorialGuideArticle } from "@/components/blog/EditorialGuideArticle";
import { inrBillingMigrationGuide } from "@/lib/blog/inr-billing-migration-guide";
import { inrBillingMigrationVisual } from "@/lib/blog/editorial-visuals";
import { generateBlogPostMetadata } from "@/lib/blog/metadata";

export const metadata = generateBlogPostMetadata("whatsapp-inr-billing-migration-december-2026");

export default function Page() {
  return <EditorialGuideArticle guide={inrBillingMigrationGuide} visual={inrBillingMigrationVisual} />;
}
