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
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/cookieless-tracking-technical-deep-dive.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 */

const SLUG = "cookieless-tracking-technical-deep-dive";
const URL = `/blog/${SLUG}`;
const HEADLINE = "How Session-Based Tracking Works: Cookieless Architecture Explained";
const DESCRIPTION =
  "How session-based tracking replaces cookies: the daily-rotating session identifier, no IP storage, retention and data flow in Sealmetrics' architecture.";
const OG_DESCRIPTION =
  "How session-based tracking replaces cookies: the daily-rotating session identifier, no IP storage, retention and data flow in Sealmetrics' architecture.";

export const metadata: Metadata = {
  title: "How Session-Based Cookieless Tracking Works",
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
    "question": "How does Sealmetrics work without cookies?",
    "answer": "Sealmetrics computes a session identifier in the browser from a hash of standard device characteristics. It is never stored on the device; before anything is stored, the server re-keys it with a daily salt that is destroyed on rotation, so the stored identifier changes every day and two days of the same device cannot be re-linked — not even by Sealmetrics. A session ends after about 2 hours of inactivity."
  },
  {
    "question": "Why doesn't Sealmetrics store IP addresses?",
    "answer": "IP addresses are personal data under the GDPR, hashed or not. We don't store IPs: to filter bots we check the IP in flight against a public list of automated-traffic IPs, and don't keep it. No analytics metric is calculated from an IP."
  },
  {
    "question": "Can I track returning visitors with Sealmetrics?",
    "answer": "No. The stored identifier changes every day and is never used to link one visit to another. Each entrance is counted on its own — there is no returning-visitor metric. That is the trade-off that keeps the data minimal."
  },
  {
    "question": "How does Sealmetrics handle bot traffic?",
    "answer": "Bots are filtered before data reaches your reports: the IP is checked in flight against a public list of automated-traffic IPs (and not kept), user agents are matched against known bot signatures, bursts of pageviews are detected, and requests are validated with an HMAC token and domain authorization. See bot detection."
  },
  {
    "question": "What if JavaScript is disabled in the visitor's browser?",
    "answer": "Then that visit isn't measured. Sealmetrics counts visits through its JavaScript tracker (plus Shopify order webhooks for orders); there is no server-side capture of pageviews, so a browser with JavaScript disabled — or an ad blocker that stops the tracker — hides that visit. Unlike consent loss, this doesn't depend on a banner."
  },
  {
    "question": "How does Sealmetrics handle GDPR data subject requests?",
    "answer": "Sealmetrics stores no IPs and no persistent IDs, and the session identifier cannot be reconstructed after the daily rotation. In practice, a data subject request cannot be matched to a person (GDPR Article 11): there is no stored record that can be linked to the requester, the per-hit log is purged after one day, and reports are aggregated."
  },
  {
    "question": "Can I integrate Sealmetrics with my other tools?",
    "answer": "Yes. The REST API returns your reports as JSON on every plan, for example: There are also CSV exports, a BigQuery integration, webhooks (Scale and above) and an MCP server."
  },
  {
    "question": "How accurate is Sealmetrics compared to Google Analytics?",
    "answer": "Sealmetrics also measures the visitors a cookie-based tool loses to the banner, so in EU markets it typically reports more traffic — by an amount specific to your site. At Incapto, GA4 did not record 29% of real visits over 48 days, while Sealmetrics recorded 95.7% of real online orders (case study). Measure your own gap by running both for 30 days and checking each against a source neither controls."
  },
  {
    "question": "What about subdomains?",
    "answer": "Sessions continue across subdomains of the same site without the cookie-scoping work cookie-based tools need, because the session identifier is computed the same way on every page load."
  },
  {
    "question": "How does the architecture support GDPR compliance?",
    "answer": "Sealmetrics is designed to comply with the GDPR; that is our self-assessment, not a certification."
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
const code = "font-mono text-[0.9em] bg-v5-paper-white px-1 rounded-v5-sm [overflow-wrap:anywhere]";
const pre = "font-mono text-[0.85rem] leading-[1.6] bg-v5-night text-v5-text-dark p-4 rounded-v5 overflow-x-auto";
const quote = "border-l-2 border-warm-200 pl-5 text-text-secondary";

export default function CookielessTrackingTechnicalDeepDivePage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Session-based tracking explained" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Technical",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Session-based tracking explained", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr"] })} />

      <article className="pt-12 pb-28 bg-v5-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Technical
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="12 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            How session-based tracking replaces cookies: a session identifier computed in the browser and re-keyed daily, no IP storage, aggregated reports and 24-month retention.
          </p>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <h2 className={h2}>Introduction</h2>
            <p><strong>The problem</strong>: cookie-based analytics loses the visitors who drop out at the banner through <Link href="/blog/cookie-banner-ghosting-data-loss" className={link}>cookie rejections and banner ghosting</Link> — how many depends on your sector, brand strength and traffic sources. Cookieless analytics measures them by working without cookies, without a consent banner for its own analytics and without storing IP addresses.</p>
            <p><strong>What you&apos;ll learn</strong>:</p>
            <ul className={dashList}>
              <li>How cookieless tracking works technically</li>
              <li>Why it measures the visits cookie-based tools miss</li>
              <li>The session-based architecture behind Sealmetrics</li>
              <li>Implementation differences from cookie-based analytics</li>
              <li>The legal position: minimal, pseudonymised data under legitimate interest (Art. 6(1)(f))</li>
            </ul>
            <p><strong>Key takeaways</strong>:</p>
            <ul className={dashList}>
              <li>Cookieless tracking uses session identifiers instead of persistent cookies</li>
              <li>Nothing stored on the device and no data that identifies anyone (no consent banner needed for Sealmetrics&apos; own analytics, self-assessed; in Germany an open question — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link>)</li>
              <li>24-month retention on aggregated, non-identifying reports</li>
              <li>Sealmetrics measures the visits a cookie-based tool loses to the banner: <Link href="/blog/cookie-banner-ghosting-data-loss" className={link}>ghosted users</Link> and cookie rejecters</li>
            </ul>
            <p>For an overview, see the <Link href="/blog/cookieless-analytics-guide" className={link}>cookieless analytics guide</Link>.</p>
            <h2 className={h2}>How Cookies Work (and Where They Fall Short)</h2>
            <h3 className={h3}>The Cookie-Based Approach</h3>
            <p>Cookie-based analytics tools set a first-party cookie with a unique identifier and send it with every hit. GA4&apos;s <code className={code}>_ga</code> cookie, for example, lasts two years by default (<a href="https://support.google.com/analytics/answer/11397207" className={link} target="_blank" rel="noopener noreferrer">Google, cookie usage</a>, checked 3 December 2026). Simplified:</p>
            <pre className={pre}><code>{"// Cookie-based approach (simplified, not any vendor's code)\n// A cookie that persists across visits\ndocument.cookie = \"client_id=\" + generateUUID() + \"; max-age=63072000\"; // 2 years\n\n// Every hit carries the same client ID\nsendHit({ clientId: getCookie('client_id'), page: location.href });"}</code></pre>
            <p><strong>What happens</strong>:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>JavaScript runs on page load</li>
              <li>Creates a persistent cookie on the device</li>
              <li>Sends the cookie value with every pageview</li>
              <li>The server ties hits from the same browser together across visits</li>
            </ol>
            <h3 className={h3}>Why This Falls Short in the EU</h3>
            <p><strong>Cookie rejection</strong>: many EU visitors reject the consent banner <strong>Banner ghosting</strong>: a large share of visitors ignore consent banners entirely, making no choice — usually a bigger group than the rejecters <strong>Browser restrictions</strong>: Safari&apos;s ITP caps script-set cookies at 7 days (<a href="https://webkit.org/tracking-prevention/" className={link} target="_blank" rel="noopener noreferrer">WebKit</a>), so returning visitors look new after a week away</p>
            <p><strong>Result</strong>: <Link href="/blog/google-analytics-vs-sealmetrics" className={link}>cookie-based analytics loses the visitors who reject or ignore the cookie banner</Link>. The loss is smaller than the raw rejection rate — Consent Mode models part of the gap back in as estimates — and it is still enough to distort decisions, because it is not spread evenly across your channels.</p>
            <p><strong>The core issue</strong>: setting or reading a non-exempt cookie requires consent under ePrivacy Article 5(3), with the GDPR defining what valid consent is. When users reject or ignore the banner, cookie-based tracking stops.</p>
            <h2 className={h2}>Cookieless Architecture Explained</h2>
            <h3 className={h3}>The Fundamental Shift</h3>
            <p><strong>Cookie-based</strong> → one persistent ID across all visits <strong>Cookieless</strong> → no persistent ID: the stored session identifier changes every day</p>
            <pre className={pre}><code>{"COOKIE-BASED:\nVisitor arrives → cookie ID \"abc123\" stored on the device for 2 years\nSame browser returns 3 months later → same ID \"abc123\"\n= Can follow the browser over time\n\nCOOKIELESS:\nVisitor arrives (Nov 14, 2pm) → browser computes a device hash,\n  server stores a daily pseudonym \"sess_1234\"\nSession ends after ~2h of inactivity\nVisitor returns (Nov 20, 3pm) → new daily salt → different pseudonym \"sess_5678\"\n= Cannot link across days, only within a single visit\nBUT = no consent-driven loss (no banner needed for its own analytics, self-assessed)"}</code></pre>
            <h3 className={h3}>Why This Changes the Consent Question</h3>
            <p>See the <Link href="/blog/gdpr-compliant-analytics-framework" className={link}>GDPR framework guide</Link> for the full argument. In short, cookieless analytics can be designed to need no consent for its own analytics because:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>No persistent identifiers: the session identifier rotates daily and, once rotated, cannot be reconstructed</li>
              <li>No IP addresses stored</li>
              <li>Sessions reset: no cross-session profiling</li>
              <li>Nothing written to the device (standard browser properties are read only to compute the session identifier — see the <Link href="/docs/compliance/analytics-cookies-exemption" className={link}>consent exemption requirements</Link> for how ePrivacy Article 5(3) applies)</li>
            </ol>
            <p>On our own assessment, Sealmetrics measures all the traffic you lose today to the cookie banner, without one for its own analytics (Germany: open question). The short-lived pseudonymised data it handles relies on legitimate interest, GDPR Article 6(1)(f), and reports are always aggregated.</p>
            <h2 className={h2}>Session-Based Tracking Deep Dive</h2>
            <h3 className={h3}>What Is a Session Identifier?</h3>
            <p>A <strong>session identifier</strong> is computed in the browser on each page load and re-keyed daily on the server, so nothing stored links a device across days:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>In the browser</strong>: a hash of standard device characteristics (user agent, timezone, languages, screen resolution, colour depth and similar) plus the site&apos;s account ID</li>
              <li><strong>Never stored on the device</strong>: no cookies, no localStorage, no sessionStorage</li>
              <li><strong>On the server</strong>: re-keyed with a secret and a daily salt that is destroyed on rotation, and never stored as sent</li>
              <li><strong>Sent with each pageview and event</strong>, together with the page URL, the referrer and the browser timezone (used for the country, instead of the IP)</li>
            </ol>
            <p>Details of each field: <Link href="/docs/security-privacy/what-we-track#6-session-identifier" className={link}>what we track</Link>.</p>
            <h3 className={h3}>The Dual System</h3>
            <p><strong>System 1: session-ID tracking</strong> (primary)</p>
            <ul className={dashList}>
              <li>Pageviews in the same visit share the session identifier</li>
              <li>The session ends after ~2 hours of inactivity</li>
              <li>Used for session-level metrics: entrances, pages per session, bounce rate, engagement</li>
            </ul>
            <p><strong>System 2: isolated hits</strong> (fallback)</p>
            <ul className={dashList}>
              <li>If a session identifier can&apos;t be computed, the tracker still sends the pageview as an isolated hit</li>
              <li>No session linking: each one is counted as a new entrance</li>
            </ul>
            <p><strong>Result</strong>:</p>
            <ul className={dashList}>
              <li>Pageviews without a session identifier are still counted, as isolated hits</li>
              <li>Visits where the JavaScript never runs (JavaScript disabled, some ad blockers) are not measured — there is no server-side capture of pageviews</li>
            </ul>
            <h2 className={h2}>No IP Storage</h2>
            <h3 className={h3}>Why IP Storage Matters for the GDPR</h3>
            <p>IP addresses can be <strong>personal data</strong> under the GDPR (CJEU, <em>Breyer</em>, C-582/14), and hashing them is pseudonymisation, not anonymisation (Recital 26). Storing them needs a legal basis and safeguards.</p>
            <h3 className={h3}>Sealmetrics: No IP in the Analytics Data</h3>
            <p>We don&apos;t store IPs. To filter bots we check the IP in flight against a public list of automated-traffic IPs, and don&apos;t keep it.</p>
            <ul className={dashList}>
              <li>No IP in the analytics database (there is no IP column)</li>
              <li>No IP hashing</li>
              <li>No IP linked to any hit, session or metric</li>
              <li>No geolocation from the IP: country comes from the browser timezone (<Link href="/docs/security-privacy/country-detection" className={link}>country detection</Link>)</li>
            </ul>
            <pre className={pre}><code>{"GDPR chain:\nPersonal data = requires an Article 6 legal basis\nCookieless tracking with no IP = pseudonymised session ID, rotated daily\n                               = unrecoverable after rotation, reports aggregated\n                               = legitimate interest, Art. 6(1)(f)"}</code></pre>
            <p>For a fuller comparison of <Link href="/blog/cookieless-analytics-vs-cookie-based" className={link}>cookieless vs cookie-based analytics</Link>, see the technical guide.</p>
            <h2 className={h2}>Data Protection by Design</h2>
            <h3 className={h3}>The Legal Foundation</h3>
            <p><strong>GDPR Recital 26 — anonymous information</strong>:</p>
            <blockquote className={quote}>
              <p>&quot;The principles of data protection should therefore not apply to anonymous information, namely information which does not relate to an identified or identifiable natural person.&quot;</p>
            </blockquote>
            <p>Pseudonymised data is still personal data, and a daily-rotating session identifier is a pseudonym while its key and salt exist. Sealmetrics keeps that window to one day: after the rotation not even Sealmetrics can reconstruct the identifier, and reports are always aggregated.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Requirement</th><th className={th}>What it asks</th><th className={th}>How Sealmetrics does it</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>Lawful basis</td><td className={td}>Needed if personal data is processed</td><td className={td}>Legitimate interest, Art. 6(1)(f), for short-lived pseudonymised data</td></tr>
                    <tr><td className={td}>Minimal identifier</td><td className={td}>Session-only</td><td className={td}>Session identifier re-keyed daily, never stored as sent, unrecoverable after rotation</td></tr>
                    <tr><td className={td}>No IP storage</td><td className={td}>Avoid identifying data</td><td className={td}>IPs checked in flight, not stored</td></tr>
                    <tr><td className={td}>Data minimisation</td><td className={td}>Collect only what is necessary</td><td className={td}>Only what&apos;s needed to measure the visit</td></tr>
                    <tr><td className={td}>Storage limitation</td><td className={td}>Don&apos;t keep longer than needed</td><td className={td}>Per-hit log 1 day, hourly aggregates 90 days, daily aggregates 24 months</td></tr>
                    <tr><td className={td}>Transparency</td><td className={td}>Privacy policy</td><td className={td}>Disclose Sealmetrics to users</td></tr>
                    <tr><td className={td}>Contract</td><td className={td}>Processor agreement</td><td className={td}>DPA included</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className={h3}>GDPR Article 25 — Data Protection by Design and by Default</h3>
            <p>Retention is fixed for all plans and enforced by database TTLs:</p>
            <pre className={pre}><code>{"Per-hit log:               1 day\nHourly aggregates:        90 days\nDaily aggregates and\nconversion events:        24 months"}</code></pre>
            <p>Purpose: analytics and bot filtering only — never advertising, profiling or cross-site tracking.</p>
            <h2 className={h2}>How the System Fits Together</h2>
            <pre className={pre}><code>{"┌─────────────────────────────────────────────────────────┐\n│                    WEBSITE VISITOR                      │\n└────────────────────────┬────────────────────────────────┘\n                         │ page loads\n                         ▼\n┌─────────────────────────────────────────────────────────┐\n│              SEALMETRICS TRACKER (t.js)                 │\n│  1. Compute session hash (never stored on device)       │\n│  2. Collect pageview data and timezone                  │\n│  3. No cookie, no device storage                        │\n└────────────────────────┬────────────────────────────────┘\n                         │ HTTPS\n                         ▼\n┌─────────────────────────────────────────────────────────┐\n│              COLLECTION ENDPOINT (EU)                   │\n│  • Validates the request                                │\n│  • Checks the IP in flight for bots, does not keep it   │\n│  • Re-keys the session hash with the daily salt         │\n└────────────────────────┬────────────────────────────────┘\n                         ▼\n┌─────────────────────────────────────────────────────────┐\n│              AGGREGATION AND RETENTION                  │\n│  • Aggregates by date, page, source, device, country    │\n│  • Per-hit log purged after 1 day                       │\n│  • 24-month maximum on aggregates                       │\n└────────────────────────┬────────────────────────────────┘\n                         ▼\n┌─────────────────────────────────────────────────────────┐\n│              DASHBOARD, API AND EXPORTS                 │\n│  • Entrances, pageviews, bounce rate, engagement        │\n│  • Conversions and revenue, last click                  │\n│  • Exports, API, BigQuery                               │\n└─────────────────────────────────────────────────────────┘"}</code></pre>
            <p>Analytics data is hosted and processed only in the EU (Dublin).</p>
            <h2 className={h2}>Data Accuracy</h2>
            <h3 className={h3}>Where the Extra Visits Come From</h3>
            <p><strong>Cookie-based analytics</strong>: only the visitors who accept the banner are measured. Those who reject it or ignore it are lost, and browser protections such as Safari&apos;s ITP shorten what is kept for the rest. How large the gap is depends on the site — measure it side by side. In the <Link href="/case-studies/incapto" className={link}>Incapto case</Link> (one Shopify store, not a benchmark), GA4 did not record 29% of real visits.</p>
            <p><strong>Sealmetrics (cookieless)</strong>: there is no banner to reject or ignore for its own analytics. Visits whose browser runs the tracker are measured — most visits with a session identifier, and the few without one as isolated hits (each counted as a new entrance). Visits where the JavaScript never runs (JavaScript disabled, or an ad blocker that stops it) are not measured.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Metric</th><th className={th}>Cookie-based analytics</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Data capture (EU)</strong></td><td className={td}>Only visitors who consent</td><td className={td}><strong>No consent-driven loss</strong></td></tr>
                    <tr><td className={td}><strong>Consent banner</strong></td><td className={td}>Yes</td><td className={td}><strong>No for its own analytics (self-assessed)</strong></td></tr>
                    <tr><td className={td}><strong>Identifier lifetime</strong></td><td className={td}>Cookie, often up to 2 years</td><td className={td}><strong>Session, re-keyed daily</strong></td></tr>
                    <tr><td className={td}><strong>GDPR position</strong></td><td className={td}>Consent</td><td className={td}><strong>Legitimate interest, identifier unrecoverable after one day</strong></td></tr>
                </tbody>
              </table>
            </div>
            <h2 className={h2}>Comparison: Cookieless vs Cookie-Based</h2>
            <h3 className={h3}>Timeline of One Browser</h3>
            <p><strong>Cookie-based</strong></p>
            <pre className={pre}><code>{"Day 1: visit\n├─ Cookie created (e.g. 2-year expiry), stored on the device\n└─ Requires consent in the EU\n\nDay 30: same browser returns\n└─ Same visitor recognised (if the cookie survived)\n\nSafari, after 7 days without a visit:\n└─ Script-set cookie expired: counted as a new visitor"}</code></pre>
            <p><strong>Cookieless (Sealmetrics)</strong></p>
            <pre className={pre}><code>{"Day 1: visit\n├─ Session computed (in-browser hash, re-keyed daily on the server)\n├─ Nothing stored on the device; session ends after ~2h of inactivity\n└─ No consent banner for its own analytics (self-assessed)\n\nDay 1: same visitor browses 3 pages\n└─ All 3 pages in the same session\n\nDay 2: same visitor returns\n├─ New stored identifier (new daily salt)\n└─ Counted as a new entrance — no returning-visitor metric"}</code></pre>
            <h3 className={h3}>What Each Approach Answers</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Question</th><th className={th}>Cookie-based</th><th className={th}>Cookieless</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>How many visits?</td><td className={td}>Only visitors who consent</td><td className={td}><strong>Visits whatever the consent choice</strong></td></tr>
                    <tr><td className={td}>Pages per session?</td><td className={td}>On the consenting sample</td><td className={td}><strong>On all measured sessions</strong></td></tr>
                    <tr><td className={td}>Which pages and channels convert?</td><td className={td}>Biased toward visitors who accept cookies</td><td className={td}><strong>Last click, on all measured sessions</strong></td></tr>
                    <tr><td className={td}>Are users returning?</td><td className={td}>For visitors who accept cookies</td><td className={td}><strong>Not measured — each entrance counts as new</strong></td></tr>
                    <tr><td className={td}>Where do visitors from Germany go?</td><td className={td}>Only German visitors who consent</td><td className={td}><strong>German traffic, whatever the consent choice</strong></td></tr>
                </tbody>
              </table>
            </div>
            <h2 className={h2}>Conclusion: Why Cookieless Analytics Matters</h2>
            <p><strong>The problem today</strong>:</p>
            <ul className={dashList}>
              <li>Cookie-based analytics loses the visitors who reject or ignore the cookie banner, and not at random</li>
              <li>Cookie banners interrupt the first visit</li>
              <li>Decisions are made on a self-selected sample</li>
            </ul>
            <p><strong>What Sealmetrics does</strong>:</p>
            <ul className={dashList}>
              <li>Cookieless tracking measures <strong>all the traffic you lose today to the cookie banner</strong></li>
              <li>No consent banner needed for its own analytics (self-assessed)</li>
              <li>No IP storage, so no hashed-IP debate to have</li>
              <li>Reports based on visitors whatever their consent choice</li>
            </ul>
            <p><strong>Implementation</strong>:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Copy the tracking snippet</li>
              <li>Paste it in your site&apos;s <code className={code}>&lt;head&gt;</code></li>
              <li>See visits arrive in the dashboard, typically within 2 minutes</li>
            </ol>
            <p>Installation takes 5 to 30 minutes depending on the platform. The legal reasoning is set out in <Link href="/docs/compliance/gdpr-and-eprivacy" className={link}>GDPR and ePrivacy explained</Link>.</p>
          </div>

          <CommercialModule hook="Want to check the architecture on your own site? Install the tracker and inspect what it sends in your browser's network tab." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Technical Questions" />
        </div>
      </article>
    </V5Page>
  );
}
