import type { Metadata } from "next";
import { competitor } from "@/lib/content/competitors";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { breadcrumbSchema, comparisonPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStrip } from "@/components/sections/v3/HomeV3";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import {
  VsGA4HeroV3,
  VsGA4GapStatsV3,
  DashboardPatternsV3,
  VsGA4TableV3,
  RunBothV3,
} from "@/components/sections/v3/VsGA4V3Sections";
import { FaqAccordionV3 } from "@/components/sections/v3/FaqAccordionV3";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ComparisonByline } from "@/components/sections/v3/ComparisonByline";
import { ComparisonMethodology } from "@/components/sections/v3/ComparisonMethodology";
import { quotationSchema } from "@/lib/schema";
import Link from "next/link";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const VS_GA4_DATE_MODIFIED = "2026-09-21";

export const metadata: Metadata = {
  title: "Sealmetrics vs Google Analytics 4 — Cookieless, no spin",
  description:
    "Honest comparison. In our experience with clients, 40–60% of traffic rejects cookies, and GA4 never sees it. Sealmetrics is cookieless and EU-hosted.",
  openGraph: {
    title: "Sealmetrics vs Google Analytics 4 — Cookieless, no spin",
    description: "Feature-by-feature comparison. Honest.",
    type: "website",
    images: [ogImage("/vs-ga4/")],
    url: "https://sealmetrics.com/vs-ga4/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics vs Google Analytics 4 — Cookieless, no spin",
    description: "Feature-by-feature comparison. Honest.",
    images: [ogImage("/vs-ga4/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/vs-ga4/",
    languages: getAlternates("/vs-ga4"),
  },
};

const faqs = [
  { q: "Do I have to replace GA4?", a: "No. Most customers run Sealmetrics alongside GA4 — in fact, we recommend it for your first 30 days so you can compare side by side with your own CRM numbers." },
  { q: "Will Sealmetrics connect to Google Ads?", a: "Yes, via BigQuery export and API. For native Google Ads conversion import, you can keep GA4 running alongside — Sealmetrics becomes your source of truth for decisions, GA4 becomes your Google Ads conduit." },
  { q: "Does Sealmetrics use cookies or store anything on the device?", a: "No. No cookies, no localStorage, nothing stored on the device. No persistent identifier is stored: the device hash computed in the browser is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days. Events are aggregated into channel totals. The data is pseudonymised, not anonymous. Whether consent is required depends on your authority and on what you measure; see /gdpr-analytics." },
  { q: "How much does migration cost?", a: "Nothing. There's no migration. Add one script tag to your site and run both tools in parallel. Most teams never fully remove GA4 — they just stop making decisions on it." },
  { q: "Where does the 40–60% consent figure come from?", a: "It is our experience with clients, not a market average, and it is a range: between 40% and 60% of traffic doesn't accept cookies, and of those who do, 40% don't accept on the first pageview. Where a site lands depends on sector, brand strength and traffic mix: a recognised brand whose visitors mostly arrive direct sits near the bottom, a site running mostly cold paid acquisition in a privacy-sensitive market near the top. As a measured single case, on Incapto's Shopify store Sealmetrics recorded 41% more visits and 83% more pageviews than GA4 over 48 days. Run both tools in parallel to find your own number." },
  { q: "Can I use Sealmetrics data in my BigQuery warehouse?", a: "Yes. The BigQuery export is included on every plan, the free Agentic tier among them — no ETL, no sampling. Your warehouse gets daily and hourly traffic, page and landing-page tables plus one row per conversion and microconversion, from the same data as your dashboard. Individual pageviews and sessions are not exported." },
  { q: "What about GA4's free tier? Isn't the price a barrier?", a: "GA4 is free because you are the product — your data trains Google's ad models. Sealmetrics starts at €499/mo annual. For a team spending €20K+/month in paid media, that's a rounding error compared to the cost of misallocated ad spend on incomplete data." },
];

export default function VsGA4Page() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "vs Google Analytics 4" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "vs Google Analytics 4", url: "/vs-ga4" }])} />
      <JsonLd data={comparisonPageSchema({ name: "Sealmetrics vs Google Analytics 4 (GA4)", description: "Honest side-by-side: Sealmetrics versus GA4 on the consent gap in cookie-based analytics (40–60% of traffic rejects cookies, in our experience with clients), cookieless measurement, attribution, AI readiness and decision-grade reliability.", url: "/vs-ga4", competitor: competitor("google-analytics-4"), datePublished: "2026-04-15", dateModified: VS_GA4_DATE_MODIFIED, author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez" }, criteria: ["Cookie-based vs cookieless architecture", "Data sampling thresholds in standard reports", "Last-click attribution on observed events", "Data residency and Schrems II posture", "Pricing for enterprise eCommerce", "What an AI agent can read (API, MCP and BigQuery export)", "Time to first decision-ready report"] })} />
      <JsonLd data={quotationSchema({
        text: "The data Sealmetrics delivers is agnostic, unbiased and neutral. There's no black box.",
        spokenBy: "Toni Andújar",
        spokenByRole: "Digital & Direct Sales Director, Palladium Hotel Group",
        url: "/vs-ga4",
      })} />

      <VsGA4HeroV3 locale="en" />
      <div className="-mt-12 mb-2 mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <ComparisonByline dateModified={VS_GA4_DATE_MODIFIED} locale="en" />
      </div>
      <TldrBlock
        answer={
          <>GA4 is Google&rsquo;s free analytics product, hosted in the United States, that requires a cookie consent banner across the EU and uses statistical modelling for unconsented traffic. Sealmetrics is an EU-hosted cookieless analytics platform that measures inbound traffic without cookies or anything stored on the device and attributes each conversion last-click on observed events. The substantive difference is the consent gap: GA4 doesn&rsquo;t see the visitors who reject consent, and ad blockers and Safari&rsquo;s Intelligent Tracking Prevention remove more. How much depends on the site — on <strong>Incapto&rsquo;s Shopify store Sealmetrics recorded 41% more visits than GA4</strong> over 48 days. Most teams run both for 30 days side-by-side, compare against their CRM, then keep GA4 as a Google Ads conversion conduit while making revenue and budget decisions on Sealmetrics. Pricing starts at €499/month annually.</>
        }
        bullets={[
          <>GA4: consent-gated, sampled, US-hosted, Google-owned — best for Google Ads conduit.</>,
          <>Sealmetrics: cookieless, unsampled, visitor data hosted and processed in the EU — best for revenue decisions.</>,
          <>No migration required — drop the pixel alongside GA4 and compare your own numbers.</>,
        ]}
      />
      <LogosStrip />
      <VsGA4GapStatsV3 locale="en" />
      <DashboardPatternsV3 locale="en" />
      <VsGA4TableV3 locale="en" />
      <RunBothV3 locale="en" />
      <section className="bg-paper-white border-t border-line-light py-12">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <QuickAnswer>
            <p>
              Sealmetrics vs Google Analytics 4 (GA4): GA4 is Google&rsquo;s free analytics platform — US-hosted, cookie-based, sampled at scale, and dependent on a cookie consent banner across the EU. Sealmetrics is an EU-hosted cookieless analytics platform that measures inbound traffic without cookies and attributes each conversion last-click on observed events, from &euro;499/month billed annually.
            </p>
            <p>
              For European eCommerce the gap is structural: GA4 does not see visitors who reject consent — in our experience with clients, between 40% and 60% of traffic doesn&rsquo;t accept cookies — and reconstructs part of that gap with statistical modelling, while Safari&rsquo;s ITP and ad blockers erode more. Sealmetrics measures with a lightweight first-party pixel — no cookies, no sampling, visitor data hosted and processed in the EU — and you can check the revenue in its reports against Shopify. Most teams run both side by side for 30 days, reconcile against their CRM, then move revenue decisions to Sealmetrics while keeping GA4 as a Google Ads conduit.
            </p>
          </QuickAnswer>
          <p className="mt-6 text-small leading-[1.65] text-ink">
            Comparing more than two tools? See{" "}
            <Link href="/alternatives/google-analytics" className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors">Google Analytics alternatives</Link>:
            nine options compared for EU teams, with each vendor&rsquo;s facts dated.
          </p>
        </div>
      </section>
      <FaqAccordionV3
        locale="en"
        items={faqs}
        titleEn={<>The <em>objections</em>, answered.</>}
        ledeEn="What CMOs and CTOs actually ask before replacing (or complementing) GA4."
      />
      {/* Migration callout — Palladium Hotel Group switched from GA-stack to Sealmetrics */}
      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <span className="font-mono text-label uppercase tracking-[0.14em] text-brand font-semibold">
            Switched from a Google-Analytics stack
          </span>
          <h2 className="text-h3 sm:text-title font-semibold tracking-[-0.02em] text-ink mt-3 mb-6 leading-[1.15]">
            How Palladium Hotel Group recovered <em className="italic-accent">40% of unattributed traffic</em>.
          </h2>
          <blockquote
            className="border-l-[3px] pl-6 py-1 italic"
            style={{ borderColor: "var(--color-quote)", color: "var(--color-ink)" }}
          >
            <p className="text-lede leading-[1.45] tracking-[-0.01em] font-medium">
              &ldquo;The data Sealmetrics delivers is agnostic, unbiased and neutral. There&rsquo;s no black box.&rdquo;
            </p>
            <cite className="block mt-4 not-italic font-mono text-label uppercase tracking-[0.1em] text-muted-light font-semibold">
              Toni Andújar · Digital &amp; Direct Sales Director · Palladium Hotel Group
            </cite>
          </blockquote>
          <p className="mt-6 text-small leading-[1.65] text-ink">
            Palladium ran Sealmetrics alongside their existing GA-tier stack. The audit
            surfaced 40% of inbound traffic with no source/medium attribution, 35% of
            bookings unassigned to a channel in GA4, and a +165% Cost-per-Search
            improvement on Display once the Sealmetrics measurement model drove DV360
            decisions. They kept GA4 as the Google Ads conduit and made revenue
            decisions on Sealmetrics.
          </p>
          <Link
            href="/case-studies/palladium-hotel-group"
            className="inline-flex items-center gap-2 mt-6 text-ink font-semibold no-underline border-b border-line-light-2 pb-px hover:border-ink"
          >
            Read the full Palladium case study →
          </Link>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="en"
        titleEn={<>Run both for 30 days. <em className="italic-accent">Then decide.</em></>}
        titleEs={<>Corre los dos 30 días. <em className="italic-accent">Y entonces decide.</em></>}
        ledeEn="Install Sealmetrics alongside GA4. Compare with your own CRM. If the gap isn't real, you owe us nothing."
        ledeEs="Instala Sealmetrics junto a GA4. Compara con tu propio CRM. Si el gap no es real, no nos debes nada."
      />

      <ComparisonMethodology
        locale="en"
        competitor="Google Analytics 4"
        dateModified={VS_GA4_DATE_MODIFIED}
      />
    </V5Page>
  );
}
