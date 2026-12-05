import { EditorialGuideArticle } from "@/components/blog/EditorialGuideArticle";
import { callingQualityRatingGuide } from "@/lib/blog/calling-quality-rating-guide";
import { callingQualityRatingVisual } from "@/lib/blog/editorial-visuals";
import { generateBlogPostMetadata } from "@/lib/blog/metadata";

export const metadata = generateBlogPostMetadata("whatsapp-calling-quality-rating-november-2026");

export default function Page() {
  return <EditorialGuideArticle guide={callingQualityRatingGuide} visual={callingQualityRatingVisual} />;
}
