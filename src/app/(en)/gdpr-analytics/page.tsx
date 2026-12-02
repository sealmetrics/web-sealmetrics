import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema, howToSchema, itemListSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { ProblemLandingSignal } from "@/components/v4/ProblemLandingSignal";
import { GDPR_ANALYTICS_MODIFIED, GDPR_ANALYTICS_PUBLISHED, gdprAnalyticsEn as content } from "@/lib/content/problem-landings/gdpr-analytics";
import "@/components/v4/problem-landing-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const URL = "/gdpr-analytics";
const TITLE = "GDPR Analytics Without Cookies: Evidence for Your DPO";
const DESCRIPTION =
  "Analytics built to comply with the GDPR: nothing on the device, no data that identifies anyone, EU-hosted. DPA, checklist and CNIL, DSK, AEPD analyses.";
const SOCIAL =
  "A banner or a badge will not survive a DPO review. What Sealmetrics collects, where it goes, for how long, and how it reads against each regulator.";

export const metadata: Metadata = {
  // Literal on purpose: generate-og-images.mjs reads the card title from it.
  title: "GDPR Analytics Without Cookies: Evidence for Your DPO",
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SOCIAL,
    type: "website",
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
    languages: getAlternates("/gdpr-analytics"),
  },
};

export default function GdprAnalyticsHub() {
  return (
    <V5Page>
      <JsonLd data={breadcrumbSchema([{ name: "GDPR analytics", url: URL }])} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: TITLE })} />
      <JsonLd
        data={itemListSchema({
          name: "GDPR analytics, regulator by regulator",
          description: "Analyses of how Sealmetrics is built against the published criteria of the CNIL, the DSK, the AEPD and the UK ICO.",
          url: URL,
          items: content.roles.items.map((item) => ({ name: item.link.label, url: `https://sealmetrics.com${item.link.href}` })),
        })}
      />
      <JsonLd
        data={articleSchema({
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: GDPR_ANALYTICS_PUBLISHED,
          dateModified: GDPR_ANALYTICS_MODIFIED,
          url: URL,
          category: "Compliance",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={faqPageSchema(content.faq, URL)} />
      <JsonLd data={howToSchema({ name: content.method.howToName, description: content.method.howToDescription, url: URL, steps: content.method.steps })} />
      <ProblemLandingSignal content={content} />
    </V5Page>
  );
}
