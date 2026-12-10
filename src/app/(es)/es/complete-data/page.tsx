import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema, howToSchema, quotationSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { ProblemLandingSignal } from "@/components/v4/ProblemLandingSignal";
import { COMPLETE_DATA_MODIFIED, completeDataEs as content } from "@/lib/content/problem-landings/complete-data";
import "@/components/v4/problem-landing-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

/** The Spanish pillar was published a day after the English one. */
const PUBLISHED_ES = "2026-05-29";
const URL = "/es/complete-data";
const TITLE = "Medido, no modelado — cuando GA4 no refleja la realidad";
const DESCRIPTION =
  "GA4 pierde una parte grande y desigual del tráfico europeo. Lo que mostró una tienda Shopify medida 48 días, por qué ocurre y cómo medir tu brecha.";
const SOCIAL =
  "En una tienda Shopify medida en paralelo durante 48 días, Sealmetrics registró un 41% más de visitas que GA4. Por qué ocurre, qué cuesta y cómo medir la tuya.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SOCIAL,
    type: "article",
    images: [ogImage(`${URL}/`)],
    locale: "es_ES",
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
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
    languages: getAlternatesEs("/complete-data"),
  },
};

export default function CompleteDataPillarEs() {
  return (
    <V5Page>
      <JsonLd data={breadcrumbSchema([{ name: "Datos medidos", url: URL }])} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: TITLE })} />
      <JsonLd
        data={articleSchema({
          headline: "GA4 no te enseña lo que pasó de verdad: datos medidos, no modelados",
          description: DESCRIPTION,
          datePublished: PUBLISHED_ES,
          dateModified: COMPLETE_DATA_MODIFIED,
          url: URL,
          category: "Strategy",
          author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={faqPageSchema(content.faq, URL)} />
      <JsonLd data={howToSchema({ name: content.method.howToName, description: content.method.howToDescription, url: URL, steps: content.method.steps })} />
      {content.proof.quote && <JsonLd data={quotationSchema({ text: content.proof.quote.text, spokenBy: content.proof.quote.person, spokenByRole: content.proof.quote.role, url: URL })} />}
      <ProblemLandingSignal content={content} />
    </V5Page>
  );
}
