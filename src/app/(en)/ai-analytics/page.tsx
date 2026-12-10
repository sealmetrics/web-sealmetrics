import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { breadcrumbSchema, faqPageSchema, howToSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStrip } from "@/components/sections/v3/HomeV3";
import { FaqAccordionV3 } from "@/components/sections/v3/FaqAccordionV3";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { HowToSteps } from "@/components/ui/HowToSteps";
import { mcpSetupSteps } from "@/lib/content/mcp-setup";
import { CAVEAT, MODIFIED, OWNER } from "@/lib/content/verified-analytics";
import { V5Page } from "@/components/v5";

/**
 * Brief 18, pillar 4 "Connects in minutes" (restructure of /ai-analytics).
 *
 * Sources (checked 10 Dec 2026):
 * - content/docs/integrations/mcp-server.mdx: hosted endpoint, read-only by design, 42 tools; local server
 *   52 read tools, channel-rule writes are drafts only.
 * - content/docs/api/api-tokens.mdx + authentication.mdx: API key in X-API-Key, account_ids, read-only apart from
 *   two optional channel-rule scopes. content/docs/api/oauth.mdx: OAuth 2.1 behind the hosted server.
 * - CTO, 9 Dec: 42 hosted / 52 reads + 4 channel-rule writes + 8 setup tools locally.
 * The page makes no claim about where an AI model runs, and no alerts. See brief 18.
 * No time figure for connecting: "minutes" appears only in the pillar name until a client test is recorded.
 */

const TITLE = "AI Analytics: Connect Your Agent in Minutes | Sealmetrics";
const DESCRIPTION =
  "Connect Claude, ChatGPT or your own agent to verified analytics: hosted MCP server, API key or local server. Measured, not modeled, read-only by default.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description:
      "Three ways to connect an AI agent to measured, not modeled, analytics data: the hosted MCP server, an API key or the local MCP server, and what each can read and write.",
    type: "website",
    images: [ogImage("/ai-analytics/")],
    url: "https://sealmetrics.com/ai-analytics/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: TITLE,
    description:
      "Connect an AI agent to measured analytics data: hosted MCP server, API key or local server, read-only by default.",
    images: [ogImage("/ai-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/ai-analytics/",
    languages: getAlternates("/ai-analytics"),
  },
  keywords: [
    "ai analytics",
    "connect claude to analytics",
    "ai analytics mcp",
    "mcp analytics",
    "chatgpt analytics",
    "claude analytics",
    "cookieless ai analytics",
  ],
};

const CITABLE =
  "You can connect an AI agent to Sealmetrics in three ways: the hosted MCP server (one URL, OAuth 2.1 and 42 read-only tools), the REST API with an API key, or the local MCP server. The hosted server cannot write anything. The only writes are channel rules, which an API key can change only with a scope you choose, and drafts and site setup from the local server.";

const faqs = [
  {
    q: "What is AI analytics?",
    a: "AI analytics means asking questions about your web and revenue data in plain language through an AI assistant such as Claude or ChatGPT, which reads your analytics through a connector and returns the figure or the diagnosis. The answer is only as reliable as the data underneath: an assistant reading modeled or incomplete data gives confident answers you cannot check. Sealmetrics gives your assistant measured, not modeled, data, aggregated and pseudonymised.",
  },
  {
    q: "Can I connect ChatGPT or Claude to my analytics?",
    a: "Yes, in three ways. The hosted MCP server at mcp.sealmetrics.com is one URL with no install and 42 read-only tools; it works with Claude, ChatGPT, Cursor, Codex and any client that supports remote MCP. The REST API with an API key suits your own agent or script. The local MCP server runs on your machine and also lets an assistant draft channel rules. The steps are on this page.",
  },
  {
    q: "How is this different from putting ChatGPT on top of GA4?",
    a: "Two differences, compared like with like. First, the data: GA4 can fill gaps with modeled data, while Sealmetrics reports measured data only, aggregated and pseudonymised. Second, the interface: an assistant on a raw warehouse has to guess which field means revenue, while the Sealmetrics MCP exposes named tools, each with a definition published in the docs. Attribution is last-click, per session.",
  },
  {
    q: "Is the connection read-only?",
    a: "The hosted MCP server is read-only by design: it cannot write anything. An API key is read-only unless you give it one of the two optional channel-rule scopes: \"Drafts\" creates and edits drafts only, and \"Publish\" can create and change live rules, which change how traffic is grouped into channels in your reports. The local MCP server can draft channel rules, never publish them, and its setup tools can register a site and install the tracker. If you want no writes at all, use the hosted server, or a key with read scopes only.",
  },
  {
    q: "Does Sealmetrics measure AI agents?",
    a: "Sealmetrics is built for the agents that work for you. It gives them the data: visits measured, not modeled, and revenue they can check against your orders. Traditional bots are filtered out before they reach your reports.",
  },
];

