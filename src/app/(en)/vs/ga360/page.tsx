import type { Metadata } from "next";
import { competitor } from "@/lib/content/competitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { breadcrumbSchema, comparisonPageSchema, quotationSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStrip } from "@/components/sections/v3/HomeV3";
import { VsComparisonV3 } from "@/components/sections/v3/VsComparisonV3";
import { RelatedPagesV3 } from "@/components/sections/v3/RelatedPagesV3";
import { getVsData } from "@/components/sections/v3/VsData";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Sealmetrics vs GA360 — Enterprise data for less",
  description: "GA360 is quote-based from ~$50K/year and still misses visitors who reject consent. Sealmetrics is cookieless and EU-hosted, from €499/mo, billed annually.",
  openGraph: {
    title: "Sealmetrics vs GA360 — Enterprise data for less",
    description: "GA360 is quote-based from ~$50K/year and still misses visitors who reject consent. Sealmetrics is cookieless and EU-hosted, from €499/mo, billed annually.",
    type: "website",
    images: [ogImage("/vs/ga360/")],
    url: "https://sealmetrics.com/vs/ga360/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics vs GA360 — Enterprise data for less",
    description: "GA360 is quote-based from ~$50K/year and still misses visitors who reject consent. Sealmetrics is cookieless and EU-hosted, from €499/mo, billed annually.",
    images: [ogImage("/vs/ga360/")],
  },
  alternates: { canonical: "https://sealmetrics.com/vs/ga360/", languages: getAlternates("/vs/ga360") },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={1100} items={[{ label: "vs GA360" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "vs GA360", url: "/vs/ga360" }])} />
      <JsonLd data={comparisonPageSchema({
        name: "Sealmetrics vs Google Analytics 360",
        description: "Side-by-side comparison: Sealmetrics enterprise analytics versus Google Analytics 360 (GA360) on the consent gap in cookie-based tracking, EU data residency, pricing and AI readiness.",
        url: "/vs/ga360",
        competitor: competitor("ga360"),
        datePublished: "2026-04-15",
        dateModified: "2026-09-21",
        author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez" },
        criteria: [
          "Annual cost and contract length",
          "Data residency and Schrems II posture",
          "BigQuery export sampling thresholds",
          "Implementation time and required specialists",
          "What an AI agent can read (API and MCP)",
          "Real-time reporting latency",
        ],
      })} />
      <JsonLd data={quotationSchema({
        text: "The data Sealmetrics delivers is agnostic, unbiased and neutral. There's no black box.",
        spokenBy: "Toni Andújar",
        spokenByRole: "Digital & Direct Sales Director, Palladium Hotel Group",
        url: "/vs/ga360",
      })} />
      <VsComparisonV3
        data={getVsData("ga360", "en")}
        dateModified="2026-09-21"
        beforeFaq={
          <section className="bg-paper-white border-t border-line-light py-12">
            <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
              <QuickAnswer>
                <p>
                  Google Analytics 360 (GA360) is the enterprise tier of Google Analytics. It is quote-based and scales with event volume — entry contracts start around $50,000/year and mid-market properties commonly land between $100,000 and $175,000 — on annual contracts, hosted in the United States, and requiring a cookie consent banner across the EU. Sealmetrics is an EU-hosted cookieless analytics platform that measures inbound traffic without cookies, attributes last-click on observed events, and starts at €499/month billed annually, or €599/month with no annual commitment.
                </p>
                <p>
                  The architectural differences matter for EU eCommerce: GA360 still does not see visitors who reject consent — in our experience with clients, between 40% and 60% of traffic doesn&rsquo;t accept cookies (Consent Mode v2 reconstructs the gap with statistical modelling, not measurement), and US hosting requires Schrems II SCCs with quarterly DPIA review. With Sealmetrics, analytics data is hosted and processed only in the EU, so visitor data is not transferred outside the EU. Customers typically run both for 30 days, reconcile against their CRM, and migrate revenue decisions to Sealmetrics while keeping GA360 as a Google Ads conduit.
                </p>
              </QuickAnswer>
            </div>
          </section>
        }
      />

      <RelatedPagesV3
        locale="en"
        eyebrow="Other comparisons"
        titleEn="See every Sealmetrics comparison"
        titleEs="Ver cada comparativa de Sealmetrics"
        pages={[
        { href: "/vs-ga4", title: "vs Google Analytics 4", desc: "The free default — and its EU blind spot." },
        { href: "/vs/adobe-analytics", title: "vs Adobe Analytics", desc: "Enterprise power, zero overhead." },
        { href: "/vs/piwik-pro", title: "vs Piwik PRO", desc: "EU hosting, cookieless measurement." }
      ]}
      />
      <LogosStrip />
    </V5Page>
  );
}
