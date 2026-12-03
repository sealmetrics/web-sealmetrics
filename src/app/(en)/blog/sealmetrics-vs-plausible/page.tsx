import type { Metadata } from "next";
import Link from "next/link";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import { getAlternates } from "@/lib/i18n/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/ui/FaqSection";
import { articleSchema, breadcrumbSchema, faqPageSchema, speakableWebPageSchema } from "@/lib/schema";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

/**
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/sealmetrics-vs-plausible.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 * Comparison post (brain ruling 5): every Plausible claim links to plausible.io, checked 3 Dec 2026.
 * Whether to publish a dedicated /vs/plausible page is still Rafa's decision; this blog post is allowed by the ruling.
 */

const SLUG = "sealmetrics-vs-plausible";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Sealmetrics vs Plausible: Which One Fits? [2026 Comparison]";
const DESCRIPTION =
  "Sealmetrics vs Plausible compared: IP handling, retention, features, AI and pricing, with every Plausible fact sourced and checked on 3 Dec 2026.";
const OG_DESCRIPTION =
  "Sealmetrics vs Plausible compared: IP handling, retention, features, AI and pricing, with every Plausible fact sourced and checked on 3 Dec 2026.";

export const metadata: Metadata = {
  title: "Sealmetrics vs Plausible: 2026 Comparison",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: OG_DESCRIPTION,
    type: "article",
    images: [ogImage(`${URL}/`)],
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: OG_DESCRIPTION,
    images: [ogImage(`${URL}/`)],
  },
  alternates: {
    canonical: `https://sealmetrics.com${URL}/`,
    languages: getAlternates(URL),
  },
};

const FAQ = [
  {
    "question": "Does Plausible store my visitors' IP addresses?",
    "answer": "No. Plausible's data policy states that raw IP addresses and User-Agent strings are not stored. The IP is one input to a hash — with a daily salt, the domain and the User-Agent — that produces a visitor identifier for that day, and the salt is rotated and deleted every 24 hours (Plausible data policy, checked 3 December 2026). The open question is not whether Plausible stores IPs but whether an identifier derived from an IP is itself personal data. Sealmetrics sidesteps the question by never deriving one."
  },
  {
    "question": "Is Plausible's open-source model better for privacy?",
    "answer": "For transparency, yes, and it's a real advantage: you can read exactly what the code does. For privacy outcomes, both are strong, with the architectural difference described above. Sealmetrics' closed source is verifiable by other means: network traffic inspection shows what leaves the browser, and the privacy documentation describes the pipeline."
  },
  {
    "question": "Does Plausible require consent in Germany?",
    "answer": "Plausible states that no cookie banner is required. The friction point in Germany is twofold: the DSK does not extend the TDDDG §25(2) exemption to audience measurement, and a DPO who takes the strict view that no identifier may be derived from an IP address will not be satisfied by a hashing scheme. Sealmetrics' own reading for Germany is also an open question. Check with your DPO."
  },
  {
    "question": "Can Sealmetrics track authenticated users across devices?",
    "answer": "No, and Plausible's data policy says it does not generate persistent identifiers either. Sealmetrics is designed not to track individuals across devices or sessions. For post-login product analytics, run server-side analytics keyed on your own user_id, or pair Sealmetrics with a product analytics tool for the logged-in experience."
  },
  {
    "question": "Do ad blockers block either tool?",
    "answer": "Blocking rates vary by audience — a developer-heavy audience blocks more than a general consumer one — and we're not going to quote a percentage for either tool, because any single number is wrong for most sites. Both support first-party delivery through a proxy or custom domain, which is the actual fix."
  },
  {
    "question": "Which has better performance?",
    "answer": "Both scripts are a few kilobytes and load deferred: measured on 3 December 2026, Plausible's script was 1.3 KB gzipped and Sealmetrics' 2.2 KB. Neither will move your Core Web Vitals in a way users notice."
  },
  {
    "question": "Can I use both together?",
    "answer": "Yes, and it's the recommended approach during a 30-day migration. Running both permanently adds little page weight but doubles your cost and gives you two numbers to reconcile. Pick one."
  },
  {
    "question": "Which has better support?",
    "answer": "Plausible lists priority support on Enterprise and publishes extensive documentation. Sealmetrics support follows the plan: documentation for the free first million, email support on Growth, priority support and guided onboarding on Scale, and dedicated governance on Enterprise. Which is better depends on your plan and on whether you'd rather search documentation or open a ticket."
  }
];

const link =
  "text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary";
const h2 = "font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4";
const h3 = "font-serif text-[1.15rem] font-medium text-text-primary mt-8 mb-3";
const h4 = "font-serif text-[1rem] font-semibold text-text-primary mt-6 mb-2";
const th = "text-left font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary font-semibold py-2 pr-4 border-b border-warm-200 align-bottom";
const td = "py-2 pr-4 border-b border-warm-100 align-top";
const code = "font-mono text-[0.9em] bg-warm-white px-1 rounded-v5-sm [overflow-wrap:anywhere]";
const pre = "font-mono text-[0.85rem] leading-[1.6] bg-v5-night text-v5-text-dark p-4 rounded-v5 overflow-x-auto";
const quote = "border-l-2 border-warm-200 pl-5 text-text-secondary";