const connectWays = [
  {
    way: "Hosted MCP server",
    who: "Claude, ChatGPT, Cursor, Codex and any client with remote MCP.",
    need: "An account and one URL: https://mcp.sealmetrics.com/mcp. The client shows an OAuth 2.1 connect step and you approve the sites.",
    scope: "42 read-only tools. The hosted server cannot write anything.",
  },
  {
    way: "REST API with an API key",
    who: "Your own agent or script, on accounts you control.",
    need: "An API key sent in the X-API-Key header.",
    scope: "Read-only apart from two optional channel-rule scopes. One key can cover several sites with account_ids.",
  },
  {
    way: "Local MCP server (npx)",
    who: "Editing channel rules with an assistant, installing the tracker, pinning a version.",
    need: "Node.js 18 or later and an API key, one key per process.",
    scope: "52 read tools, 4 channel-rule write tools (drafts only) and 8 setup tools.",
  },
];

const comparisonRows: Array<{ feature: string; generic: string; native: string }> = [
  { feature: "Data foundation", generic: "Whatever the source holds; GA4 can include modeled data", native: "Measured, not modeled; aggregated and pseudonymised" },
  { feature: "How the AI reads it", generic: "Raw SQL against tables it has not seen", native: "Named tools through MCP" },
  { feature: "What a figure means", generic: "The model guesses which field is revenue", native: "One definition per tool, published in the docs" },
  { feature: "Write access", generic: "Whatever the credentials allow", native: "Hosted server: none. API key: channel rules, only with the scope you give it. Local server: channel-rule drafts and site setup" },
  { feature: "Attribution", generic: "Whatever the schema encodes", native: "Last-click, per session" },
  { feature: "Getting started", generic: "Build pipelines and dashboards", native: "Connect the MCP and ask in words" },
];

const useCases = [
  {
    role: "CMO",
    headline: "Ask why revenue by channel moved",
    body: "“Why were sales soft this week?” can be answered from measured data: traffic or conversion, which channel, which landing page. Not from a modeled estimate.",
  },
  {
    role: "eCommerce Manager",
    headline: "Revenue by SKU, in plain language",
    body: "Drill into category, variant and campaign revenue by asking, not by building a report.",
  },
  {
    role: "CTO / DPO",
    headline: "A connection you can scope",
    body: "A read-only hosted server, access you approve site by site over OAuth 2.1, data aggregated and pseudonymised and hosted in the EU, and a DPA. Pseudonymised, not anonymous.",
  },
  {
    role: "AI builder",
    headline: "Give your own agent measured data",
    body: "Connect the Sealmetrics MCP to Claude, ChatGPT, Cursor or Codex, or call the REST API from your own agent, and let it answer revenue questions directly.",
  },
];

const notRight = [
  "To rebuild the journey of a single user. Sealmetrics reports aggregated, pseudonymised data and does not rebuild the journey of an individual user across visits.",
  "Multi-touch attribution. Sealmetrics attributes last-click, to the traffic source of the session in which the conversion fires.",
  "Full write access for an agent. The hosted server cannot write anything. The only writes are channel rules, through an API key scope you choose or as drafts from the local server, and site setup from the local server.",
  "A model that runs for you. You bring the agent (Claude, ChatGPT or your own); Sealmetrics gives it measured data.",
];

const linkClass = "text-brand no-underline border-b border-warm-200 hover:border-brand";
const h2Style = { fontSize: "var(--text-h1)" } as const;
const h2Class = "font-semibold leading-[1.1] tracking-[-0.03em] text-ink";

