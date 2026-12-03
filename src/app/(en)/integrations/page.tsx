import type { Metadata } from "next";
import { SignalAnswer } from "@/components/v4/SignalAnswer";
import "@/components/v4/signal-answer.css";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";

const faqs = [
  {
    question: "Does Sealmetrics connect to Google Ads for conversion import?",
    answer: "Sealmetrics tracks Google Ads campaigns end-to-end via UTM parameters and click IDs and reports ROAS on them. It does not push audiences back to Google Ads for automated bidding — that needs GA4 with consented users. Most teams keep GA4 as the Ads conduit and use Sealmetrics as the source of truth for decisions.",
  },
  {
    question: "Which eCommerce CMS does Sealmetrics work with?",
    answer: "WooCommerce, Magento 2, PrestaShop, OpenCart and Shopify have native modules. WordPress, Drupal, Joomla, Webflow, Wix, Squarespace, Next.js, React and Nuxt have documented integrations. Any other CMS works with the standard JavaScript tag or GTM.",
  },
  {
    question: "Can I export data to BigQuery or another warehouse?",
    answer: "BigQuery has a native connector included on every plan, the free Agentic tier among them — full resolution, no ETL, no sampling, no thresholds. For Snowflake, Databricks, Redshift or any other destination, pull the same full-resolution data through the REST API and load it yourself.",
  },
  {
    question: "What is the MCP server?",
    answer: "Sealmetrics ships a native Model Context Protocol server. AI agents (Claude, ChatGPT, custom LLMs) can query your analytics data in natural language, enabling AI-native reporting and forecasting workflows.",
  },
  {
    question: "Are there webhooks for real-time events?",
    answer: "Yes, from the Scale plan up. Webhooks fire on conversions, micro-conversions and LENS alerts so you can pipe signals into ops tools, Slack or your own automations.",
  },
];
import { getAlternates } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Integrations — Sealmetrics",
  description: "Native modules for eCommerce, CMS, frameworks and tag managers. BigQuery connector, MCP server for AI agents, webhooks and full REST API.",
  openGraph: {
    title: "Integrations — Sealmetrics",
    description: "Native modules for eCommerce, CMS, frameworks and tag managers. BigQuery connector, MCP server for AI agents and full REST API.",
    type: "website",
    images: [ogImage("/integrations/")],
    url: "https://sealmetrics.com/integrations/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Integrations — Sealmetrics",
    description: "25+ native integrations: ad platforms, eCommerce CMSs, data warehouses, BI tools, CRMs. Plus MCP server for AI agents and full REST API.",
    images: [ogImage("/integrations/")],
  },
  alternates: { canonical: "https://sealmetrics.com/integrations/", languages: getAlternates("/integrations") },
};

const groups = [
  { title: "eCommerce", items: ["Shopify", "WooCommerce", "Magento 2", "PrestaShop", "OpenCart"] },
  { title: "CMS", items: ["WordPress", "Drupal", "Joomla"] },
  { title: "Website builders", items: ["Webflow", "Wix", "Squarespace"] },
  { title: "Frameworks", items: ["Next.js", "React", "Nuxt 3"] },
  { title: "Tag management", items: ["Google Tag Manager", "GTM container template", "GTM tag template"] },
  { title: "Ad platforms (via UTMs)", items: ["Google Ads", "Meta Ads"] },
  { title: "Data & AI", items: ["BigQuery connector", "Data Studio", "MCP server", "Claude & Codex agentic package", "REST API", "Webhooks"] },
];

