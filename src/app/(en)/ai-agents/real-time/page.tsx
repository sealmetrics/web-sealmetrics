import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { pillar2, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = pillar2.en;

export const metadata = categoryMetadata({
  locale: "en",
  url: page.url,
  enPath: "/ai-agents/real-time",
  title: 'Real-time data your agent can act on | Sealmetrics',
  description: page.description,
  social: 'Reports, the API and the hosted MCP server read hits as they are processed. What that means for an AI agent, and how to check how fresh your data is.',
});

export default function RealTimePage() {
  return (
    <CategoryArticle
      {...page}
      locale="en"
      dates={{ datePublished: PUBLISHED, dateModified: MODIFIED }}
      about={{
        name: "Verified analytics for AI agents",
        description: DEFINITION.en,
        url: "/glossary/verified-analytics",
      }}
    />
  );
}
