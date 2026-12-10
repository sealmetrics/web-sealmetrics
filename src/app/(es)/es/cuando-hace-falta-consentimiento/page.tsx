import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { WhyNoConsentSignal } from "@/components/v4/WhyNoConsentSignal";
import { WHY_NO_CONSENT_MODIFIED, WHY_NO_CONSENT_PUBLISHED, whyNoConsentEs as content } from "@/lib/content/when-is-consent-required";
import "@/components/v4/why-no-consent-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const URL = "/es/cuando-hace-falta-consentimiento";
const TITLE = "La norma de consentimiento y cómo está hecho Sealmetrics";
const DESCRIPTION =
  "Sin cookies, nada en el dispositivo e informes agregados. Si hace falta consentimiento depende de tu autoridad y de lo que midas.";
const SOCIAL =
  "La ley no prohíbe medir. Condiciona a tu permiso guardar o leer en el dispositivo, con una excepción sujeta a condiciones para la audiencia del propio sitio.";

export const metadata: Metadata = {
  // Literal on purpose: generate-og-images.mjs reads the card title from it.
  title: "La norma de consentimiento y cómo está hecho Sealmetrics",
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SOCIAL,
    type: "website",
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
    languages: getAlternatesEs("/cuando-hace-falta-consentimiento"),
  },
};

export default function PorQueSinConsentimientoPage() {
  return (
    <V5Page>
      <JsonLd data={breadcrumbSchema([{ name: "Sealmetrics y el consentimiento", url: URL }])} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: TITLE })} />
      <JsonLd
        data={articleSchema({
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: WHY_NO_CONSENT_PUBLISHED,
          dateModified: WHY_NO_CONSENT_MODIFIED,
          url: URL,
          category: "Compliance",
          author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={faqPageSchema(content.faq, URL)} />
      <WhyNoConsentSignal content={content} />
    </V5Page>
  );
}
