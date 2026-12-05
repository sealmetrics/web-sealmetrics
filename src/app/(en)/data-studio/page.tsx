import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema, howToSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { ProblemLandingSignal } from "@/components/v4/ProblemLandingSignal";
import { DATA_STUDIO_PUBLISHED, dataStudioEn as content } from "@/lib/content/problem-landings/data-studio";
import "@/components/v4/problem-landing-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

// Was a redirect stub to the one-click report until 15 Sep 2026. The short link
// is still used in emails and docs, so the page's primary CTA is that same URL
// (DATA_STUDIO_REPORT_URL, src/lib/content/data-studio.ts).
const URL = "/data-studio";
const TITLE = "Data Studio Report Template and Connector — Sealmetrics";
const DESCRIPTION =
  "A ready Data Studio report on Sealmetrics data: seven report types, one-click copy, connector setup with a read-only API key, and its limits.";
const SOCIAL =
  "A Data Studio report on GA4 shows only the visitors who accepted the banner. Copy the Sealmetrics template and report on cookieless, aggregate data.";

export const metadata: Metadata = {
  // Literal on purpose: generate-og-images.mjs reads the card title from it.
  title: "Data Studio Report Template and Connector — Sealmetrics",
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SOCIAL,
    type: "article",
    images: [ogImage(`${URL}/`)],
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: TITLE,
    description: SOCIAL,
    images: [ogImage(`${URL}/`)],
  },
  alternates: {
    canonical: `https://sealmetrics.com${URL}/`,
    languages: getAlternates("/data-studio"),
  },
};

export default function DataStudioPage() {
  return (
    <V5Page>
      <JsonLd data={breadcrumbSchema([{ name: "Integrations", url: "/integrations" }, { name: "Data Studio", url: URL }])} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: TITLE })} />
      <JsonLd
        data={articleSchema({
          headline: "The Sealmetrics report for Data Studio: template, connector, setup and limits",
          description: DESCRIPTION,
          datePublished: DATA_STUDIO_PUBLISHED,
          dateModified: DATA_STUDIO_PUBLISHED,
          url: URL,
          category: "Integration",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={faqPageSchema(content.faq, URL)} />
      <JsonLd data={howToSchema({ name: content.method.howToName, description: content.method.howToDescription, url: URL, steps: content.method.steps })} />
      <ProblemLandingSignal content={content} />
    </V5Page>
  );
}
