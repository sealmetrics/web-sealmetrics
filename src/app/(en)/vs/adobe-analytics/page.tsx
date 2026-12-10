import type { Metadata } from "next";
import { competitor } from "@/lib/content/competitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, comparisonPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStrip } from "@/components/sections/v3/HomeV3";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { VsComparisonV3 } from "@/components/sections/v3/VsComparisonV3";
import { RelatedPagesV3 } from "@/components/sections/v3/RelatedPagesV3";
import { getVsData } from "@/components/sections/v3/VsData";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Sealmetrics vs Adobe Analytics — Enterprise alternative",
  description: "Adobe Analytics runs ~$50K-200K+ a year and requires specialists. Sealmetrics is cookieless, EU-hosted and needs no consultants.",
  openGraph: {
    title: "Sealmetrics vs Adobe Analytics — Enterprise alternative",
    description: "Adobe Analytics runs ~$50K-200K+ a year and requires specialists. Sealmetrics is cookieless, EU-hosted and needs no consultants.",
    type: "website",
    images: [ogImage("/vs/adobe-analytics/")],
    url: "https://sealmetrics.com/vs/adobe-analytics/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics vs Adobe Analytics — Enterprise alternative",
    description: "Adobe Analytics runs ~$50K-200K+ a year and requires specialists. Sealmetrics is cookieless, EU-hosted and needs no consultants.",
    images: [ogImage("/vs/adobe-analytics/")],
  },
  alternates: { canonical: "https://sealmetrics.com/vs/adobe-analytics/", languages: getAlternates("/vs/adobe-analytics") },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={1100} items={[{ label: "vs Adobe Analytics" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "vs Adobe Analytics", url: "/vs/adobe-analytics" }])} />
      <JsonLd data={comparisonPageSchema({
        name: "Sealmetrics vs Adobe Analytics",
        description: "Side-by-side comparison: Sealmetrics enterprise analytics versus Adobe Analytics on the consent gap in cookie-based tracking, EU data residency, pricing and implementation time.",
        url: "/vs/adobe-analytics",
        competitor: competitor("adobe-analytics"),
        datePublished: "2026-04-15",
        dateModified: "2026-09-21",
        author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez" },
        criteria: [
          "Annual licence cost and implementation fees",
          "Time to first decision-ready report",
          "Required specialist headcount",
          "Cookie-based AppMeasurement architecture",
          "What an AI agent can read (API and MCP)",
          "BigQuery export inclusion",
        ],
      })} />
      <VsComparisonV3
        data={getVsData("adobe-analytics", "en")}
        dateModified="2026-09-21"
        beforeFaq={
          <section className="bg-paper-white border-t border-line-light py-12">
            <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
              <QuickAnswer>
                <p>
                  Sealmetrics vs Adobe Analytics: Adobe Analytics is an enterprise analytics suite on unpublished annual contracts that run from roughly $50,000/year for Select to $200,000+ for Ultimate, with a heavy implementation, US/hybrid hosting and a cookie consent banner across the EU. Sealmetrics is an EU-hosted cookieless analytics platform that measures inbound traffic without cookies and attributes each conversion last-click on observed events — from &euro;499/month billed annually, no annual commit.
                </p>
                <p>
                  For EU eCommerce the difference is the consent gap and data residency. Adobe still does not see visitors who reject consent — in our experience with clients, between 40% and 60% of traffic doesn&rsquo;t accept cookies — and carries Schrems II overhead through US data flows, on top of months of implementation. Sealmetrics installs with one pixel, runs side by side from day one, and its EU-only infrastructure with no non-EU sub-processors on visitor data means visitor data is hosted and processed in the EU. Teams keep Adobe for deep custom analysis where they need it and use Sealmetrics as the board-ready revenue number.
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
        { href: "/vs/ga360", title: "vs Google Analytics 360", desc: "Enterprise data without the six-figure invoice." },
        { href: "/vs/piwik-pro", title: "vs Piwik PRO", desc: "EU hosting, cookieless measurement." },
        { href: "/alternatives/adobe-analytics", title: "Adobe Analytics alternatives", desc: "The wider field, before you renew." }
      ]}
      />
      <LogosStrip />
    </V5Page>
  );
}
