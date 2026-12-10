import type { Metadata } from "next";
import Link from "next/link";
import { START_LABEL, START_PATH } from "@/lib/start";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqSection } from "@/components/ui/FaqSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";
import { MCP_ENDPOINT } from "@/lib/content/mcp-setup";
import { V5Page } from "@/components/v5";

/**
 * The connector's front door.
 *
 * This URL is not a marketing choice: the MCP server itself advertises it as
 * `resource_documentation` in its OAuth protected-resource metadata, so it is
 * what an MCP client links to and what a directory reviewer at Anthropic or
 * OpenAI opens first. It answers their questions in their order — endpoint,
 * authorisation, scope, what the tools do, what they refuse to do — and hands
 * off to sealmetrics.com/docs/integrations/mcp-server/ for the per-client implementation detail.
 *
 * It deliberately does not repeat the setup HowTo from /ai-analytics: that
 * block has one source (`src/lib/content/mcp-setup.ts`) and one home. Here the
 * clients are a table of pointers, so the two pages cannot drift into rival
 * copies of the same procedure.
 */

const description =
  "Reference for the Sealmetrics MCP endpoint: the URL, how authorisation works, which scopes it asks for, and what the read-only connector will not do.";
const url = "https://sealmetrics.com/docs/mcp/";

export const metadata: Metadata = {
  title: "MCP Server Reference — Sealmetrics",
  description,
  openGraph: {
    title: "MCP Server Reference — Sealmetrics",
    description,
    type: "website",
    images: [ogImage("/docs/mcp/")],
    url,
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "MCP Server Reference — Sealmetrics",
    description,
    images: [ogImage("/docs/mcp/")],
  },
  alternates: { canonical: url, languages: getAlternates("/docs/mcp") },
};

