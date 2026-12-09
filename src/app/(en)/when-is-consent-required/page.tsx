import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { WhyNoConsentSignal } from "@/components/v4/WhyNoConsentSignal";
import { WHY_NO_CONSENT_MODIFIED, WHY_NO_CONSENT_PUBLISHED, whyNoConsentEn as content } from "@/lib/content/when-is-consent-required";
import "@/components/v4/why-no-consent-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const URL = "/when-is-consent-required";
const TITLE = "Consent Rules and Analytics: How Sealmetrics Is Built";
const DESCRIPTION =
  "How Sealmetrics measures: cookieless, nothing stored on the device, no stored persistent identifier, aggregate reports. Consent rules vary by country.";
const SOCIAL =
  "Cookieless, nothing stored on the device, no stored persistent identifier (re-keyed daily). What the CNIL and the AEPD say about audience measurement, and what changes by country.";

export const metadata: Metadata = {
  // Literal on purpose: generate-og-images.mjs reads the card title from it.
  title: "Consent Rules and Analytics: How Sealmetrics Is Built",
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
    languages: getAlternates(URL),
  },
};

export default function WhyNoConsentPage() {
  return (
    <V5Page>
      <JsonLd data={breadcrumbSchema([{ name: "Consent and Sealmetrics", url: URL }])} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: TITLE })} />
      <JsonLd
        data={articleSchema({
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: WHY_NO_CONSENT_PUBLISHED,
          dateModified: WHY_NO_CONSENT_MODIFIED,
          url: URL,
          category: "Compliance",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={faqPageSchema(content.faq, URL)} />
      <WhyNoConsentSignal content={content} />
    </V5Page>
  );
}