export default function AiAnalyticsPage() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "AI Analytics" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "AI Analytics", url: "/ai-analytics" }])} />
      <JsonLd data={faqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })), "/ai-analytics")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITLE,
          description: DESCRIPTION,
          url: "https://sealmetrics.com/ai-analytics/",
          inLanguage: "en",
          dateModified: MODIFIED,
        }}
      />
      <JsonLd
        data={howToSchema({
          name: "Connect an AI agent to your analytics with the Sealmetrics MCP server",
          description:
            "Connect an AI assistant to measured analytics data over the Model Context Protocol: create a free account, add the remote endpoint, verify, and ask a revenue question.",
          url: "/ai-analytics",
          supply: ["A free Sealmetrics account", "An MCP-capable AI assistant"],
          steps: mcpSetupSteps.map((step) => ({ name: step.name, text: step.text })),
        })}
      />

      {/* HERO */}
      <section className="bg-paper-white border-b border-warm-100">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] pt-20 pb-20 md:pt-28 pb-20">
          <div className="max-w-mid">
            <h1
              className="font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              style={{ fontSize: "var(--text-close)" }}
            >
              Connect your agent to your analytics.{" "}
              <em className="not-italic font-medium text-acid-ink">Measured data, three ways in.</em>
            </h1>
            <p className="mt-8 text-lede leading-[1.6] text-ink-soft max-w-[68ch]">
              One URL connects Claude, ChatGPT or your own agent, and it starts answering your revenue questions in
              plain language. It reads data measured, not modeled: visitors counted whether or not they accept cookies,
              reports updated in minutes and figures it can check against your own orders.{" "}
              <Link href="/when-is-consent-required/" className={linkClass}>
                When consent applies
              </Link>
              . What &ldquo;verified&rdquo; means, and the six pillars behind it, are in{" "}
              <Link href="/verified-analytics" className={linkClass}>
                verified analytics
              </Link>{" "}
              and the{" "}
              <Link href="/ai-agents" className={linkClass}>
                category overview
              </Link>
              .
            </p>
            <div data-md="skip" className="mt-10 flex flex-col sm:flex-row gap-3 flex-wrap">
              <Link
                href="https://my.sealmetrics.com/register"
                className="inline-flex items-center justify-center bg-acid text-black px-8 py-4 rounded-pill shadow-acid text-small font-semibold no-underline hover:brightness-110"
              >
                Open my free account →
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center border border-warm-200 text-ink px-8 py-4 rounded-md text-small font-semibold no-underline hover:bg-paper"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TldrBlock
        answer={CITABLE}
        bullets={[
          <>Hosted MCP server: one URL, no install, 42 read-only tools.</>,
          <>REST API: an API key in the X-API-Key header, one key for several sites.</>,
          <>Local MCP server: the only MCP connection that can draft channel rules or register a site from the chat.</>,
        ]}
      />

      <LogosStrip />

      {/* CONNECT */}
      <section id="connect" className="border-t border-warm-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-12">
            <span className="eyebrow mb-5 block">Connect it</span>
            <h2 className={h2Class} style={h2Style}>
              How do you connect your agent?
            </h2>
            <p className="mt-6 text-body leading-[1.65] text-ink-soft">
              Most people start with the hosted MCP server. These are its steps; the API key and the local server are
              in the table below. The data behind all three is{" "}
              <Link href="/ai-agents/measured-data" className={linkClass}>
                measured, not modeled
              </Link>
              , collected with{" "}
              <Link href="/cookieless-analytics/" className={linkClass}>
                no cookies and nothing stored in the browser
              </Link>
              ; the session identifier is re-keyed daily.
            </p>
            <p className="mt-4 text-body leading-[1.65] text-ink-soft">
              Query results go to the assistant you choose and are processed under that provider&apos;s terms. Review
              its processing location and data-use terms before you connect it.
            </p>
          </div>
          <div className="max-w-mid">
            <HowToSteps steps={mcpSetupSteps} />
          </div>
        </div>
      </section>

      {/* THREE WAYS */}
      <section className="border-t border-warm-100 bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Three ways in</span>
            <h2 className={h2Class} style={h2Style}>
              Which way in is right for you?
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-warm-100 bg-white">
            <table className="w-full text-left min-w-[760px]">
              <thead className="bg-paper border-b border-warm-100">
                <tr>
                  {["Way in", "Who it is for", "What you need", "Scope"].map((h) => (
                    <th key={h} className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-ink-soft">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {connectWays.map((row, i) => (
                  <tr key={row.way} className={i !== connectWays.length - 1 ? "border-b border-warm-100" : ""}>
                    <td className="px-6 py-4 text-small text-ink font-semibold align-top">{row.way}</td>
                    <td className="px-6 py-4 text-small text-ink-soft align-top">{row.who}</td>
                    <td className="px-6 py-4 text-small text-ink-soft align-top">{row.need}</td>
                    <td className="px-6 py-4 text-small text-ink-soft align-top">{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-small leading-[1.6] text-ink-soft max-w-text">
            Checked against the docs on 10 December 2026. Client-by-client setup is in the{" "}
            <a href="/docs/integrations/mcp-server/" className={linkClass}>
              MCP server reference
            </a>
            ; authorisation is in{" "}
            <Link href="/docs/api/oauth/" className={linkClass}>
              OAuth 2.1
            </Link>{" "}
            and keys are in{" "}
            <Link href="/docs/api/api-tokens/" className={linkClass}>
              API tokens
            </Link>
            . For your own agent, see the page{" "}
            <Link href="/docs/api/for-agents/" className={linkClass}>
              for AI agents
            </Link>
            . Questions ready to paste are in the{" "}
            <Link href="/ai-analytics/prompts" className={linkClass}>
              MCP prompt library
            </Link>
            .
          </p>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="border-t border-warm-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Side by side</span>
            <h2 className={h2Class} style={h2Style}>
              Generic AI on a warehouse vs AI-native analytics.
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-warm-100 bg-white">
            <table className="w-full text-left min-w-[640px]">
              <thead className="bg-paper border-b border-warm-100">
                <tr>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-ink-soft">Property</th>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-ink-soft">
                    LLM + raw warehouse
                  </th>
                  <th className="px-6 py-4 font-mono text-label uppercase tracking-[0.12em] text-brand">Sealmetrics</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={i !== comparisonRows.length - 1 ? "border-b border-warm-100" : ""}>
                    <td className="px-6 py-4 text-small text-ink font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-small text-ink-soft">{row.generic}</td>
                    <td className="px-6 py-4 text-small text-ink font-semibold">{row.native}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="border-t border-warm-100 bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-14">
            <span className="eyebrow mb-5 block">Who it&apos;s for</span>
            <h2 className={h2Class} style={h2Style}>
              One connection, every role.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((u) => (
              <div key={u.role} className="rounded-2xl border border-warm-100 bg-white p-8">
                <span className="font-mono text-label uppercase tracking-[0.14em] font-semibold text-brand">
                  {u.role}
                </span>
                <h3 className="mt-3 text-h3 font-semibold text-ink leading-[1.25]">{u.headline}</h3>
                <p className="mt-3 text-small leading-[1.6] text-ink-soft">{u.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOT THE RIGHT TOOL */}
      <section className="border-t border-warm-100 bg-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <h2 className={h2Class} style={h2Style}>
            When is Sealmetrics not the right tool?
          </h2>
          <p className="mt-6 text-body leading-[1.65] text-ink-soft">
            Choose something else if you need any of these:
          </p>
          <ul className="mt-6 space-y-3">
            {notRight.map((line) => (
              <li key={line} className="flex gap-3 text-small leading-[1.55] text-ink-soft">
                <span className="text-brand font-bold mt-0.5" aria-hidden>
                  →
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-small leading-[1.6] text-ink-soft">
            Related:{" "}
            <Link href="/ai-agents/real-time" className={linkClass}>
              real-time data
            </Link>
            ,{" "}
            <Link href="/ai-agents/clear-semantics" className={linkClass}>
              data that explains itself
            </Link>{" "}
            and the glossary entry for{" "}
            <Link href="/glossary/mcp" className={linkClass}>
              MCP
            </Link>
            .
          </p>
          <p className="mt-6 text-small leading-[1.6] text-ink-soft">
            <strong>What &ldquo;verified&rdquo; means here.</strong> {CAVEAT.en}
          </p>
          <p className="mt-3 text-small leading-[1.6] text-ink-soft">{OWNER.en}</p>
        </div>
      </section>

      <FaqAccordionV3
        locale="en"
        items={faqs}
        titleEn={
          <>
            The <em>questions</em> teams ask about connecting an agent.
          </>
        }
        ledeEn="Direct answers about AI analytics, MCP and what each connection can read and write."
      />

      <FinalCtaSharedV3
        locale="en"
        titleEn={
          <>
            Give your agent measured data.{" "}
            <em className="not-italic font-medium text-acid">Then check what it tells you.</em>
          </>
        }
        titleEs={
          <>
            Dale a tu agente datos medidos.{" "}
            <em className="not-italic font-medium text-acid">Y comprueba lo que te diga.</em>
          </>
        }
        ledeEn="Open a free account (1 million human events in total, no card) and connect your assistant, or book a demo and ask a question about your own traffic."
        ledeEs="Abre una cuenta gratis (1 millón de eventos humanos en total, sin tarjeta) y conecta tu asistente, o reserva una demo y pregunta sobre tu propio tráfico."
        primaryHref="https://my.sealmetrics.com/register"
        primaryTextEn="Open my free account →"
        primaryTextEs="Abrir mi cuenta gratis →"
        secondaryHref="/demo"
        secondaryTextEn="Book a demo"
        secondaryTextEs="Reserva una demo"
      />
    </V5Page>
  );
}
