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
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/privacy-first-analytics-2025.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 * The opening nominating block names Plausible and Matomo under the approved exception in compliance.md.
 */

const SLUG = "privacy-first-analytics-2025";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Privacy-First Analytics: Why It Matters";
const DESCRIPTION =
  "Why privacy-first, cookieless analytics matters for EU marketing teams: what consent banners cost your data, the two rules that apply, and how to migrate.";
const OG_DESCRIPTION =
  "Why privacy-first, cookieless analytics matters for EU marketing teams: what consent banners cost your data, the two rules that apply, and how to migrate.";

export const metadata: Metadata = {
  title: "Privacy-First Analytics: Why It Matters",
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
    "question": "Is privacy-first analytics GDPR-compliant?",
    "answer": "Sealmetrics is designed to comply with the GDPR: nothing stored on the device, EU-only data, aggregated reports. That is our self-assessment, not a certification. It stores no data that identifies anyone, and relies on legitimate interest, Article 6(1)(f), for its short-lived pseudonymised session data, which becomes unrecoverable after the daily rotation. The key requirements are: no identifying data stored, nothing written to the device and anything read from it kept within the audience-measurement exemption, limited retention, purpose limitation, and user rights respected. No supervisory authority certifies analytics tools, and Sealmetrics holds no ISO 27001 or SOC 2 certification."
  },
  {
    "question": "Do I need a cookie consent banner with consentless analytics?",
    "answer": "Not for Sealmetrics' own analytics, on our own assessment (in Germany an open question). The rule that mandates cookie banners is ePrivacy Article 5(3), which applies to storing or reading information on a user's device. Sealmetrics stores nothing there; it does read standard browser properties to compute a session identifier, and relies on the audience-measurement exemption for that. You should still disclose analytics in your privacy policy, offer a way to object (your site stops loading the tracker for that visitor; Sealmetrics has no opt-out API), and document what is stored and for how long."
  },
  {
    "question": "How accurate is cookieless tracking compared to cookie-based?",
    "answer": "Cookieless analytics sees the visitors cookie-based tools lose to the banner, so for traffic volume and channel mix it is more accurate in EU markets. It is less detailed for anything that needs a persistent identifier, such as cross-session user analysis."
  },
  {
    "question": "Can privacy-first analytics track conversions?",
    "answer": "Yes. Sealmetrics records conversions with revenue and line items, without cookies, and credits each one to the channel of its session (last click): Intent signals short of a conversion use sealmetrics.micro('add_to_cart'). See conversions."
  },
  {
    "question": "Does privacy-first analytics work with ad campaigns?",
    "answer": "Yes, with limits: UTM parameters work normally (source, medium, campaign). Attribution is last click, per session. Retargeting is not supported (no user-level tracking)."
  },
  {
    "question": "How does Sealmetrics handle bot traffic?",
    "answer": "User agent filtering (known bot signatures). IP check in flight against a public list of automated-traffic IPs (we don't store IPs, and don't keep it). Burst detection (too many pageviews within a few seconds). HMAC token validation and domain authorization."
  },
  {
    "question": "Can I migrate historical data from Google Analytics?",
    "answer": "No. The data models are too different. Run parallel tracking during the transition, and export the historical data you need from Google Analytics for reference."
  },
  {
    "question": "What's the performance impact on my website?",
    "answer": "Sealmetrics is light: measured on 3 December 2026, the tracker was 2.2 KB uncompressed, loaded with defer, and it needs no consent banner script of its own. See the tracker performance report."
  },
  {
    "question": "Is Sealmetrics suitable for mobile apps?",
    "answer": "Sealmetrics focuses on web analytics."
  },
  {
    "question": "How does pricing compare to Google Analytics?",
    "answer": "Google Analytics is free, but a compliant EU setup carries consent tooling, legal work and the data the banner hides. Sealmetrics pricing (volume-based, unlimited sites and users): Free start: the first 1M events, with no card. Growth: €599/month (5M events) — €499/month with annual billing. Scale: €1,079/month (15M events) — €899/month with annual billing. Enterprise: custom pricing (unlimited events). Annual billing saves two months. See Plans & Pricing for full details."
  },
  {
    "question": "What reporting features does Sealmetrics include?",
    "answer": "Included: real-time reports, country-level geography, page performance, referrer and source tracking, device and browser breakdowns, custom events and properties, conversion funnels, goals, last-click revenue attribution, API access. Not included (by design): individual user tracking, cross-site behaviour, advertising audience integration."
  },
  {
    "question": "Can I self-host Sealmetrics?",
    "answer": "No. Sealmetrics is cloud-only, with analytics data hosted and processed only in the EU (Dublin)."
  },
  {
    "question": "How does Sealmetrics handle GDPR data subject rights?",
    "answer": "Access, rectification, erasure: in practice a request cannot be matched to a person, because the session identifier is unrecoverable after the daily rotation (GDPR Article 11); the per-hit log is purged after one day. Objection: the site stops loading the tracker for visitors who object, as described in its privacy policy."
  },
  {
    "question": "What about the ePrivacy Directive?",
    "answer": "The ePrivacy Directive requires consent for storing information on, or accessing information in, user devices. Sealmetrics doesn't store anything on user devices, but it does read standard browser properties to compute its session identifier, so the question is whether that access is exempt. The CNIL's guidance exempts audience measurement that meets published criteria; Sealmetrics is designed to meet them — see our CNIL self-assessment."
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

export default function PrivacyFirstAnalytics2025Page() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Privacy-first analytics" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Guides",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Privacy-first analytics", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr", ".key-takeaways"] })} />

      <article className="pt-12 pb-28 bg-v5-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Guides
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="16 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Consent banners cost cookie-based analytics part of its data, and not at random. What privacy-first analytics is, the rules behind it, and how to move to it.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-v5-paper-white border border-warm-100 rounded-v5">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Key Takeaways</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li><strong>Browser tracking protections</strong> (Safari&apos;s ITP, Firefox&apos;s ETP) already limit cookie-based measurement; Google dropped its plan to remove third-party cookies from Chrome, so the consent banner — not the browser — is the main source of data loss in the EU</li>
              <li><strong>Cookie rejection</strong> in the EU translates into consent-driven data loss for cookie-based analytics</li>
              <li><strong>Privacy-first analytics</strong> using cookieless, consentless approaches measures the traffic the banner loses, storing nothing on the device and no data that identifies anyone</li>
              <li><strong>Sealmetrics</strong> removes cookies and IP storage, and needs no consent banner for its own analytics (our self-assessment; Germany is an open question)</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>Sealmetrics is a consentless analytics platform built for EU eCommerce and hotels losing traffic to consent banners under privacy-first analytics rules. Choose it over Plausible or Matomo when you need traffic measurement that does not depend on a banner and last-click revenue attribution across your full dataset, not just consented sessions.</p>
            <p>Browsers restrict tracking (Safari&apos;s ITP, Firefox&apos;s ETP) and European regulators keep enforcing the GDPR and the cookie rules. Privacy-first analytics is no longer a niche preference; for EU marketing teams it is a data-quality question.</p>
            <p>Cookie-based analytics tools lose data in the EU. Many visitors reject or ignore cookie consent banners — and while a rejection rate is not the same thing as a data loss rate, a real shortfall still reaches your reports, sized by your sector, your brand and your traffic mix. Privacy-first, cookieless analytics measures that traffic, with no consent record to maintain for its own analytics.</p>
            <p>This guide explains why privacy-first analytics matters, how it works technically, and how <strong>Sealmetrics</strong> combines cookieless tracking with consentless data collection.</p>
            <h2 className={h2}>What is Privacy-First Analytics?</h2>
            <p>Privacy-first analytics means web analytics designed around privacy from the start, while still producing the data a business needs. Instead of cookies, cross-site tracking and personal identifiers, it uses technical approaches that keep data minimal and aggregated.</p>
            <p>The core principle: <strong>you can measure what happens on your site without tracking individual users</strong>.</p>
            <h3 className={h3}>The Privacy-First Spectrum</h3>
            <p>Not every &quot;privacy-focused&quot; tool is built the same way. Roughly:</p>
            <p><strong>Cookie-based</strong></p>
            <ul className={dashList}>
              <li>Requires cookies for tracking</li>
              <li>Requires consent banners in the EU</li>
              <li>Data loss specific to each site, depending on sector, brand strength and traffic sources</li>
            </ul>
            <p><strong>Cookieless, with IP-derived identifiers</strong></p>
            <ul className={dashList}>
              <li>No tracking cookies</li>
              <li>Identifies visits from a hash that includes the IP address</li>
              <li>Whether consent is needed depends on how your DPO reads an IP-derived identifier</li>
            </ul>
            <p><strong>Consentless (Sealmetrics)</strong></p>
            <ul className={dashList}>
              <li>No cookies whatsoever</li>
              <li>No consent banner for its own analytics: nothing is stored on the device, and the standard browser properties the tracker reads to compute its session identifier rely on the audience-measurement exemption from ePrivacy Article 5(3) (<Link href="/docs/compliance/analytics-cookies-exemption" className={link}>criteria</Link>); self-assessed, Germany an open question</li>
              <li>No IP storage, not even hashed, and no identifier derived from the IP</li>
              <li>No consent-driven data loss</li>
            </ul>
            <p>The session identifier Sealmetrics uses rotates daily and, once rotated, not even Sealmetrics can reconstruct it.</p>
            <h2 className={h2}>Why 2025 Was the Turning Point</h2>
            <h3 className={h3}>Browsers Keep Restricting Cookies</h3>
            <p>Safari&apos;s Intelligent Tracking Prevention and Firefox&apos;s Enhanced Tracking Protection already block third-party cookies and shorten the life of some first-party ones. Google, after years of announcements, dropped its plan to remove third-party cookies from Chrome — so in Chrome the main limit on cookie-based measurement in the EU is the consent banner, not the browser.</p>
            <p>What this means practically:</p>
            <ul className={dashList}>
              <li>Cross-site tracking is unreliable across browsers</li>
              <li>Retargeting and cookie-based attribution keep losing coverage</li>
              <li>In the EU, the visitors who reject or ignore the banner are missing from cookie-based analytics</li>
            </ul>
            <p><strong>Cookieless analytics</strong> avoids both limits for measurement on your own site.</p>
            <h3 className={h3}>Enforcement Keeps Coming</h3>
            <p>European data protection authorities keep enforcing the GDPR and the cookie rules, and the CNIL in particular has fined companies over cookie consent implementations. Its position is that analytics trackers need consent unless they meet its audience-measurement criteria. That makes analytics designed to meet those criteria — consentless approaches like Sealmetrics — increasingly attractive.</p>
            <h3 className={h3}>Cookie Rejection Is High in the EU</h3>
            <p>In our experience with clients, between 40% and 60% of traffic doesn&apos;t accept cookies. And of those who do, 40% don&apos;t accept on the first pageview. Many visitors exhibit &quot;banner blindness&quot;: they ignore the banner without making any decision.</p>
            <p><strong>Resist the temptation to turn that into a loss figure.</strong> A rejection rate is measured among the people who engaged with the banner, and it is not the same as your data loss rate. Google Consent Mode v2 models part of the unconsented traffic back into your reports, and visitors who ignore a banner on one visit sometimes accept on the next. Net of both, cookie-based analytics still loses part of its data: a well-known consumer brand whose visitors arrive direct loses less, a site buying cold traffic in a privacy-sensitive vertical loses more. Measure it on your own site.</p>
            <p>The loss is not spread evenly across your channels, which means it doesn&apos;t merely shrink your reports — it reorders them.</p>
            <h3 className={h3}>Consumer Privacy Awareness</h3>
            <p>Consumer awareness of data privacy is high. A <a href="https://www.pewresearch.org/internet/2019/11/15/americans-and-privacy-concerned-confused-and-feeling-lack-of-control-over-their-personal-information/" className={link} target="_blank" rel="noopener noreferrer">2019 Pew Research Center survey of US adults</a> found that:</p>
            <ul className={dashList}>
              <li>81% think the potential risks of data collection by companies outweigh the benefits</li>
              <li>79% are very or somewhat concerned about how companies use the data they collect</li>
            </ul>
            <h2 className={h2}>The Cost of Not Being Privacy-First</h2>
            <h3 className={h3}>Data Loss</h3>
            <p>Cookie-based analytics loses data in EU markets through:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Cookie rejection</strong> — users who actively decline</li>
              <li><strong>Banner ghosting</strong> — users who ignore the banner and never decide, usually the larger group</li>
              <li><strong>Ad blockers</strong></li>
              <li><strong>Browser privacy features</strong> (Safari ITP, Firefox ETP)</li>
            </ol>
            <p>How much is not random. It tracks your sector, the strength of your brand and where your traffic comes from — the three things that determine how willing a visitor is to click &quot;Accept&quot; on a domain they may not recognise. At Incapto, a named case, GA4 missed 29% of real visits over 48 days (<Link href="/case-studies/incapto" className={link}>case study</Link>).</p>
            <p>The deeper problem isn&apos;t the volume, it&apos;s the selection. Privacy-conscious users are systematically excluded, so the picture isn&apos;t a smaller version of your audience — it&apos;s a different one.</p>
            <p><strong>Cookieless analytics</strong> like Sealmetrics removes this loss at the source, by not requiring cookies or consent for its own analytics.</p>
            <h3 className={h3}>Legal Work</h3>
            <p>A cookie banner on its own does not settle the legal questions around an analytics setup: what is processed, where, on what basis, and whether data leaves the EU. Each of those needs documentation, and someone to maintain it.</p>
            <p>Analytics that stores nothing on the device and no data that identifies anyone reduces that work: there is no consent record to prove for analytics, and the minimal data it handles becomes unrecoverable within a day.</p>
            <h3 className={h3}>Customer Experience</h3>
            <ul className={dashList}>
              <li>Cookie banners create friction on the first visit</li>
              <li>Users associate intrusive banners with the brand, not the analytics tool</li>
              <li>Technical users inspect implementations and judge companies accordingly</li>
            </ul>
            <p>Removing the banner for your analytics removes that friction while still measuring the traffic a banner would lose.</p>
            <h2 className={h2}>Three Pillars of Privacy-First Analytics</h2>
            <h3 className={h3}>Pillar 1: No Cookies (Cookieless Tracking)</h3>
            <p><strong>Cookieless analytics</strong> means no tracking cookies whatsoever — not first-party, not third-party. Visits are grouped with a temporary session identifier instead. Unlike cookies that persist across sessions, it is ephemeral and cannot follow users over time.</p>
            <h3 className={h3}>Pillar 2: No Consent Requirement (Consentless)</h3>
            <p><strong>Consentless analytics</strong> removes the need for a consent banner for your analytics. Two rules are in play, and conflating them is the most common mistake in this whole debate:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>ePrivacy, Article 5(3)</strong> — the rule that actually mandates cookie banners. It requires consent to store information on, or read information from, a user&apos;s device, unless an exemption applies. A tool that writes nothing to the browser but reads standard browser properties — as Sealmetrics does to compute its session identifier — therefore depends on the audience-measurement exemption whose criteria the CNIL has published.</li>
              <li><strong>GDPR</strong> — governs personal data, including pseudonymised data (Recital 26). A daily-rotating session identifier is a pseudonym while its key and salt exist, so it needs a legal basis — for Sealmetrics, legitimate interest, Article 6(1)(f) — and should be kept minimal and short-lived.</li>
            </ol>
            <p>This is legally coherent when:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>No data that identifies anyone is stored</strong> (no IP addresses, not even hashed; no user IDs)</li>
              <li><strong>The purpose is analytics only</strong> (not advertising, profiling, or cross-site tracking)</li>
              <li><strong>Nothing is stored on the device</strong> (no cookies, no localStorage, no sessionStorage), and whatever is read from it stays within the audience-measurement exemption criteria</li>
              <li><strong>The position is documented</strong> and can withstand a DPO&apos;s questions</li>
            </ol>
            <p><strong>Legitimate interest, kept small</strong>: Sealmetrics relies on Article 6(1)(f) for its short-lived pseudonymised operational data — the per-hit log and live session, kept one day. The salt rotates daily and the old one is destroyed, so not even Sealmetrics can reconstruct the identifier afterwards. We don&apos;t store IPs: to filter bots we check the IP in flight against a public list of automated-traffic IPs, and don&apos;t keep it (Recital 49).</p>
            <p><strong>Sealmetrics&apos; position</strong>: no IP storage, no device storage, session-level statistics only, aggregated reports. No consent banner required for its own analytics, on our self-assessment (in Germany an open question — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link>).</p>
            <h3 className={h3}>Pillar 3: No Identifying Data Stored</h3>
            <p>Some analytics tools described as privacy-friendly still store or derive identifiers from IP addresses. That matters because:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Hashed IPs are still personal data under the GDPR</strong></li>
              <li><strong>Combined with other data</strong> (user agent, screen resolution), hashed IPs can identify individuals</li>
            </ol>
            <p>Privacy-first analytics <strong>stores no IP addresses</strong> — not raw, not hashed.</p>
            <p><strong>Sealmetrics&apos; technical approach</strong>:</p>
            <ul className={dashList}>
              <li>Visitor country is derived from the <strong>browser timezone</strong> (<code className={code}>Intl.DateTimeFormat().resolvedOptions().timeZone</code>), not from the IP — see <Link href="/docs/security-privacy/country-detection" className={link}>country detection</Link></li>
              <li>Only country-level geography is stored — never city or region</li>
              <li>The IP is checked in flight for bot filtering and never stored in the analytics database (there is no IP column)</li>
            </ul>
            <h2 className={h2}>How Sealmetrics Works</h2>
            <h3 className={h3}>Technical Architecture</h3>
            <p><strong>Sessions without persistent identifiers</strong>:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Ephemeral session identifier</strong>: computed in the browser, never stored on the device, expiring after ~2 hours of inactivity and re-keyed daily on the server</li>
              <li><strong>Isolated hits</strong>: a pageview that arrives without a session identifier is counted on its own, as a new entrance</li>
            </ol>
            <p>There is no consent gate to fail at. Visits where the JavaScript tracker never runs (JavaScript disabled, or an ad blocker that stops it) are not measured.</p>
            <p><strong>Country without the IP</strong> (simplified):</p>
            <pre className={pre}><code>{"// Country comes from the browser timezone, not the IP\nconst timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;\n// e.g. \"Europe/Berlin\" -> mapped server-side to \"Germany\""}</code></pre>
            <p><strong>Session identification without IPs</strong>: the Sealmetrics tracker computes, in the browser, a hash of standard device characteristics (user agent, timezone, languages, screen resolution and similar) plus the site&apos;s account ID. That hash is never written to the device, and before anything is stored the server re-keys it with a secret and a daily salt that is destroyed on rotation — so the stored identifier changes every day and two days of the same device cannot be re-linked, not even by Sealmetrics. The IP address plays no part in it. See <Link href="/docs/security-privacy/what-we-track#6-session-identifier" className={link}>what we track</Link>.</p>
            <h3 className={h3}>Legal Framework</h3>
            <p>Sealmetrics relies on legitimate interest, Article 6(1)(f), for short-lived pseudonymised data, and is designed to need no consent for its own analytics because:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Purpose limitation</strong>: data is used exclusively for analytics, never for advertising, profiling, or cross-site tracking</li>
              <li><strong>Data minimisation</strong>: no data that identifies anyone is stored (no IPs, no user IDs)</li>
              <li><strong>No device storage</strong>: nothing is written to the browser; the standard browser properties read to compute the session identifier rely on the audience-measurement exemption from ePrivacy Article 5(3) rather than on consent</li>
              <li><strong>Ephemeral identifier</strong>: the session identifier rotates daily and, once rotated, not even Sealmetrics can reconstruct it; reports are always aggregated</li>
            </ol>
            <p><strong>France (CNIL)</strong>: the CNIL&apos;s guidelines exempt audience measurement from consent when it meets published criteria — own-purpose statistics only, no cross-site tracking, no re-identification, limited lifetime and retention. Sealmetrics is designed to meet them; see our <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL self-assessment</Link>. The CNIL does not certify or approve individual tools.</p>
            <p><strong>Germany (TDDDG)</strong>: Germany&apos;s TDDDG (renamed from TTDSG in May 2024) is among the strictest in Europe. Whether Sealmetrics needs consent there is an open question. Sealmetrics&apos; reading is that it does not — nothing is stored on user devices (§25) and no data that identifies anyone is stored — but the DSK does not extend the §25(2) exemption to audience measurement, and the tracker reads device properties via JavaScript, which may count as &quot;access&quot; under §25(1) (EDPB Guidelines 2/2023 read access broadly). Check with your DPO or counsel.</p>
            <h3 className={h3}>Data Retention</h3>
            <p>Sealmetrics retains aggregated analytics data for <strong>24 months</strong> — deliberately below the 25-month ceiling the CNIL sets for consent-exempt audience measurement. After 24 months, data is automatically deleted; hourly aggregates are kept 90 days, and the per-hit log is purged after 1 day. The 24-month period allows year-over-year comparisons while respecting the GDPR&apos;s data minimisation principle.</p>
            <h3 className={h3}>Implementation</h3>
            <pre className={pre}><code>{"<!-- Add to the <head> of your website -->\n<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p>Installation takes 5 to 30 minutes depending on the platform. No consent banner integration is needed for Sealmetrics itself.</p>
            <h2 className={h2}>Migration Guide: From Cookie-Based to Privacy-First</h2>
            <h3 className={h3}>Step 1: Assess Current Data Loss</h3>
            <p>Before migrating, understand how much data you&apos;re losing today:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Compare analytics sessions with server logs or ad-platform clicks</li>
              <li>Check consent rates in your consent banner dashboard</li>
              <li>Identify discrepancies between analytics and conversion data</li>
            </ol>
            <p>How much you lose depends on your site, but the more useful finding is usually that the loss is heavier on some channels than others.</p>
            <h3 className={h3}>Step 2: Run Parallel Tracking (30 Days)</h3>
            <p>Don&apos;t remove your current tool immediately. Run <strong>Sealmetrics</strong> and your existing tool in parallel for 30 days:</p>
            <pre className={pre}><code>{"<!-- Keep existing Google Analytics -->\n<script async src=\"https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID\"></script>\n\n<!-- Add Sealmetrics in parallel -->\n<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p>Compare against a source neither tool controls, such as your order table or your ad platforms&apos; click counts. You&apos;ll typically see no consent-driven loss in Sealmetrics, and different attribution of the conversions the banner hid.</p>
            <h3 className={h3}>Step 3: Update Privacy Policy</h3>
            <p>Describe the analytics in your privacy policy, for example:</p>
            <blockquote className={quote}>
              <p>&quot;We use privacy-first analytics (Sealmetrics) to understand website usage. This tool doesn&apos;t use cookies, doesn&apos;t store your IP address, and stores nothing on your device. Its session identifier rotates daily and, once rotated, cannot be reconstructed, and reports are always aggregated.&quot;</p>
            </blockquote>
            <h3 className={h3}>Step 4: Remove What Is No Longer Needed</h3>
            <p>Once you&apos;ve verified Sealmetrics data, review:</p>
            <ul className={dashList}>
              <li>The cookie consent banner, if analytics was its only purpose</li>
              <li>The Google Analytics tracking code</li>
              <li>Any other cookie-based trackers you no longer need</li>
            </ul>
            <h3 className={h3}>Step 5: Train the Team on the New Dashboard</h3>
            <p>Key differences from a cookie-based tool:</p>
            <ul className={dashList}>
              <li><strong>No unique visitors</strong>: entrances are the audience-size metric</li>
              <li><strong>Last-click attribution</strong> on every conversion, by channel and campaign</li>
              <li><strong>Funnel step counts</strong>, not individual paths</li>
              <li><strong>Exports and API</strong> for custom analysis</li>
            </ul>
            <h2 className={h2}>Common Mistakes to Avoid</h2>
            <h3 className={h3}>Mistake 1: Assuming &quot;Cookieless&quot; Means &quot;Privacy-First&quot;</h3>
            <p>Some tools market themselves as &quot;cookieless&quot; while still storing IP addresses, creating cross-site identifiers, or requiring consent.</p>
            <p><strong>Check for</strong>:</p>
            <ul className={dashList}>
              <li>IP storage practices (hashed or raw = still personal data)</li>
              <li>Session identification method (a persistent or stored fingerprint = risky)</li>
              <li>Legal position (consent or legitimate interest, and how little data it actually holds)</li>
            </ul>
            <h3 className={h3}>Mistake 2: Running Two Tools Without a Plan</h3>
            <p>Running cookie-based analytics alongside privacy-first analytics long term means keeping the banner, the consent record and the data loss for the cookie-based tool. Run both deliberately: during a migration, or with a clear split (for example, keeping GA4 for Google Ads features).</p>
            <h3 className={h3}>Mistake 3: Naming a Legal Basis Without the Data Behind It</h3>
            <p>The reflex, when someone asks &quot;what&apos;s your legal basis?&quot;, is to answer &quot;legitimate interest, Article 6(1)(f)&quot; and stop there. A legal basis is only as strong as the data minimisation behind it.</p>
            <p>Document the real thing:</p>
            <ul className={dashList}>
              <li>What is actually stored, field by field, for how long, and why none of it identifies a person</li>
              <li>That nothing is written to the user&apos;s device, what (if anything) is read from it, and which ePrivacy Article 5(3) exemption covers that read</li>
              <li>That the session identifier is pseudonymised data under legitimate interest and becomes unrecoverable after the daily rotation</li>
            </ul>
            <p>That documentation is what a DPO will ask for, and it is what makes the balancing test easy.</p>
            <h3 className={h3}>Mistake 4: Not Re-Running Old Decisions</h3>
            <p>Many teams migrate and keep the budget decisions they made on partial data. Re-run them — channel budgets especially — on data that includes the visitors the banner hid, and see which ones flip. The uneven ones are where the money is.</p>
            <h2 className={h2}>Conclusion: Privacy-First Is the Path Forward</h2>
            <p>Cookie-based tracking keeps losing ground to browser privacy features, user rejection and regulatory enforcement. Businesses relying on it alone make decisions on a self-selected sample: the visitors their consent banner happens to let through.</p>
            <p>Tools like <strong>Sealmetrics</strong> that combine cookieless tracking, consentless operation and no IP storage provide:</p>
            <ul className={dashList}>
              <li><strong>No loss from cookie rejection</strong></li>
              <li><strong>Minimal data to account for</strong> (no IP, nothing on the device, an identifier that becomes unrecoverable daily)</li>
              <li><strong>Better user experience</strong> (no cookie banner for analytics, self-assessed)</li>
              <li><strong>Lighter pages</strong></li>
            </ul>
            <p>Start with 30 days of parallel tracking, compare against a source neither tool controls, and decide on your own numbers. The broader case is set out in <Link href="/consentless-analytics" className={link}>consentless analytics</Link>.</p>
          </div>

          <CommercialModule hook="Want your channel reports to include the visitors who never click Accept? Run Sealmetrics in parallel for 30 days." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Frequently Asked Questions" />
        </div>
      </article>
    </V5Page>
  );
}
