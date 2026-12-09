import { GlossaryArticle } from "@/components/ui/CategoryArticle";
import { definedTermSchema } from "@/lib/schema";
import { glossary, categoryMetadata } from "@/lib/content/verified-analytics";

const g = glossary.verified.en;
const URL = "/glossary/verified-analytics";

export const metadata = categoryMetadata({
  locale: "en",
  url: URL,
  enPath: "/glossary/verified-analytics",
  title: 'What Is Verified Analytics? — Sealmetrics Glossary',
  description: 'Verified analytics for AI agents is web data measured, not modeled, with published definitions and limits, that an agent can check against your orders.',
  social: 'Web analytics data measured, not modeled, that an agent can check against your own orders. Not an audit or a certification.',
});

export default function VerifiedAnalyticsGlossaryPage() {
  return (
    <GlossaryArticle
      locale="en"
      slug="verified-analytics"
      term={'Verified Analytics'}
      h1={g.h1}
      definition={g.definition}
      sections={g.sections}
      learnMore={g.learn}
      updated={g.updated}
      quick={g.quick}
      cta={g.cta}
      crumbs={[{ label: "Glossary", href: "/glossary" }, { label: 'Verified Analytics' }]}
      crumbSchema={[{ name: "Glossary", url: "/glossary" }, { name: 'Verified Analytics', url: URL }]}
      definedTermSchema={definedTermSchema({
        name: 'Verified Analytics',
        description: g.definition,
        url: URL,
        related: [{ name: 'Cookieless Analytics', url: "/glossary/cookieless-analytics" }],
      })}
    />
  );
}
