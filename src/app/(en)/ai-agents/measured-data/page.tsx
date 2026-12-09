import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { pillar1, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = pillar1.en;

export const metadata = categoryMetadata({
  locale: "en",
  url: page.url,
  enPath: "/ai-agents/measured-data",
  title: 'Measured, not modeled: analytics data an AI agent can trust | Sealmetrics',
  description: page.description,
  social: 'What happens when an AI agent decides with modeled data, how measured data differs, one real store and how to check the figures against your orders.',
});

export default function MeasuredDataPage() {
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
