import type { Metadata } from "next";
import { Picture } from "@/components/ui/Picture";
import Link from "next/link";
import { START_LABEL, START_PATH } from "@/lib/start";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { breadcrumbSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStrip } from "@/components/sections/v3/HomeV3";
import { FaqAccordionV3 } from "@/components/sections/v3/FaqAccordionV3";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Modern Web Analytics — Clean, Unmodeled, AI-Agent Ready",
  description:
    "Modern web analytics vs legacy cookie tools: no cookies, no sampling, designed with GDPR in mind (self-assessed), AI-agent ready via MCP.",
  openGraph: {
    title: "Modern Web Analytics — Clean, Unmodeled, AI-Agent Ready",
    description:
      "The end of cookie-based analytics. Clean data, no sampling, AI-ready via MCP. See the gap.",
    type: "website",
    images: [ogImage("/modern-analytics/")],
    url: "https://sealmetrics.com/modern-analytics/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Modern Web Analytics — Clean, Unmodeled, AI-Agent Ready",
    description: "The vanguard of web analytics. No cookies. No sampling. No modeling.",
    images: [ogImage("/modern-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/modern-analytics/",
    languages: getAlternates("/modern-analytics"),
  },
  keywords: [
    "modern web analytics",
    "cookieless analytics",
    "first-party analytics",
    "mcp analytics",
    "unmodeled analytics",
    "no sampling analytics",
    "gdpr analytics",
    "alternative to google analytics",
  ],
};

const faqs = [
  {
    q: "What does \"modern analytics\" mean exactly?",
    a: "Modern analytics is the next generation of web measurement: cookieless by architecture, capturing events server-side with no cookies and nothing stored on the device, never sampling, never modeling missing data, and exposing clean event-level data to humans and AI agents through standards like MCP. Sealmetrics is the production-grade implementation of that approach.",
  },
  {
    q: "How is this different from cookieless tools like Plausible or Fathom?",
    a: "Lightweight cookieless tools focus on privacy and simplicity but stop at page-level metrics. Modern analytics adds full last-click attribution, conversion items with denormalized properties, micro-conversions, content groups, and an MCP server so AI agents can query the warehouse directly. It's the difference between a privacy-friendly counter and a decision-grade analytics warehouse.",
  },
  {
    q: "Why does \"no modeling\" matter?",
    a: "GA4 fills consent-rejected gaps with statistical models. The output looks complete but is a synthetic estimate, not measurement. When you optimize ad spend on modeled data, the algorithm chases ghosts. Modern analytics reports only observed events, so every decision is grounded in observed behavior.",
  },
  {
    q: "What is AI-agent ready?",
    a: "It means an LLM or autonomous agent (Claude, ChatGPT Operator, internal copilots) can connect to the analytics platform through the Model Context Protocol (MCP) and query revenue, conversions, funnels and properties in natural language — without you building dashboards. Sealmetrics ships an MCP server with 40+ tools out of the box.",
  },
  {
    q: "How does this approach handle GDPR and ePrivacy?",
    a: "It is designed with GDPR in mind; this is our self-assessment, not a certification. No cookie, no localStorage, nothing stored on the device. No persistent identifier is stored: the device hash computed in the browser is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days. The data is pseudonymised, not anonymous, and events are aggregated into channel-level totals server-side. Whether consent is required depends on your authority and on what you measure; see /gdpr-analytics.",
  },
  {
    q: "How do I switch from legacy analytics?",
    a: "You don't switch — you add. Drop the Sealmetrics pixel alongside your existing GA4 or Adobe setup, run both for 30 days, compare with your CRM. Most teams keep the legacy tool as a Google Ads conduit and start making decisions on Sealmetrics.",
  },
  {
    q: "Does it scale for enterprise traffic?",
    a: "Yes. The pixel handles billions of events monthly on a horizontally scalable Go service backed by ClickHouse. Customers include Palladium Hotel Group and other multi-property enterprise brands. EU-hosted by default.",
  },
];

const pillars = [
  {
    eyebrow: "No cookies",
    title: "Clean data",
    body: "No cookies and nothing stored on the device. First-party, server-side counting means far less ad-blocker erasure and fewer JavaScript blockers wiping traffic.",
    metric: "40–60%",
    metricLabel: "of traffic doesn't accept cookies in cookie-based tools, in our experience with clients",
  },
  {
    eyebrow: "Source agnostic",
    title: "Channel agnostic",
    body: "Last-click attribution computed on raw events, not on platform-reported conversions. Google Ads, Meta, organic, direct, dark social — all measured the same way, on equal terms.",
    metric: "1 source",
    metricLabel: "of truth, not seven",
  },
  {
    eyebrow: "No modeling",
    title: "Unmodeled",
    body: "We never invent data. No statistical fill-in, no \"modeled conversions\", no behavioral imputation. If we report it, it happened. Auditable down to the event ID.",
    metric: "0 ghosts",
    metricLabel: "in your dashboard",
  },
  {
    eyebrow: "No sampling",
    title: "Full resolution",
    body: "Every event lands in ClickHouse. No card-2 sampling, no \"high cardinality\" thresholds. Query the long tail of SKUs, terms, countries, micro-conversions without truncation.",
    metric: "0%",
    metricLabel: "of queries sampled",
  },
  {
    eyebrow: "AI native",
    title: "AI-agent ready",
    body: "Native Model Context Protocol (MCP) server with 40+ tools. Claude, internal copilots, and AI agents can pull revenue, conversions, funnels and properties in natural language.",
    metric: "40+ tools",
    metricLabel: "via MCP out of the box",
  },
  {
    eyebrow: "Compliance",
    title: "Designed for GDPR",
    body: "No cookies. No localStorage. No persistent identifier. Pseudonymised, not anonymous. Visitor data hosted and processed in the EU. Designed to comply with the GDPR (self-assessed, not certified).",
    metric: "0 cookies",
    metricLabel: "nothing stored on the device",
  },
];

const comparisonRows: Array<{ feature: string; legacy: string; modern: string }> = [
  { feature: "Cookies / persistent identifiers", legacy: "Required", modern: "None" },
  { feature: "Stored on the visitor's device", legacy: "Cookies", modern: "Nothing" },
  { feature: "Cookie acceptance", legacy: "Needed to measure a visit (40–60% of traffic doesn't accept cookies, in our experience with clients)", modern: "Does not rely on cookies" },
  { feature: "Sampling on heavy queries", legacy: "Yes (Card-2 / data thresholds)", modern: "No" },
  { feature: "Modeled / synthetic data", legacy: "Yes, undisclosed share", modern: "Never" },
  { feature: "Attribution model", legacy: "Data-driven (black box)", modern: "Last-click on raw events" },
  { feature: "Conversion items detail", legacy: "Aggregated", modern: "1 row per item, denormalized" },
  { feature: "Custom properties", legacy: "Limited keys, sampled", modern: "Map(String, String), unsampled" },
  { feature: "MCP / AI-agent access", legacy: "No", modern: "Yes — 40+ tools" },
  { feature: "Data residency", legacy: "Mostly US", modern: "EU" },
  { feature: "Pricing model", legacy: "Free (you are the product)", modern: "Transparent, capped" },
];

const useCases = [
  {
    role: "CMO",
    headline: "Decisions on truth, not estimates",
    body: "Stop reallocating budget on modeled conversions. See revenue per channel, last-click, and check it against your store's orders before the quarter closes.",
  },
  {
    role: "eCommerce Manager",
    headline: "Every SKU, every variant, queryable",
    body: "Drill into size, color, price bucket, cart-to-purchase ratio per category — without sampling thresholds hiding the long tail.",
  },
  {
    role: "Sales & Direct Director",
    headline: "Direct-booking pickup curve and OTA shift",
    body: "Track the share of direct vs OTA-coming guests, country mix of high-revenue bookings, and the days-to-check-in distribution.",
  },
  {
    role: "AI builder",
    headline: "Ship a Claude analyst in one afternoon",
    body: "Connect the Sealmetrics MCP server to Claude or your internal copilot and let it answer revenue questions in natural language.",
  },
];

export default function ModernAnalyticsPage() {
  return (
    <V5Page>
      <Breadcrumbs width={1280} items={[{ label: "Modern Web Analytics" }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Modern Web Analytics", url: "/modern-analytics" },
        ])}
      />

      {/* HERO */}
      <section className="bg-paper border-b border-line-light">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] pt-20 pb-20 md:pt-28 pb-20">
          <div className="max-w-mid">
            <span className="eyebrow mb-6 block">Modern web analytics</span>
            <h1
              className="font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              style={{ fontSize: "var(--text-close)" }}
            >
              The end of cookie-based analytics.{" "}
              <em className="italic-accent">
                Clean data is the new standard.
              </em>
            </h1>
            <p className="mt-8 text-lede leading-[1.6] text-muted-light max-w-[68ch]">
              Legacy analytics rely on cookies, sampling, and modeling. Modern analytics
              measure observed events server-side, attribute revenue last-click on raw data, and
              expose it to humans and AI agents through MCP. No cookies, no estimates, no sampling.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 flex-wrap">
              <Link
                href={START_PATH.en}
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
              >
                {START_LABEL.en} →
              </Link>
              <Link
                href="/audit"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper-white"
              >
                Get a free measurement audit
              </Link>
            </div>
            <p className="font-mono text-label text-muted-light uppercase tracking-[0.12em] mt-8">
              30-day parallel run · EU hosted
            </p>
          </div>
        </div>
      </section>

      <TldrBlock
        answer={
          <>
            Modern web analytics measures <strong>traffic in aggregate, without cookies</strong>, never
            samples, never models, and exposes clean event-level data to AI agents via the{" "}
            <strong>Model Context Protocol</strong>. Sealmetrics is that platform — production-grade,
            EU-hosted, and ready for the post-cookie, AI-first era.
          </>
        }
        bullets={[
          <>Legacy cookie-based analytics: blind to visitors who reject consent (in our experience with clients, 40–60% of traffic doesn&rsquo;t accept cookies), modeled gaps, US-hosted.</>,
          <>Modern analytics: cookieless, aggregate measurement, last-click on raw data, EU-hosted, AI-agent ready.</>,
          <>No migration. Run both for 30 days. Decide on your own numbers.</>,
        ]}
      />

      <LogosStrip />

      {/* SIX PILLARS */}
      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-16">
            <span className="eyebrow mb-5 block">What modern means</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Six properties that separate{" "}
              <em className="italic-accent">
                modern from legacy.
              </em>
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Every modern analytics platform should clear all six bars. Most legacy tools clear none.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-card border border-line-light bg-paper p-7 hover:border-line-light-2 transition-colors"
              >
                <span className="font-mono text-label uppercase tracking-[0.14em] font-semibold text-brand">
                  {p.eyebrow}
                </span>
                <h3 className="mt-3 text-h3 font-semibold text-ink leading-[1.2]">
                  {p.title}
                </h3>
                <p className="mt-3 text-small leading-[1.6] text-muted-light">{p.body}</p>
                <div className="mt-6 pt-5 border-t border-line-light">
                  <span className="block text-title font-semibold text-ink leading-none">
                    {p.metric}
                  </span>
                  <span className="font-mono text-label uppercase tracking-[0.1em] text-muted-light mt-2 block">
                    {p.metricLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Side by side</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Legacy cookie-based vs modern analytics.
            </h2>
          </div>
          <div className="overflow-x-auto rounded-card border border-line-light bg-paper-white">
            <table className="w-full text-left">
              <thead className="bg-paper border-b border-line-light">
                <tr>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-muted-light">
                    Property
                  </th>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-muted-light">
                    Legacy cookie-based
                  </th>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-brand">
                    Modern (Sealmetrics)
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`${i !== comparisonRows.length - 1 ? "border-b border-line-light" : ""}`}
                  >
                    <td className="px-6 py-4 text-small text-ink font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-small text-muted-light">{row.legacy}</td>
                    <td className="px-6 py-4 text-small text-ink font-semibold">{row.modern}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* AI AGENTS / MCP */}
      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="eyebrow mb-5 block">AI-agent ready</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Your data, queryable in natural language.
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Sealmetrics ships a native MCP (Model Context Protocol) server with 40+ tools. Connect
              Claude, ChatGPT, or your internal copilot and let it pull revenue, conversions,
              landing-page performance and product properties on demand.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Plug into Claude Desktop, Claude Code, or any MCP-compatible client",
                "40+ read-only tools: overview, channels, conversions, funnels, landing pages, properties",
                "Combine with Google Ads, Meta Ads or Search Console MCPs to join spend and search data with measured revenue",
                "Read-only, limited to the sites the account can open, rate-limited by plan",
              ].map((line) => (
                <li
                  key={line}
                  className="flex gap-3 text-small leading-[1.55] text-muted-light"
                >
                  <span className="text-brand font-bold mt-0.5" aria-hidden>
                    →
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link
                href={START_PATH.en}
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
              >
                {START_LABEL.en} →
              </Link>
              <Link
                href="/docs/web-analytics-prompts/"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper-white"
              >
                Browse 130+ prompts →
              </Link>
            </div>
          </div>
          <div className="rounded-card border border-line-light bg-night p-8 text-white shadow-[0_24px_60px_-24px_rgba(14,14,12,0.5)]">
            <div className="font-mono text-label text-white/50 uppercase tracking-[0.12em] mb-4">
              Claude · MCP · Sealmetrics
            </div>
            <p className="font-mono text-small leading-[1.7] text-white/90">
              <span className="text-acid">{">"}</span> Show me the top 10 landings with bounce
              rate above 70% and more than 500 visits last week.
            </p>
            <div className="my-6 h-px bg-white/10" />
            <p className="text-small leading-[1.7] text-white/80">
              Pulling Sealmetrics for site <code className="text-warn">acme.com</code>… 14 landings
              match. Top 3 by lost entrances: <code className="text-warn">/black-friday-2026</code>,
              <code className="text-warn"> /promo-cyber</code>,{" "}
              <code className="text-warn">/sale-electronics</code>. Likely cause: paid traffic
              mismatch — 78% mobile, slow LCP. Want me to draft fixes?
            </p>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Built for the modern team</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              One platform, many roles.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((u) => (
              <div
                key={u.role}
                className="rounded-card border border-line-light bg-paper-white p-8"
              >
                <span className="font-mono text-label uppercase tracking-[0.14em] font-semibold text-brand">
                  {u.role}
                </span>
                <h3 className="mt-3 text-h3 font-semibold text-ink leading-[1.25]">
                  {u.headline}
                </h3>
                <p className="mt-3 text-small leading-[1.6] text-muted-light">{u.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordionV3
        locale="en"
        items={faqs}
        titleEn={
          <>
            The <em>questions</em> CMOs ask first.
          </>
        }
        ledeEn="Honest answers about modern analytics, AI agents, and what changes when you stop measuring with cookies."
      />

      <FinalCtaSharedV3
        locale="en"
        titleEn={
          <>
            Stop deciding on estimates.{" "}
            <em className="italic-accent">
              Start deciding on truth.
            </em>
          </>
        }
        titleEs={
          <>
            Deja de decidir con estimaciones.{" "}
            <em className="italic-accent">
              Empieza a decidir con la verdad.
            </em>
          </>
        }
        ledeEn="Install Sealmetrics alongside your current analytics. Run both for 30 days. Compare with your own CRM. If the gap isn't real, you owe us nothing."
        ledeEs="Instala Sealmetrics junto a tu analítica actual. Corre los dos 30 días. Compara con tu propio CRM. Si el gap no es real, no nos debes nada."
      />
    </V5Page>
  );
}
