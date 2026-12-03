import type { Metadata } from "next";
import { BrandMonitoringSignal, brandMonitoringFaq } from "@/components/v4/BrandMonitoringSignal";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, faqPageSchema, servicePageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";
import "@/components/v4/brand-monitoring-signal.css";
import { V5Page } from "@/components/v5";

const description =
  "Free report: nineteen AI models, among them ChatGPT's GPT-6, Claude, Gemini and Perplexity, answer six questions about your company. Read every answer.";
const url = "https://sealmetrics.com/ai-brand-monitoring/";

// The title is written out here rather than referenced from a constant because
// `scripts/generate-og-images.mjs` reads it out of this file with a regex to name the
// social card. A `title,` shorthand builds fine and silently ships the generic card.
export const metadata: Metadata = {
  title: "AI Brand Monitoring — What AI Models Say About You",
  description,
  openGraph: {
    title: "AI Brand Monitoring — What AI Models Say About You",
    description,
    type: "website",
    images: [ogImage("/ai-brand-monitoring/")],
    url,
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "AI Brand Monitoring — What AI Models Say About You",
    description,
    images: [ogImage("/ai-brand-monitoring/")],
  },
  alternates: { canonical: url, languages: getAlternates("/ai-brand-monitoring") },
};

export default function AiBrandMonitoringPage() {
  return (
    <V5Page>
      <JsonLd data={breadcrumbSchema([{ name: "AI brand monitoring", url: "/ai-brand-monitoring" }])} />
      <JsonLd
        data={servicePageSchema({
          name: "AI brand monitoring report",
          description:
            "A free report that asks nineteen AI models, including GPT-6 Sol, GPT-6 Astra, Claude Opus 5.5, Claude Sonnet 5, Gemini 3.8 Flash and Perplexity Sonar, six fixed questions about a company, without web search except for Perplexity, and returns every answer verbatim with the factual errors marked.",
          url: "/ai-brand-monitoring",
          audience: "Marketing and communications teams",
        })}
      />
      <JsonLd data={faqPageSchema(brandMonitoringFaq.en.map((item) => ({ ...item })), "/ai-brand-monitoring")} />
      <BrandMonitoringSignal locale="en" />
    </V5Page>
  );
}
