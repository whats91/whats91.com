import { EditorialGuideArticle } from "@/components/blog/EditorialGuideArticle";
import { qualityBasedCallingGuide } from "@/lib/blog/quality-based-calling-guide";
import { qualityBasedCallingVisual } from "@/lib/blog/editorial-visuals";
import { generateBlogPostMetadata } from "@/lib/blog/metadata";

export const metadata = generateBlogPostMetadata("whatsapp-quality-based-business-calling-november-2026");

export default function Page() {
  return <EditorialGuideArticle guide={qualityBasedCallingGuide} visual={qualityBasedCallingVisual} />;
}