// Items with their own page link to it; the rest stay plain.
const itemLinks: Record<string, string> = {
  "Shopify": "/platforms/shopify",
  "WooCommerce": "/platforms/woocommerce",
  "Magento 2": "/platforms/magento",
  "PrestaShop": "/platforms/prestashop",
  "OpenCart": "/platforms/opencart",
  "BigQuery connector": "/integrations/bigquery",
  "Data Studio": "/data-studio",
  "Google Ads": "/integrations/google-ads",
  "Meta Ads": "/integrations/meta-ads",
  "MCP server": "/docs/mcp",
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Integrations" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Integrations", url: "/integrations" }])} />

      <section className="relative overflow-hidden bg-v5-paper pt-28 md:pt-32 pb-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>Native integrations</span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            Plug into <em>the stack you already run.</em>
          </h1>
          <p className="text-v5-muted-light mt-8 mx-auto max-w-[62ch] leading-[1.55]" style={{ fontSize: "clamp(17px, 1.4vw, 20px)" }}>
            Native modules for eCommerce, CMS, website builders, frameworks and tag managers. Plus a BigQuery connector, webhooks, a full REST API and an MCP server for AI agents.
          </p>
          <SignalAnswer>
            Sealmetrics integrates in two directions: into the site that produces
            the events, and into the tools that consume them. On the collection
            side there are native modules for Shopify, WooCommerce, Magento 2,
            PrestaShop and OpenCart, for WordPress, Drupal and Joomla, for
            Webflow, Wix and Squarespace, and for Next.js, React and Nuxt — plus
            Google Tag Manager container and tag templates for teams that deploy
            everything through GTM. Any framework not on that list works from a
            single script tag. On the consumption side the same aggregate data
            leaves through a REST API, webhooks, a{" "}
            <Link href="/integrations/bigquery" className="text-v5-ink no-underline border-b border-v5-line-light-2 hover:border-v5-ink">BigQuery connector</Link>,{" "}
            <Link href="/data-studio" className="text-v5-ink no-underline border-b border-v5-line-light-2 hover:border-v5-ink">Data Studio</Link>, and an MCP server that lets Claude, ChatGPT, Cursor or Codex
            query it in plain language. None of it asks for a cookie or a visitor
            identifier, so adding Sealmetrics adds no consent obligation to a
            stack that already carries one.
          </SignalAnswer>
        </div>
      </section>

      <section className="py-28 bg-v5-paper border-t border-v5-line-light">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((g) => (
              <article key={g.title} className="bg-v5-paper-white border border-v5-line-light rounded-v5-lg p-7">
                <h2 className="text-[17px] font-semibold text-v5-ink tracking-[-0.015em] mb-4">{g.title}</h2>
                <ul className="flex flex-col gap-2">
                  {g.items.map((i) => (
                    <li key={i} className="flex items-center gap-2.5 text-[14px] text-v5-ink">
                      <span className="w-1.5 h-1.5 rounded-full bg-v5-acid-ink shrink-0" />
                      {itemLinks[i] ? (
                        <Link href={itemLinks[i]} className="text-v5-ink no-underline border-b border-v5-line-light-2 hover:border-v5-ink">{i}</Link>
                      ) : i}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-v5-paper-white border-t border-v5-line-light">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-10">
          <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-center">
            <div>
              <span className="inline-block font-v5-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand bg-v5-acid-dim px-3 py-1 rounded-v5-sm mb-5">
                Developer-first
              </span>
              <h3 className="font-semibold text-v5-ink tracking-[-0.03em] leading-[1.05]" style={{ fontSize: "clamp(30px, 3.6vw, 44px)" }}>
                Full API, <em>native MCP,</em> no sampling.
              </h3>
              <p className="text-[17px] leading-[1.6] text-v5-muted-light mt-5">
REST coverage of every metric, every property, at full resolution. Webhooks for ops signals from the Scale plan up. An <Link href="/docs/mcp" className="text-brand no-underline border-b border-v5-line-light-2 hover:border-v5-acid-ink">MCP server</Link> so Claude, ChatGPT or your own copilot can query directly.
              </p>
              <div className="mt-6 flex gap-3 flex-wrap">
                <Link href="/product" className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-v5-pill bg-v5-acid px-6 text-[15px] font-medium text-black no-underline shadow-v5-acid transition hover:-translate-y-px">
                  See product →
                </Link>
                <Link href="/demo" className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-v5-pill border border-v5-line-light-2 px-6 text-[15px] font-medium text-v5-ink no-underline transition hover:bg-v5-paper-white">
                  Book demo
                </Link>
              </div>
            </div>
            <div className="bg-v5-night-3 text-v5-text-dark rounded-v5-lg shadow-v5-window p-8 md:p-10 font-v5-mono text-[12.5px] leading-[1.8]">
              <div className="flex gap-1.5 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#FF6058]" />
                <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                <span className="w-2 h-2 rounded-full bg-[#28CA42]" />
              </div>
              <div>
                <div><span style={{ color: "var(--color-v5-warn)" }}>GET</span> /api/v1/stats/overview</div>
                <div><span style={{ color: "var(--color-v5-warn)" }}>GET</span> /api/v1/stats/conversions</div>
                <div><span style={{ color: "var(--color-v5-warn)" }}>GET</span> /api/v1/stats/sources</div>
                <div><span style={{ color: "var(--color-v5-warn)" }}>POST</span> /api/v1/webhooks</div>
                <div><span style={{ color: "var(--color-v5-warn)" }}>MCP</span> mcp.sealmetrics.com/mcp</div>
                <div className="mt-3 text-white/45">// no sampling · no thresholds · full resolution</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="en"
        titleEn={<>Install in <em className="italic-accent">5 to 30 minutes</em>, depending on your platform.</>}
        titleEs={<>Instálalo en <em className="italic-accent">5 a 30 minutos</em>, según tu plataforma.</>}
        ledeEn="Book a technical walkthrough. Script, API, BigQuery schema, MCP server. No marketing fluff — we show the integration."
        ledeEs="Reserva walkthrough técnico. Script, API, schema BigQuery, MCP server. Sin marketing — te enseñamos la integración."
      />
    </V5Page>
  );
}
