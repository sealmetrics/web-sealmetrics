import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { hub, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = hub.en;

export const metadata = categoryMetadata({
  locale: "en",
  url: page.url,
  enPath: "/ai-agents",
  title: 'Verified analytics for AI agents | Sealmetrics',
  description: page.description,
  social: 'Measured, not modeled data for AI agents, checkable against your orders. Six pillars, one real case, and where Sealmetrics is not the right tool.',
});

export default function AiAgentsHubPage() {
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
