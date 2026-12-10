import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { pillar3, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = pillar3.en;

export const metadata = categoryMetadata({
  locale: "en",
  url: page.url,
  enPath: "/ai-agents/clear-semantics",
  title: 'Data that explains itself: definitions an agent can read',
  description: page.description,
  social: 'Each figure should carry its definition, its attribution rule and its limit. What Sealmetrics publishes and how an AI agent reads it through the read-only MCP server.',
});

export default function ClearSemanticsPage() {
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
