import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema, howToSchema, quotationSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { ProblemLandingSignal } from "@/components/v4/ProblemLandingSignal";
import { REVENUE_ATTRIBUTION_MODIFIED, revenueAttributionEs as content } from "@/lib/content/problem-landings/revenue-attribution";
import "@/components/v4/problem-landing-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

/** The Spanish page is new; the English one was published on 2026-05-29. */
const PUBLISHED_ES = "2026-09-14";
const URL = "/es/use-cases/revenue-attribution";
const TITLE = "Atribución de ingresos sin cookies: qué campañas venden";
const DESCRIPTION =
  "Qué canal, campaña y creatividad vendieron, con atribución last-click sin cookies. Cómo funciona, cómo configurarlo, sus límites y casos medidos.";
const SOCIAL =
  "Las plataformas evalúan sus propios anuncios. Atribuye ingresos a canal, campaña y creatividad con una medición agregada y sin cookies.";

export const metadata: Metadata = {
  // Literal on purpose: generate-og-images.mjs reads the card title from it.
  title: "Atribución de ingresos sin cookies: qué campañas venden",
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SOCIAL,
    type: "article",
    images: [ogImage(`${URL}/`)],
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
    locale: "es_ES",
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
    languages: getAlternatesEs("/use-cases/revenue-attribution"),
  },
};

export default function RevenueAttributionPageEs() {
  return (
    <V5Page>
      <JsonLd data={breadcrumbSchema([{ name: "Atribución de ingresos", url: URL }])} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: TITLE })} />
      <JsonLd
        data={articleSchema({
          headline: "Qué campañas venden: atribución de ingresos sin cookies",
          description: DESCRIPTION,
          datePublished: PUBLISHED_ES,
          dateModified: REVENUE_ATTRIBUTION_MODIFIED,
          url: URL,
          category: "Attribution",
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
