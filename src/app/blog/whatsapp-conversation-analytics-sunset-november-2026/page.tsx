import { EditorialGuideArticle } from "@/components/blog/EditorialGuideArticle";
import { conversationAnalyticsSunsetGuide } from "@/lib/blog/conversation-analytics-sunset-guide";
import { conversationAnalyticsSunsetVisual } from "@/lib/blog/editorial-visuals";
import { generateBlogPostMetadata } from "@/lib/blog/metadata";

export const metadata = generateBlogPostMetadata("whatsapp-conversation-analytics-sunset-november-2026");

export default function Page() {
  return <EditorialGuideArticle guide={conversationAnalyticsSunsetGuide} visual={conversationAnalyticsSunsetVisual} />;
}