const facts: { label: string; value: React.ReactNode }[] = [
  { label: "Endpoint", value: <code>{MCP_ENDPOINT}</code> },
  { label: "Transport", value: "Streamable HTTP" },
  { label: "Authorisation", value: "OAuth 2.1 with PKCE (S256)" },
  { label: "Authorisation server", value: <code>https://my.sealmetrics.com</code> },
  { label: "Client registration", value: "Dynamic — no client ID to request" },
  { label: "Scopes", value: <code>analytics:read · offline_access</code> },
  { label: "Identity", value: "Each user authorises with their own Sealmetrics account" },
  { label: "Data residency", value: "EU" },
  {
    label: "Local alternative",
    value: (
      <>
        <code>npx @sealmetrics/mcp</code> with an API key
      </>
    ),
  },
];

const canDo = [
  "Traffic, sessions and page performance over preset periods such as 7d, 30d, last_month or last_quarter, with comparison against the previous period or year.",
  "Conversions and revenue, broken down by channel, campaign, source, term, landing page or country, plus the line items of each purchase.",
  "Micro-conversions and the fixed purchase funnel, with the drop-off at each step.",
  "Custom properties the account already sends, such as a product or plan identifier.",
  "Landing pages, referrers, countries, devices, browsers and operating systems.",
  "Channel rules: list them and test how a source, medium and campaign would be classified.",
  "Documentation, the troubleshooting guide and the tracking code, so the assistant can help with setup.",
  "Search and fetch, so a client that indexes connectors can find a metric by name.",
];

const willNotDo = [
  "Read a person. There is no visitor identifier to read, because Sealmetrics never sets one.",
  "Return raw personal data, session recordings or a user-level journey. None of it exists in the store.",
  "Write anything at all. The hosted endpoint lists no tool that creates, updates or deletes: channel rules can be listed and tested but not edited, and alerts, webhooks and segments are absent, not merely refused.",
  "Delete data, move billing or touch account settings.",
  "Reach an account the authorising user cannot already open in the dashboard.",
];

const clients: { name: string; how: string }[] = [
  { name: "Claude Code", how: "claude mcp add --transport http sealmetrics <endpoint>" },
  { name: "Claude.ai and Claude Desktop", how: "Settings → Connectors → Add custom connector" },
  { name: "ChatGPT", how: "Settings → Connectors → Add custom connector" },
  { name: "Codex", how: "codex mcp add, or a plugin that carries the endpoint" },
  { name: "Cursor", how: "An entry in ~/.cursor/mcp.json" },
  { name: "Anything else", how: "Any client that speaks remote MCP over Streamable HTTP" },
];

const faqs = [
  {
    question: "Do I need an API key to use the MCP server?",
    answer:
      "Not for the hosted endpoint. You authorise it with your own Sealmetrics account in the browser and the client stores the token for you. An API key is only needed for the local server, which runs on your machine via npx and is there for offline or pinned-version setups.",
  },
  {
    question: "What can the connector see?",
    answer:
      "Aggregate analytics for the sites your Sealmetrics account can already open: traffic, conversions, revenue, campaigns, funnels, custom properties and setup status. It cannot see anything your dashboard login cannot, and it cannot read a visitor, because Sealmetrics stores no visitor identifier.",
  },
  {
    question: "Can an AI assistant change my configuration through it?",
    answer:
      "Not through the hosted endpoint. It lists read-only tools only: there is no tool on it that creates, updates or deletes anything, so a change is not refused at call time, it is simply not offered. The server documentation also lists channel-rule tools that work on drafts only and can never change or publish a live rule; publishing a rule, like any other configuration change, happens in the dashboard.",
  },
  {
    question: "How do I revoke access?",
    answer:
      "Open my.sealmetrics.com, go to the connected applications section of your account settings and revoke the authorisation. The token stops working immediately and the assistant loses the tools on its next call.",
  },
  {
    question: "Does connecting an AI assistant create a new consent obligation?",
    answer:
      "The connector adds no new collection: it reads aggregate data that was collected without cookies and with no persistent identifier. The processing terms are the ones in the DPA you already signed. Whether your measurement itself needs consent depends on your authority and on what you measure; see /gdpr-analytics.",
  },
  {
    question: "Which model or vendor processes my data?",
    answer:
      "Whichever assistant you connect. The server answers the tools that assistant calls; it does not choose or host a model. Review your assistant provider’s processing location and data-use terms before connecting it.",
  },
];

export default function McpDocsPage() {
  return (
    <V5Page>
      <Breadcrumbs width={1280} items={[{ label: "Integrations", href: "/integrations" }, { label: "MCP server" }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Integrations", url: "/integrations" },
          { name: "MCP server", url: "/docs/mcp" },
        ])}
      />
      <JsonLd data={faqPageSchema(faqs, "/docs/mcp")} />

      <section className="bg-paper border-b border-line-light">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] pt-16 pb-20 md:pt-20 pb-20">
          <div className="max-w-mid">
            <span className="eyebrow mb-6 block">Connector reference</span>
            <h1 className="h-display mt-4">
              One endpoint, <em>your own account.</em>
            </h1>
            <p className="mt-8 text-lede leading-[1.6] text-muted-light max-w-[68ch]">
              The Sealmetrics MCP server exposes your analytics to an AI assistant as tools it can
              call in plain language. It is hosted, so there is nothing to install and nothing to keep
              updated. You point a client at one URL and authorise it with the Sealmetrics account you
              already have.
            </p>
            <div className="mt-10 border border-ink bg-night text-text-dark p-6 md:p-8 font-mono text-small leading-[1.8] overflow-x-auto">
              <div className="text-label uppercase tracking-[0.12em] text-text-dark/50">Endpoint</div>
              <div className="mt-2 text-small">{MCP_ENDPOINT}</div>
              <div className="mt-4 text-text-dark/45">
                // Streamable HTTP · OAuth 2.1 · read-only tool surface
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className="font-semibold text-ink tracking-[-0.03em] leading-[1.05]" style={{ fontSize: "var(--text-h2)" }}>
            At a glance
          </h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full border-collapse text-small">
              <tbody>
                {facts.map((f) => (
                  <tr key={f.label} className="border-b border-line-light align-top">
                    <th scope="row" className="text-left font-mono text-label uppercase tracking-[0.12em] text-muted-light py-4 pr-8 whitespace-nowrap w-[240px]">
                      {f.label}
                    </th>
                    <td className="py-4 text-ink">{f.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className="font-semibold text-ink tracking-[-0.03em] leading-[1.05]" style={{ fontSize: "var(--text-h2)" }}>
            How authorisation works
          </h2>
          <p className="mt-6 text-body leading-[1.65] text-muted-light max-w-[70ch]">
            The server implements the MCP authorisation spec end to end, so a compliant client needs no
            manual configuration beyond the URL. An unauthenticated call is refused with a{" "}
            <code>401</code> whose <code>WWW-Authenticate</code> header points at the protected-resource
            metadata; the client reads it, discovers{" "}
            <code>my.sealmetrics.com</code> as the authorisation server, registers itself dynamically,
            and runs the authorisation-code flow with PKCE. The user sees one browser screen, signs in
            with their Sealmetrics account and approves the request.
          </p>
          <ul className="mt-8 space-y-3 text-body leading-[1.65] text-ink max-w-[70ch] list-none p-0">
            {[
              "No client ID to request from us and no key to paste anywhere.",
              "The token carries analytics:read, and offline_access only so the client can refresh without asking again.",
              "Authorisation is per user, not per company: two colleagues each authorise separately and each sees what their own account can open.",
              "Revoking the authorisation in account settings kills the token immediately.",
            ].map((line) => (
              <li key={line} className="pl-6 relative">
                <span aria-hidden className="absolute left-0 text-muted-light">—</span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] grid md:grid-cols-2 gap-14">
          <div>
            <h2 className="font-semibold text-ink tracking-[-0.03em] leading-[1.05]" style={{ fontSize: "var(--text-h2)" }}>
              What it can do
            </h2>
            <p className="mt-5 text-body leading-[1.65] text-muted-light">
              The hosted endpoint lists more than 40 read-only tools and nothing that writes. Each one
              maps a business question to a canonical metric, so the model calls a documented contract
              instead of guessing at raw columns. The full list in the server documentation also covers
              tools this endpoint does not offer, such as channel-rule drafts, alerts, webhooks,
              segments and bot detection. Attribution is{" "}
              <Link href="/glossary/last-click-attribution">last click</Link> within each session, with
              no lookback across sessions. Worked examples, organised
              by business problem, are in the{" "}
              <Link href="/ai-analytics/prompts">prompt library</Link>.
            </p>
            <ul className="mt-7 space-y-3 text-body leading-[1.65] text-ink list-none p-0">
              {canDo.map((line) => (
                <li key={line} className="pl-6 relative">
                  <span aria-hidden className="absolute left-0 text-muted-light">—</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-ink tracking-[-0.03em] leading-[1.05]" style={{ fontSize: "var(--text-h2)" }}>
              What it will not do
            </h2>
            <p className="mt-5 text-body leading-[1.65] text-muted-light">
              The boundaries are architectural, not policy. Most of them are things the store cannot
              produce because it never collected them.
            </p>
            <ul className="mt-7 space-y-3 text-body leading-[1.65] text-ink list-none p-0">
              {willNotDo.map((line) => (
                <li key={line} className="pl-6 relative">
                  <span aria-hidden className="absolute left-0 text-muted-light">—</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className="font-semibold text-ink tracking-[-0.03em] leading-[1.05]" style={{ fontSize: "var(--text-h2)" }}>
            Connecting a client
          </h2>
          <p className="mt-6 text-body leading-[1.65] text-muted-light max-w-[70ch]">
            Every client takes the same URL. The exact place you paste it differs, and the full
            walkthrough for each one, with the progressive-discovery option for tight context windows,
            lives in the{" "}
            <Link href="/docs/integrations/mcp-server/">
              MCP server documentation
            </Link>
            .
          </p>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full border-collapse text-small">
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="text-left font-mono text-label uppercase tracking-[0.12em] text-ink py-3 pr-8">Client</th>
                  <th scope="col" className="text-left font-mono text-label uppercase tracking-[0.12em] text-ink py-3">Where the URL goes</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c.name} className="border-b border-line-light align-top">
                    <td className="py-4 pr-8 text-ink font-semibold whitespace-nowrap">{c.name}</td>
                    <td className="py-4 text-ink font-mono text-small">{c.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-body leading-[1.65] text-muted-light max-w-[70ch]">
            If a client asks for a local command instead of a URL, it does not support remote MCP yet.
            Use <code>npx @sealmetrics/mcp</code> with <code>SEALMETRICS_API_KEY</code> in the
            environment, which runs the server on your machine; its tools are listed in the server
            documentation. API keys are read-only by design.
          </p>
        </div>
      </section>

      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className="font-semibold text-ink tracking-[-0.03em] leading-[1.05]" style={{ fontSize: "var(--text-h2)" }}>
            Data handling
          </h2>
          <p className="mt-6 text-body leading-[1.65] text-muted-light max-w-[70ch]">
            Sealmetrics is{" "}
            <Link href="/glossary/cookieless-analytics">cookieless analytics</Link>: no cookie and no
            stored persistent visitor identifier — the device hash is re-keyed daily on our servers
            with a key that is then destroyed. Visitor data is{" "}
            <Link href="/glossary/personal-data-in-analytics">pseudonymised, not anonymous</Link>, and
            the store the connector reads holds aggregates, not user-level records. That is what makes
            an AI assistant safer to point at it — the model cannot leak a persistent identifier that
            was never stored.
          </p>
          <ul className="mt-8 space-y-3 text-body leading-[1.65] text-ink max-w-[70ch] list-none p-0">
            {[
              "Data is collected and hosted in the European Union.",
              "Designed to comply with the GDPR (self-assessed, not certified) and with the ePrivacy Directive in mind; visitor data is hosted and processed in the EU and not transferred outside it, so no Schrems II transfer arises for it.",
              "A DPA is included with every account. DPA and Security Overview published; further documentation on request.",
              "The connector inherits those terms. It adds a reader, not a new collection.",
            ].map((line) => (
              <li key={line} className="pl-6 relative">
                <span aria-hidden className="absolute left-0 text-muted-light">—</span>
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-body leading-[1.65] text-muted-light max-w-[70ch]">
            Full detail on infrastructure and subprocessors is on the{" "}
            <Link href="/security">security page</Link>, and the agreement itself is at{" "}
            <Link href="/dpa">/dpa</Link>.
          </p>
        </div>
      </section>

      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <FaqSection items={faqs} locale="en" />
          <div data-md="skip" className="mt-16 flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link
              href="/docs/integrations/mcp-server/"
              className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
            >
              Read the full documentation
            </Link>
            <Link
              href={START_PATH.en}
              className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper"
            >
              {START_LABEL.en}
            </Link>
          </div>
          <p className="mt-8 font-mono text-label text-muted-light uppercase tracking-[0.12em]">
            Questions about the connector: <a href="mailto:support@sealmetrics.com">support@sealmetrics.com</a>
          </p>
        </div>
      </section>
    </V5Page>
  );
}