export default function SealmetricsVsPlausiblePage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Sealmetrics vs Plausible" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Comparisons",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Sealmetrics vs Plausible", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr"] })} />

      <article className="pt-12 pb-28 bg-v5-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Comparisons
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="19 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Both are cookieless. Plausible derives a daily identifier from IP and User-Agent; Sealmetrics derives none from the IP. Features, AI, pricing and retention compared, with Plausible&apos;s facts sourced and dated.
          </p>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>Both <strong>Sealmetrics</strong> and <strong>Plausible Analytics</strong> are privacy-first alternatives to Google Analytics, and both are cookieless. But they solve different problems for different buyers.</p>
            <p>The core technical difference is narrow but consequential: <strong>Plausible derives a daily visitor identifier from the visitor&apos;s IP address and User-Agent</strong>, as its <a href="https://plausible.io/data-policy" className={link} target="_blank" rel="noopener noreferrer">data policy</a> explains, while <strong>Sealmetrics never derives any identifier from the IP at all</strong> — not for sessions, not even for geolocation.</p>
            <p>The product difference is wider. Sealmetrics is built around revenue attribution, funnels and item-level conversion data, with an AI layer (LENS), an MCP server, custom channel grouping, webhooks and EU-hosted AI. Plausible has stayed deliberately minimal, and for many teams that is exactly the point.</p>
            <p>Every statement about Plausible below links to Plausible&apos;s own public pages and was checked on <strong>3 December 2026</strong>: the pricing table on <a href="https://plausible.io/#pricing" className={link} target="_blank" rel="noopener noreferrer">plausible.io</a>, the <a href="https://plausible.io/docs/subscription-plans" className={link} target="_blank" rel="noopener noreferrer">plans documentation</a>, the <a href="https://plausible.io/data-policy" className={link} target="_blank" rel="noopener noreferrer">data policy</a> and the docs pages linked in each section. Plausible changes its plans; check its site for current figures. Built to be useful even if you don&apos;t choose us.</p>
            <h2 className={h2}>Key Comparison Points</h2>
            <ul className={dashList}>
              <li><strong>IP handling</strong>: Plausible hashes IP + User-Agent into a daily identifier, with a salt rotated and deleted every 24 hours (<a href="https://plausible.io/data-policy" className={link} target="_blank" rel="noopener noreferrer">data policy</a>); Sealmetrics derives no identifier from the IP</li>
              <li><strong>Consent</strong>: Plausible states that no cookie banner is required (<a href="https://plausible.io/privacy-focused-web-analytics" className={link} target="_blank" rel="noopener noreferrer">plausible.io</a>); Sealmetrics&apos; self-assessment reaches the same conclusion for its own analytics, with Germany an open question</li>
              <li><strong>AI</strong>: both offer an MCP integration (<a href="https://plausible.io/docs/subscription-plans" className={link} target="_blank" rel="noopener noreferrer">Plausible plans</a>); Sealmetrics adds in-app natural-language chat and reports (LENS) and EU-hosted LLM inference</li>
              <li><strong>Scale limits</strong>: Plausible&apos;s self-serve plans include 1, 3 or 10 sites (<a href="https://plausible.io/#pricing" className={link} target="_blank" rel="noopener noreferrer">pricing</a>); Sealmetrics includes unlimited sites and users on every plan</li>
              <li><strong>Pricing</strong>: Plausible starts at $9/month for 10k monthly pageviews (<a href="https://plausible.io/#pricing" className={link} target="_blank" rel="noopener noreferrer">pricing</a>); Sealmetrics Growth is €499/month with annual billing, and every account starts with its first 1M events free</li>
              <li><strong>Retention</strong>: Plausible&apos;s plans show no retention limit (<a href="https://plausible.io/#pricing" className={link} target="_blank" rel="noopener noreferrer">pricing</a>); Sealmetrics keeps aggregated reports for 24 months, below the CNIL&apos;s 25-month ceiling for consent-exempt audience measurement</li>
            </ul>
            <h2 className={h2}>Executive Summary: Which Tool is Right for You?</h2>
            <p><strong>Choose Plausible if</strong>:</p>
            <ul className={dashList}>
              <li>Budget is the primary constraint ($9–19/month at the entry pageview tier)</li>
              <li>You want open source and the option to self-host</li>
              <li>You need a simple, fast dashboard and nothing more</li>
              <li>You have a handful of sites and a small team</li>
              <li>You want multi-year history</li>
            </ul>
            <p><strong>Choose Sealmetrics if</strong>:</p>
            <ul className={dashList}>
              <li>You need eCommerce or lead attribution with revenue and line items, not just pageviews</li>
              <li>You want an AI layer over your analytics inside the product (natural-language questions turned into reports) and EU-hosted inference</li>
              <li>You run many sites or a large team and don&apos;t want per-seat or per-site limits</li>
              <li>Your DPO wants a legal basis that doesn&apos;t rest on an IP-derived identifier</li>
              <li>You need webhooks, BigQuery, custom channel rules or audit logs</li>
            </ul>
            <p><strong>The Bottom Line</strong>: these are not two versions of the same product. Plausible is a minimal privacy analytics tool. Sealmetrics is a <em>marketing analytics platform</em> built for teams that need attribution, revenue and AI-assisted analysis, with a stricter privacy architecture underneath. Price reflects that, and they are aimed at different buyers.</p>
            <h2 className={h2}>Background: Understanding Both Tools</h2>
            <h3 className={h3}>What is Plausible Analytics?</h3>
            <p><strong>Plausible Analytics</strong> was started by Uku Taht in December 2018 as a simple, privacy-friendly alternative to Google Analytics; paid subscriptions launched in 2019 and Marko Saric joined in 2020 (<a href="https://plausible.io/about" className={link} target="_blank" rel="noopener noreferrer">about</a>).</p>
            <p><strong>Key characteristics</strong>:</p>
            <ul className={dashList}>
              <li>Open source under the AGPLv3 (<a href="https://plausible.io/open-source-website-analytics" className={link} target="_blank" rel="noopener noreferrer">open source</a>)</li>
              <li>Cloud service, or the free self-hosted Community Edition (<a href="https://plausible.io/open-source-website-analytics" className={link} target="_blank" rel="noopener noreferrer">open source</a>)</li>
              <li>Lightweight script: 1.3 KB gzipped, 2.8 KB uncompressed (<code className={code}>plausible.io/js/script.js</code>, measured 3 December 2026)</li>
              <li>No cookies (<a href="https://plausible.io/data-policy" className={link} target="_blank" rel="noopener noreferrer">data policy</a>)</li>
              <li>Made and hosted in the EU (<a href="https://plausible.io/#pricing" className={link} target="_blank" rel="noopener noreferrer">plausible.io</a>)</li>
              <li>Simple, minimalist dashboard</li>
            </ul>
            <h3 className={h3}>What is Sealmetrics?</h3>
            <p><strong>Sealmetrics</strong> was built to solve the &quot;consent paradox&quot; in web analytics: cookie- and consent-based analytics lose the visitors who reject or ignore the cookie banner. It stores nothing on the device and no data that identifies anyone, and in February 2026 shipped <strong>V2</strong>, a full rebuild of the platform.</p>
            <p><strong>Key characteristics</strong>:</p>
            <ul className={dashList}>
              <li>Proprietary (closed-source), cloud-hosted only</li>
              <li>No IP-derived identifiers anywhere in the pipeline</li>
              <li>Country from browser timezone, not IP</li>
              <li>Analytics data hosted and processed only in the EU (Dublin, Ireland)</li>
              <li>Attribution, funnels and revenue as first-class features</li>
              <li>Built-in AI layer (LENS) and an MCP server for AI assistants</li>
            </ul>
            <p><strong>Market position</strong>: aimed at EU eCommerce, lead generation and multi-site businesses that need marketing-grade attribution without a consent banner for their analytics (self-assessed; Germany: open question).</p>
            <h2 className={h2}>Technical Architecture Comparison</h2>
            <h3 className={h3}>Session Identification</h3>
            <p><strong>Plausible&apos;s approach</strong>, as published in its <a href="https://plausible.io/data-policy" className={link} target="_blank" rel="noopener noreferrer">data policy</a>:</p>
            <pre className={pre}><code>{"visitor_id = hash(daily_salt + website_domain + ip_address + user_agent)"}</code></pre>
            <p>The data policy states that raw IP addresses and User-Agent strings are never stored, and that <strong>the salt is rotated and deleted every 24 hours</strong>, so the identifier cannot be linked across days or recomputed afterwards.</p>
            <p><strong>Pros</strong>:</p>
            <ul className={dashList}>
              <li>Enables daily unique-visitor counts and visit duration</li>
              <li>No cookies, no persistent identifier, no cross-site tracking</li>
              <li>Documented, and auditable in open source</li>
            </ul>
            <p><strong>Cons</strong>:</p>
            <ul className={dashList}>
              <li>The position that no consent is needed rests on the argument that a daily salted hash including an IP is not personal data. Whether that holds for your deployment is for your DPO to assess</li>
              <li>Identity resets every day, so multi-day visits are split</li>
            </ul>
            <p><strong>Sealmetrics&apos; approach</strong>:</p>
            <p>Sealmetrics identifies sessions with a hash of standard device characteristics computed in the browser, never written to the device and re-keyed on the server with a daily salt that is then destroyed, so it rotates every day. <strong>The visitor&apos;s IP is never used to derive it.</strong> We don&apos;t store IPs: they are checked in flight against a public list of automated-traffic IPs and against customer-configured IP exclusions, and are not kept or attached to any hit. Even geolocation avoids the IP: visitor country is derived from the <Link href="/docs/security-privacy/country-detection" className={link}>browser timezone</Link>.</p>
            <p><strong>Pros</strong>:</p>
            <ul className={dashList}>
              <li>No identifier derived from the IP means there is no IP-hashing argument to have</li>
              <li>Sessions cannot be linked across days</li>
              <li>The session identifier cannot be reconstructed once rotated, not even by Sealmetrics</li>
            </ul>
            <p><strong>Cons</strong>:</p>
            <ul className={dashList}>
              <li>No unique visitors, by design (see <Link href="/docs/reports/definitions" className={link}>Metrics Reference</Link>)</li>
              <li>Closed source, so you verify by network inspection and documentation rather than by reading the code</li>
              <li>Smaller community than Plausible</li>
            </ul>
            <h3 className={h3}>IP Address Handling</h3>
            <p>This is the sharpest technical distinction, and it deserves to be stated precisely rather than dramatically.</p>
            <p><strong>Plausible</strong> (from its <a href="https://plausible.io/data-policy" className={link} target="_blank" rel="noopener noreferrer">data policy</a>):</p>
            <pre className={pre}><code>{"1. Receive request with IP address and User-Agent\n2. Hash(daily salt + domain + IP + User-Agent) → daily visitor identifier\n3. Derive approximate location (country, region, city) from the IP;\n   raw IP and User-Agent are not stored\n4. Rotate and delete the salt every 24 hours"}</code></pre>
            <p><strong>Sealmetrics</strong>:</p>
            <pre className={pre}><code>{"1. Receive request with IP address\n2. Check the IP against the bot-IP list and account IP exclusions, in memory\n3. Discard the IP — it is never written anywhere, never hashed into an identifier,\n   and never used for geolocation\n4. Session identifier is a device-characteristics hash, re-keyed daily; country comes from timezone"}</code></pre>
            <p><strong>What this means in practice</strong>: Plausible&apos;s design is privacy-preserving and documented. Sealmetrics&apos; design removes the need to defend an IP-derived identifier. If your DPO&apos;s position is &quot;no identifier may be derived from an IP address&quot;, Plausible&apos;s published design does not meet that requirement and Sealmetrics&apos; does. If your DPO accepts the daily-salted-hash reasoning, this difference will not decide your purchase, and you should choose on features and price instead.</p>
            <h2 className={h2}>Privacy &amp; GDPR Comparison</h2>
            <h3 className={h3}>Consent Requirements</h3>
            <p><strong>Plausible&apos;s position</strong>: Plausible states &quot;No cookie banner required&quot; and describes its analytics as using no cookies and no personal data (<a href="https://plausible.io/privacy-focused-web-analytics" className={link} target="_blank" rel="noopener noreferrer">privacy-focused web analytics</a>).</p>
            <p><strong>Sealmetrics&apos; position</strong> (our self-assessment): no consent banner required for its own analytics, on the basis that:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>No IP-derived identifier</strong>: nothing in the pipeline is derived from an IP address</li>
              <li><strong>Ephemeral identifier</strong>: the session identifier rotates daily and, once rotated, not even Sealmetrics can reconstruct it; that short-lived pseudonymised data relies on legitimate interest, GDPR Article 6(1)(f)</li>
              <li><strong>Purpose limitation</strong>: analytics only, never advertising, never data sales</li>
              <li><strong>Data minimisation</strong>: per-hit log purged after one day; reports are always aggregated</li>
              <li><strong>Published self-assessments</strong> against <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL</Link> (France), <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>TDDDG</Link> (Germany), <Link href="/docs/compliance/italy-garante-self-assessment" className={link}>Garante</Link> (Italy), <Link href="/docs/compliance/uk-pecr-self-assessment" className={link}>UK PECR</Link> and <Link href="/docs/compliance/switzerland-fadp-self-assessment" className={link}>Swiss FADP</Link></li>
            </ol>
            <p>Sealmetrics also publishes a full analysis of the <Link href="/docs/compliance/omnibus" className={link}>EU Digital Omnibus</Link> and its impact on analytics, plus a <Link href="/docs/compliance/subprocessors" className={link}>subprocessor list</Link> and <Link href="/docs/compliance/data-subject-rights" className={link}>data subject rights</Link> documentation.</p>
            <h3 className={h3}>Retention and the CNIL Exemption</h3>
            <p>The CNIL&apos;s criteria for consent-exempt audience measurement include a retention limit: collected data must not be kept beyond 25 months. Sealmetrics applies 24 months, fixed, on every plan. Plausible&apos;s pricing table lists &quot;No retention limit&quot; on its plans (<a href="https://plausible.io/#pricing" className={link} target="_blank" rel="noopener noreferrer">pricing</a>), which is a genuine advantage if you want multi-year history. If you rely on the CNIL exemption to run without a banner in France, check how long your account keeps data and whether that fits the 25-month criterion.</p>
            <h3 className={h3}>Germany (TDDDG §25)</h3>
            <p>§25 TDDDG (renamed from TTDSG in May 2024) requires consent for storing or accessing information on a user&apos;s device. Neither tool stores anything on the device. Sealmetrics&apos; reading is that no consent is needed, but it is an open question: the DSK does not extend the §25(2) exemption to audience measurement, and reading device properties via JavaScript may count as &quot;access&quot; under §25(1) (EDPB Guidelines 2/2023 read access broadly), so check with your DPO or counsel. See the <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>TDDDG self-assessment</Link> for the full argument.</p>
            <h2 className={h2}>Feature Comparison</h2>
            <p>Plausible column checked on 3 December 2026 against its <a href="https://plausible.io/#pricing" className={link} target="_blank" rel="noopener noreferrer">pricing</a>, <a href="https://plausible.io/docs/subscription-plans" className={link} target="_blank" rel="noopener noreferrer">plans</a> and <a href="https://plausible.io/data-policy" className={link} target="_blank" rel="noopener noreferrer">data policy</a> pages, unless another source is linked.</p>
            <h3 className={h3}>Core Analytics Metrics</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Metric</th><th className={th}>Plausible</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Real-time data</strong></td><td className={td}>Yes (<a href="https://plausible.io/docs/realtime-dashboard" className={link} target="_blank" rel="noopener noreferrer">realtime dashboard</a>)</td><td className={td}>Yes (typically under 2 minutes)</td></tr>
                    <tr><td className={td}><strong>Pageviews</strong></td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                    <tr><td className={td}><strong>Unique visitors</strong></td><td className={td}>Yes (daily identifier)</td><td className={td}>Not tracked, by design</td></tr>
                    <tr><td className={td}><strong>Visit duration</strong></td><td className={td}>Yes</td><td className={td}>No</td></tr>
                    <tr><td className={td}><strong>Bounce rate</strong></td><td className={td}>Yes</td><td className={td}>Yes (computed in aggregate)</td></tr>
                    <tr><td className={td}><strong>Traffic sources, referrers, UTM campaigns</strong></td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                    <tr><td className={td}><strong>Device / browser / OS</strong></td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                    <tr><td className={td}><strong>Geographic data</strong></td><td className={td}>Country, region, city (from the IP)</td><td className={td}>Country only (from the timezone)</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Notable differences</strong>:</p>
            <ul className={dashList}>
              <li>Plausible reports <strong>unique visitors</strong> and <strong>visit duration</strong>; Sealmetrics does not, because both rely on an identifier that groups a visitor&apos;s events. Sealmetrics uses <Link href="/docs/reports/definitions" className={link}>entrances</Link> as the audience-size signal instead.</li>
              <li>Sealmetrics <strong>does</strong> report bounce rate and engagement rate, computed in aggregate from pageviews per session.</li>
              <li>Plausible offers finer geographic granularity (region and city) because it uses the IP for location. Sealmetrics is country-only as a direct consequence of its timezone-based approach.</li>
            </ul>
            <h3 className={h3}>Analysis &amp; Attribution</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Feature</th><th className={th}>Plausible</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Goals and custom events</strong></td><td className={td}>All plans</td><td className={td}>All plans</td></tr>
                    <tr><td className={td}><strong>Revenue attribution</strong></td><td className={td}>Business plan</td><td className={td}>All plans</td></tr>
                    <tr><td className={td}><strong>Funnels</strong></td><td className={td}>Business plan</td><td className={td}>All plans</td></tr>
                    <tr><td className={td}><strong>User journeys</strong></td><td className={td}>Business plan</td><td className={td}>No</td></tr>
                    <tr><td className={td}><strong>Custom properties</strong></td><td className={td}>Business plan, scalar values only, up to 30 per event (<a href="https://plausible.io/docs/custom-props/introduction" className={link} target="_blank" rel="noopener noreferrer">docs</a>)</td><td className={td}>All plans, on conversions and micro-conversions</td></tr>
                    <tr><td className={td}><strong>Line items per conversion</strong></td><td className={td}>Not accepted: arrays and objects are rejected (<a href="https://plausible.io/docs/custom-props/introduction" className={link} target="_blank" rel="noopener noreferrer">docs</a>)</td><td className={td}><code className={code}>items[]</code> array per conversion</td></tr>
                    <tr><td className={td}><strong>Saved segments</strong></td><td className={td}>All plans</td><td className={td}>Yes</td></tr>
                    <tr><td className={td}><strong>Custom channel grouping</strong></td><td className={td}>—</td><td className={td}>Drafts → test → publish, with CSV import/export</td></tr>
                    <tr><td className={td}><strong>Content grouping</strong></td><td className={td}>—</td><td className={td}>Yes</td></tr>
                    <tr><td className={td}><strong>Data retention</strong></td><td className={td}>No retention limit listed</td><td className={td}>24 months</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Key differences</strong>:</p>
            <ul className={dashList}>
              <li>Sealmetrics includes funnels, revenue and custom properties on <strong>every</strong> plan; Plausible includes them on Business. User journeys are a Plausible feature: Sealmetrics has no path-analysis report.</li>
              <li>Sealmetrics&apos; <Link href="/docs/platform/settings/tracking/channel-grouping" className={link}>custom channel grouping</Link> lets you define your own marketing channels on top of the default ones, test a rule against a sample visit with the same engine the pixel uses, and publish only when you&apos;re ready.</li>
              <li><strong>Custom properties are not the same feature on both platforms.</strong> Plausible&apos;s documentation states that properties accept strings, numbers and booleans, and that arrays and objects are not accepted. Sealmetrics accepts an <code className={code}>items</code> array of objects, so a single purchase carries one row per line item: 
                <pre className={pre}><code>{"sealmetrics.conv('purchase', 149.99, {\n  currency: 'EUR',\n  payment_method: 'credit_card',\n  items: [\n    { product_name: 'Camiseta', price: 19.95, quantity: 2, category: 'Ropa' },\n    { product_name: 'Pantalón', price: 49.99, quantity: 1, category: 'Ropa' }\n  ]\n});"}</code></pre>
               On Plausible you would flatten this by hand into <code className={code}>product_1</code>, <code className={code}>product_2</code> and so on, which breaks down as soon as orders have a variable number of lines and counts against the 30-property limit. See <Link href="/docs/implementation/custom-properties/event-properties" className={link}>event properties</Link> and the <Link href="/docs/reports/properties" className={link}>Properties report</Link>.</li>
              <li><strong>Plausible attaches properties to pageviews; Sealmetrics doesn&apos;t.</strong> Sealmetrics properties ride on <code className={code}>conv()</code> and <code className={code}>micro()</code> calls, and pageviews are segmented with <Link href="/docs/platform/settings/tracking/content-grouping" className={link}>content grouping</Link> instead — a fixed dimension rather than free-form keys. To segment content traffic by author or article type with no conversion involved, Plausible is the more direct fit.</li>
            </ul>
            <h3 className={h3}>AI &amp; Agent Capabilities</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Capability</th><th className={th}>Plausible</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>MCP integration for AI assistants</strong></td><td className={td}>All plans; 300 calls/hour on Starter and Growth, 600 on Business, shared with the API</td><td className={td}><Link href="/docs/integrations/mcp-server" className={link}>Hosted MCP server</Link>, all plans</td></tr>
                    <tr><td className={td}><strong>Natural-language chat and reports inside the product</strong></td><td className={td}>—</td><td className={td}><Link href="/docs/lens" className={link}>LENS AI</Link></td></tr>
                    <tr><td className={td}><strong>EU-hosted LLM inference</strong></td><td className={td}>—</td><td className={td}><Link href="/docs/billing/seal-ai-private" className={link}>Seal AI Private</Link> (Paris, no prompt retention)</td></tr>
                    <tr><td className={td}><strong>Bring your own LLM key</strong></td><td className={td}>—</td><td className={td}>Anthropic, OpenAI, Gemini, DeepSeek</td></tr>
                    <tr><td className={td}><strong>AI-assisted install</strong></td><td className={td}>—</td><td className={td}><Link href="/docs/integrations/agentic-package" className={link}>Agentic package</Link></td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>What this looks like in practice</strong>: connect <code className={code}>https://mcp.sealmetrics.com/mcp</code> to Claude, ChatGPT, Cursor or Codex and ask <em>&quot;why did conversions drop last week?&quot;</em> or <em>&quot;which of my top 3 campaigns has the best conversion rate?&quot;</em> and get an answer from your live data. Connections are OAuth-based, scoped to a single site, and revocable from <Link href="/docs/platform/settings/account/connected-apps" className={link}>Connected Apps</Link>. Plausible&apos;s plans also include an MCP integration, so both tools can be queried from an AI assistant; the difference is what sits on top (LENS chat and reports, EU-hosted inference) and the data underneath (revenue, line items, channel rules).</p>
            <h3 className={h3}>Integrations &amp; Technical</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Feature</th><th className={th}>Plausible</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Script size</strong> (measured 3 Dec 2026)</td><td className={td}>1.3 KB gzipped / 2.8 KB</td><td className={td}>2.2 KB</td></tr>
                    <tr><td className={td}><strong>Self-hosted option</strong></td><td className={td}>Yes, Community Edition</td><td className={td}>No (cloud only)</td></tr>
                    <tr><td className={td}><strong>Google Search Console</strong></td><td className={td}>Native integration (<a href="https://plausible.io/docs/google-search-console-integration" className={link} target="_blank" rel="noopener noreferrer">docs</a>)</td><td className={td}>Via MCP, not a native connector</td></tr>
                    <tr><td className={td}><strong>Data Studio</strong></td><td className={td}>Connector on Business</td><td className={td}>Official connector</td></tr>
                    <tr><td className={td}><strong>BigQuery export</strong></td><td className={td}>—</td><td className={td}><Link href="/integrations/bigquery" className={link}>Yes</Link></td></tr>
                    <tr><td className={td}><strong>Raw event export</strong></td><td className={td}>Scheduled exports on Enterprise</td><td className={td}>CSV / JSON exports</td></tr>
                    <tr><td className={td}><strong>Webhooks</strong></td><td className={td}>—</td><td className={td}><Link href="/docs/platform/settings/integrations/webhooks" className={link}>Scale and above</Link></td></tr>
                    <tr><td className={td}><strong>Email reports</strong></td><td className={td}>All plans (email and Slack)</td><td className={td}>Yes</td></tr>
                    <tr><td className={td}><strong>Stats API</strong></td><td className={td}>Business plan, 600 requests/hour</td><td className={td}>All plans, 240–480 requests/minute (<Link href="/docs/api/rate-limits" className={link}>rate limits</Link>)</td></tr>
                    <tr><td className={td}><strong>Sites API</strong></td><td className={td}>Enterprise</td><td className={td}>All plans</td></tr>
                    <tr><td className={td}><strong>Google Analytics import</strong></td><td className={td}>Yes</td><td className={td}>No</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Key differences</strong>:</p>
            <ul className={dashList}>
              <li>Plausible has a <strong>native Google Search Console integration</strong>; Sealmetrics does not — you combine the two through the <Link href="/docs/web-analytics-prompts" className={link}>web analytics prompts for MCP</Link>, which is more flexible but less turnkey.</li>
              <li>Sealmetrics&apos; API is included on every plan with per-minute limits; Plausible&apos;s Stats API is on Business, with an hourly allowance. If you&apos;re building on top of the data, this is a practical difference.</li>
            </ul>
            <h3 className={h3}>Team, Access &amp; Governance</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Feature</th><th className={th}>Plausible</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Sites included</strong></td><td className={td}>1 / 3 / 10 (Starter / Growth / Business); more on Enterprise</td><td className={td}><strong>Unlimited on every plan</strong></td></tr>
                    <tr><td className={td}><strong>Team members</strong></td><td className={td}>Solo / 3 / 10; more on Enterprise</td><td className={td}><strong>Unlimited on every plan</strong></td></tr>
                    <tr><td className={td}><strong>Shared links and embedded dashboards</strong></td><td className={td}>Growth and above</td><td className={td}><Link href="/docs/api/shared-dashboards" className={link}>API only</Link>, no dashboard UI</td></tr>
                    <tr><td className={td}><strong>SSO (SAML)</strong></td><td className={td}>Enterprise</td><td className={td}>Not available</td></tr>
                    <tr><td className={td}><strong>IP allowlist for account access</strong></td><td className={td}>—</td><td className={td}>Yes</td></tr>
                    <tr><td className={td}><strong>Audit log</strong></td><td className={td}>—</td><td className={td}>Scale and above</td></tr>
                </tbody>
              </table>
            </div>
            <p>The site and seat limits are worth dwelling on. An agency with 40 client sites needs a custom Enterprise plan on Plausible; on Sealmetrics, 40 sites are included in every plan. That closes part of the raw price gap for multi-site buyers.</p>
            <h3 className={h3}>Data Quality &amp; Bot Filtering</h3>
            <p>Sealmetrics runs a <Link href="/docs/security-privacy/bot-detection" className={link}>multi-layer bot detection system</Link>: known-bot User-Agents, the public bot-IP list checked in memory, and request validation. Bots are filtered out of your reports. We have not compared Plausible&apos;s bot filtering and make no claim about it.</p>
            <h2 className={h2}>Pricing Comparison</h2>
            <h3 className={h3}>Plausible Pricing (checked 3 December 2026)</h3>
            <p>From the <a href="https://plausible.io/#pricing" className={link} target="_blank" rel="noopener noreferrer">pricing table</a>, at the entry tier of up to 10k monthly pageviews, billed monthly:</p>
            <ul className={dashList}>
              <li>Starter: <strong>$9/month</strong> — one site, email/Slack reports, Google Analytics import, goals and custom events, saved segments, AI integration</li>
              <li>Growth: <strong>$14/month</strong> — up to 3 sites and 3 team members, shared links, embedded dashboards</li>
              <li>Business: <strong>$19/month</strong> — up to 10 sites and 10 team members, custom properties, Stats API, Data Studio connector, eCommerce revenue attribution, funnels and user journeys</li>
              <li>Enterprise: custom — Sites API, SSO, managed proxy, scheduled raw event exports, priority support</li>
            </ul>
            <p><strong>Notes</strong>, from the <a href="https://plausible.io/docs/subscription-plans" className={link} target="_blank" rel="noopener noreferrer">plans documentation</a>: pricing scales with total pageviews and custom events across the team; yearly billing saves two months; every plan has a 30-day free trial with no credit card; 15% discount on annual Business plans for nonprofits, education and open-source projects. The Community Edition is free to self-host.</p>
            <h3 className={h3}>Sealmetrics Pricing</h3>
            <p><strong>Volume-based plans</strong>, all with unlimited sites and unlimited users (<Link href="/pricing" className={link}>pricing</Link>):</p>
            <ul className={dashList}>
              <li>Free start: the first <strong>1M events</strong> are free in total, with no card and the same features as Growth</li>
              <li>Growth: <strong>€599/month</strong> (5M events) — <strong>€499/month</strong> annually</li>
              <li>Scale: <strong>€1,079/month</strong> (15M events) — <strong>€899/month</strong> annually</li>
              <li>Enterprise: custom (unlimited events)</li>
            </ul>
            <p><strong>Notes</strong>: 24-month retention on all plans; no per-event overage invoice; LENS AI with your own model key included everywhere; <Link href="/docs/billing/seal-ai-private" className={link}>Seal AI Private</Link> is an add-on on Growth and included on Scale and Enterprise; webhooks and audit logs from Scale; annual billing saves two months. Full breakdown in the <Link href="/docs/billing/features-comparison" className={link}>features comparison</Link>.</p>
            <h3 className={h3}>Being Honest About the Gap</h3>
            <p>At list price these products are far apart, and no amount of feature comparison makes €499/month the obvious choice over $19/month for a personal site or a small business. The gap narrows when you account for:</p>
            <ul className={dashList}>
              <li><strong>Sites and seats</strong>: 40 sites and 25 users is a custom Enterprise plan on Plausible and included in every Sealmetrics plan</li>
              <li><strong>Gated features</strong>: funnels, revenue, custom properties and the API are Business-tier on Plausible and standard on Sealmetrics</li>
              <li><strong>Line items and channel rules</strong>: no Plausible equivalent at any price</li>
              <li><strong>Volume</strong>: Plausible&apos;s price rises with pageview tiers, so the headline tiers apply to small sites</li>
            </ul>
            <p>It does not close entirely, and it shouldn&apos;t. If you want a fast, private pageview dashboard for a blog, buy Plausible.</p>
            <h2 className={h2}>Use Case Recommendations</h2>
            <h3 className={h3}>When Plausible is the Better Choice</h3>
            <p><strong>Personal sites, blogs and small businesses</strong> — under a few hundred thousand pageviews, one or two sites, a budget measured in tens of euros. Plausible is excellent here and Sealmetrics is not the right tool.</p>
            <p><strong>Open-source advocates and self-hosters</strong> — full auditability, no vendor, no per-event cost. If you can run the infrastructure, the self-hosted Community Edition is free and completely transparent. Sealmetrics has no self-hosted option at all.</p>
            <p><strong>Developer tools and API companies</strong> — simple metrics, a technical audience that trusts open source, no need for revenue attribution.</p>
            <p><strong>Teams that need multi-year history</strong> — Plausible lists no retention limit; Sealmetrics keeps 24 months. If you rely on the CNIL exemption, check the retention criterion above.</p>
            <h3 className={h3}>When Sealmetrics is the Better Choice</h3>
            <p><strong>EU eCommerce with real revenue at stake</strong> — funnels, item-level properties, revenue attribution by channel, custom channel rules and BigQuery export, all in every plan.</p>
            <p><strong>B2B SaaS with long sales cycles</strong> — 24 months of aggregated history, with micro-conversions and custom properties measured without identifying a person.</p>
            <p><strong>Agencies and multi-brand groups</strong> — unlimited sites and users, organizations with per-site scoping and audit logs. Note the trade-off: Plausible offers shared links and embedded dashboards from its Growth plan as a finished feature. Sealmetrics exposes shared-dashboard endpoints in the API but ships no UI for them, so client-facing reporting in practice means Data Studio, the API, or giving the client a login.</p>
            <p><strong>Teams that want AI over their analytics</strong> — LENS for natural-language questions and reports, the MCP server so your existing AI assistant reads live data, and EU-hosted inference if sending prompts to a US provider is not acceptable.</p>
            <p><strong>Enterprises with a strict DPO</strong> — a legal basis that never touches an IP-derived identifier, published self-assessments against five regulators, analytics data hosted and processed only in the EU (Dublin), IP allowlists and audit logs.</p>
            <h2 className={h2}>Migration Guide</h2>
            <h3 className={h3}>From Google Analytics to Either Tool</h3>
            <p><strong>Parallel tracking period</strong>: 30 days recommended.</p>
            <p><strong>Step 1: Install alongside GA4</strong></p>
            <pre className={pre}><code>{"<!-- Keep existing Google Analytics -->\n<script async src=\"https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID\"></script>\n\n<!-- Plausible -->\n<script defer data-domain=\"yourdomain.com\" src=\"https://plausible.io/js/script.js\"></script>\n\n<!-- OR Sealmetrics -->\n<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p><strong>Step 2: Verify data quality</strong> (14 days) — compare traffic volumes, check conversion tracking, validate geographic data, test custom events.</p>
            <p><strong>Step 3: Decide on Google Analytics</strong> — once the new tool is verified, remove the tracking code, and review whether your consent banner is still needed for other tags.</p>
            <p>Plausible can <a href="https://plausible.io/docs/google-analytics-import" className={link} target="_blank" rel="noopener noreferrer">import historical Google Analytics data</a>. Sealmetrics cannot, so export what you need from GA4 first. Sealmetrics does provide a <Link href="/docs/ga4-migration" className={link}>GA4 migration guide</Link> and a <Link href="/docs/guides/ga4-migration-checklist" className={link}>migration checklist</Link>.</p>
            <h3 className={h3}>From Plausible to Sealmetrics</h3>
            <p><strong>Reasons to migrate</strong>:</p>
            <ul className={dashList}>
              <li>You&apos;ve outgrown Plausible&apos;s site or seat limits</li>
              <li>You need revenue attribution and funnels on every plan</li>
              <li>Your DPO objects to an IP-derived identifier</li>
              <li>You want in-product AI analysis, webhooks or BigQuery</li>
              <li>You need custom channel grouping or content grouping</li>
            </ul>
            <p><strong>Process</strong>:</p>
            <p><strong>Step 1: Run both in parallel</strong></p>
            <pre className={pre}><code>{"<script defer data-domain=\"yourdomain.com\" src=\"https://plausible.io/js/script.js\"></script>\n<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p><strong>Step 2: Compare for 14+ days.</strong> Expect the numbers to differ, and expect the differences to be explainable rather than dramatic: neither tool depends on a cookie banner for its own analytics. The typical sources of variance are session-window definitions (Sealmetrics uses a ~2-hour inactivity window), bot filtering, and the fact that Plausible&apos;s unique-visitor count has no Sealmetrics equivalent — compare entrances to visits, not to unique visitors.</p>
            <p><strong>Step 3: Instrument conversions.</strong> This is the real work of the migration. Add <code className={code}>sealmetrics.conv(&apos;purchase&apos;, amount)</code> and <code className={code}>sealmetrics.micro(&apos;add_to_cart&apos;)</code> calls, then verify with <Link href="/docs/getting-started/see-your-data-flow" className={link}>setup verification</Link>.</p>
            <p><strong>Step 4: Remove Plausible</strong> and export your historical reports first — data cannot be migrated between platforms.</p>
            <h2 className={h2}>Conclusion: Plausible vs Sealmetrics in 2026</h2>
            <p>Both are privacy-first alternatives to cookie-based analytics. The choice is less about privacy than about scope and scale.</p>
            <p><strong>Choose Plausible if</strong>:</p>
            <ul className={dashList}>
              <li>Budget is the deciding factor</li>
              <li>You value open source and want the self-hosting option</li>
              <li>One to ten sites, a small team, simple metrics</li>
              <li>You want multi-year retention</li>
              <li>Your DPO accepts a daily salted identifier derived from IP + User-Agent</li>
            </ul>
            <p><strong>Choose Sealmetrics if</strong>:</p>
            <ul className={dashList}>
              <li>You need revenue attribution, funnels and line-item data on every plan</li>
              <li>You run many sites or a large team and want that unmetered</li>
              <li>You want AI over your analytics inside the product, with EU-hosted inference</li>
              <li>You need webhooks, BigQuery, custom channel rules or audit logs</li>
              <li>Your DPO requires that no identifier be derived from an IP address</li>
            </ul>
            <p><strong>The honest summary</strong>: Plausible is the better product for most small sites, and its price makes that easy to recommend. Sealmetrics is the better fit for EU businesses where analytics drives revenue decisions and where a team works in the tool every day.</p>
          </div>

          <CommercialModule hook="Need revenue attribution, line items and unlimited sites without an IP-derived identifier? Compare it on your own traffic." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Frequently Asked Questions" />
        </div>
      </article>
    </V5Page>
  );
}
