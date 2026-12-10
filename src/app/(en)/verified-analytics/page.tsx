import { CategoryArticle } from "@/components/ui/CategoryArticle";
import { verifiedAnalytics, categoryMetadata, PUBLISHED, MODIFIED, DEFINITION } from "@/lib/content/verified-analytics";

const page = verifiedAnalytics.en;

export const metadata = categoryMetadata({
  locale: "en",
  url: page.url,
  enPath: "/verified-analytics",
  title: 'Verified analytics for AI agents: definition and criteria',
  description: page.description,
  social: 'Verified analytics for AI agents: web data measured, not modeled, with published definitions and limits, checkable against your own orders.',
});

export default function VerifiedAnalyticsPage() {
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
