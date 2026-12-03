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
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/google-analytics-vs-sealmetrics.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 * Comparison post (brain ruling 5): GA4 claims link to Google's documentation, checked 3 Dec 2026.
 */

const SLUG = "google-analytics-vs-sealmetrics";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Sealmetrics vs Google Analytics: A 2026 Comparison";
const DESCRIPTION =
  "Sealmetrics vs Google Analytics 4: consent-driven data loss, IP handling, transfers, features, AI, pricing and migration, with GA4 facts sourced.";
const OG_DESCRIPTION =
  "Sealmetrics vs Google Analytics 4: consent-driven data loss, IP handling, transfers, features, AI, pricing and migration, with GA4 facts sourced.";

export const metadata: Metadata = {
  title: "Sealmetrics vs Google Analytics: 2026 Comparison",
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
    "question": "Does Sealmetrics comply with the GDPR without consent?",
    "answer": "Sealmetrics is designed to comply with the GDPR without consent; that is our self-assessment, not a certification. Two rules apply. ePrivacy Article 5(3) — the rule that actually mandates cookie banners — governs storing or accessing information on a device: Sealmetrics stores nothing, and the browser properties it reads for the session identifier rely on the audience-measurement exemption. The GDPR governs personal data: no cookies, no cross-site tracking, no IP stored, and the session identifier is pseudonymised data that rotates daily and then cannot be reconstructed, not even by Sealmetrics. For that short-lived data Sealmetrics relies on legitimate interest, Article 6(1)(f); reports are always aggregated. That reasoning is documented against five regulators in the compliance centre. Your DPO should still review it — no vendor can grant you compliance — but it's a documented position rather than an assertion."
  },
  {
    "question": "Why isn't Sealmetrics blocked by ad blockers as often as GA4?",
    "answer": "Blockers target cross-site trackers, ad servers, profile builders and well-known tracking domains. Sealmetrics is first-party only, serves no ads and builds no profiles, so there's little for filter lists to match. It is not immune — no analytics tool is, and blocking rates vary by audience. First-party delivery from your own domain is the actual fix. See ad blocker bypass."
  },
  {
    "question": "How accurate is Sealmetrics compared to GA4?",
    "answer": "Sealmetrics isn't more accurate — it's seeing visitors GA4 never had the chance to record, plus attributing visits GA4 files as Direct. For a real number rather than a claim: in the Incapto case (one store, not a benchmark), GA4 did not record 29% of real visits, while Sealmetrics recorded 95.7% of real online orders. That is a meaningful gap and a modest one — considerably smaller than the multipliers this category tends to advertise. Don't take a figure from any article, ours included. Run both for 30 days, then check each against Search Console clicks or your ad platform's click counts. Your own gap is the only one that means anything."
  },
  {
    "question": "Can I run both at the same time?",
    "answer": "Yes, and during migration you should. Sealmetrics measures the traffic you lose today to the cookie banner; GA4 measures those who consented and aren't blocking it. You keep Google Ads integration while gaining that measurement. The catch: you still need the consent banner for GA4, so the UX benefit doesn't arrive until GA4 comes out."
  },
  {
    "question": "What about Google Consent Mode v2?",
    "answer": "Consent Mode v2 fills the gap left by rejections with modelled estimates — statistical reconstructions, not observations. Modelling is better than a blank, but it's inference from the consenting subset projected onto a population that behaves differently, and it needs traffic volume thresholds before Google will model at all. Sealmetrics measures the traffic the banner loses directly, so there's nothing to model."
  },
  {
    "question": "Does Sealmetrics work with Google Tag Manager?",
    "answer": "Yes, as a Custom HTML tag on an All Pages trigger, or via the custom GTM template. Direct implementation in <head> is simpler and loads faster if GTM isn't already required for other tags."
  },
  {
    "question": "What happens to my GA4 historical data?",
    "answer": "It isn't imported — the data models are too different. Keep the GA4 property archived and read-only for historical reference, and export anything critical via the Data API or a BigQuery export before you stop maintaining it."
  },
  {
    "question": "How does Sealmetrics handle bot traffic?",
    "answer": "An IP blocklist checked in flight (the IP is not stored), User-Agent filtering, a burst detector, HMAC token validation and domain authorization. Sophisticated bots that fully mimic browsers can still get through, as with any analytics tool. See bot detection."
  },
  {
    "question": "Can I track subdomains?",
    "answer": "Yes, across example.com, blog.example.com, app.example.com and so on. Sessions continue across subdomains without the cookie-scoping complications GA4 has, because there is no cookie to scope — the session identifier is computed identically on every page load."
  },
  {
    "question": "Does Sealmetrics work with A/B testing tools?",
    "answer": "Yes. Your testing tool assigns variants; Sealmetrics measures pageviews and conversions. Pass the variant as a custom property on the conversion and you can break results down by variant in the Properties report."
  },
  {
    "question": "What's the data retention policy?",
    "answer": "24 months, fixed on every plan. That sits inside the CNIL's 25-month limit for consent-exempt audience measurement — part of what makes the consentless basis hold, rather than a limitation we'd like to lift. Export before deletion if you need a longer archive."
  },
  {
    "question": "Can I self-host Sealmetrics?",
    "answer": "No. Sealmetrics is cloud-only, hosted in Dublin, Ireland. Self-hosting would move GDPR controller responsibilities and infrastructure maintenance to you, and the pricing model assumes a managed service. If self-hosting is a hard requirement, Sealmetrics is not the right tool."
  },
  {
    "question": "How does pricing scale?",
    "answer": "Volume-based on monthly events: 5M on Growth (€599/mo, €499 annual), 15M on Scale (€1,079/mo, €899 annual), unlimited on Enterprise. Annual billing saves two months, all plans include unlimited websites and users, and every account starts with its first 1M events free. If you exceed the limit, tracking continues and there is no per-event overage invoice. After two months of sustained overage, Growth can move to Scale at the next cycle, after notice."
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

export default function GoogleAnalyticsVsSealmetricsPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Sealmetrics vs Google Analytics" }]} />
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
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Sealmetrics vs Google Analytics", url: URL }])} />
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
            <PostByline {...dates} readTime="21 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            GA4 measures the EU visitors who accept its cookies; Sealmetrics measures without a banner for its own analytics. Data capture, IP handling, retention, AI, pricing and what you give up, with GA4 facts linked to Google.
          </p>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>Google Analytics has been the default in web analytics for two decades, but in EU markets it measures only the visitors who accept its cookies. Every visitor who rejects a cookie banner — or simply ignores it — leaves no trace in GA4.</p>
            <p>Sealmetrics takes a different approach: <Link href="/docs/intro" className={link}>cookieless analytics that requires no consent banner for its own analytics</Link> on our own assessment (in Germany an open question — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link>), storing nothing on the device and no data that identifies anyone. The session identifier rotates daily and, once rotated, not even Sealmetrics can reconstruct it; reports are always aggregated (<Link href="/docs/compliance" className={link}>compliance</Link>).</p>
            <p>This comparison covers data capture, the GDPR and Schrems II as a topic, the full feature set including AI, pricing, and what a migration actually involves — including an honest account of what you give up. Every statement about GA4 links to Google&apos;s own documentation and was checked on <strong>3 December 2026</strong>. Built to be useful even if you don&apos;t choose us.</p>
            <p><strong>Key takeaways</strong>:</p>
            <ul className={dashList}>
              <li><strong>GA4 captures only the EU visitors who consent</strong> — how much it loses depends on sector, brand strength and traffic sources; Sealmetrics measures all the traffic you lose today to the cookie banner, because no consent gate stands in front of measurement</li>
              <li><strong>GA4 requires a consent banner</strong> in the EU; Sealmetrics operates consentless on our own assessment, storing nothing on the device and no data that identifies anyone</li>
              <li><strong>GA4 uses the IP address for geolocation</strong> before discarding it; Sealmetrics doesn&apos;t store IPs and doesn&apos;t use them for geolocation</li>
              <li><strong>Both can be queried from an AI assistant</strong> through MCP; Sealmetrics adds natural-language chat and reports inside the product (LENS) and EU-hosted inference</li>
              <li><strong>GA4 keeps Google Ads integration, predictive metrics and user-level analysis</strong> — real advantages Sealmetrics does not match</li>
            </ul>
            <h2 className={h2}>Quick Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Aspect</th><th className={th}>Google Analytics 4</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Tracking method</strong></td><td className={td}>Cookies + client ID</td><td className={td}>Cookieless session + isolated hits</td></tr>
                    <tr><td className={td}><strong>Data capture (EU)</strong></td><td className={td}>Only visitors who consent</td><td className={td}>No consent-driven loss</td></tr>
                    <tr><td className={td}><strong>Consent banner</strong></td><td className={td}>Yes, in the EU (cookies on the device)</td><td className={td}>No for its own analytics (self-assessed; Germany: open question)</td></tr>
                    <tr><td className={td}><strong>IP address</strong></td><td className={td}>Used for geolocation, then discarded; not logged or stored (<a href="https://support.google.com/analytics/answer/2763052" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}>Not stored, never used for geo</td></tr>
                    <tr><td className={td}><strong>Data location</strong></td><td className={td}>EU traffic collected and IP lookups done on EU servers, then forwarded to Analytics servers for processing (<a href="https://support.google.com/analytics/answer/12017362" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}>Analytics data hosted and processed only in the EU (Dublin, Ireland)</td></tr>
                    <tr><td className={td}><strong>Event data retention</strong></td><td className={td}>2 or 14 months; up to 50 on Analytics 360 (<a href="https://support.google.com/analytics/answer/7667196" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}>24 months</td></tr>
                    <tr><td className={td}><strong>Script size</strong> (uncompressed, measured 3 Dec 2026)</td><td className={td}>~437 KB (gtag.js)</td><td className={td}>2.2 KB</td></tr>
                    <tr><td className={td}><strong>Setup</strong></td><td className={td}>Property, streams, consent mode, TIA</td><td className={td}>One script tag</td></tr>
                </tbody>
              </table>
            </div>
            <h2 className={h2}>Cookie Requirements &amp; Consent</h2>
            <h3 className={h3}>How GA4 tracks</h3>
            <p>Google Analytics 4 relies on first-party cookies to distinguish users and persist sessions (<a href="https://support.google.com/analytics/answer/11397207" className={link} target="_blank" rel="noopener noreferrer">Google, cookie usage</a>):</p>
            <ul className={dashList}>
              <li><code className={code}>_ga</code> — distinguishes users (2 years)</li>
              <li><code className={code}>_ga_&lt;container-id&gt;</code> — persists session state (2 years)</li>
            </ul>
            <p>When linked to Google Ads, GA4 tags set additional cookies.</p>
            <p>These fall under ePrivacy Directive Article 5(3), which requires explicit consent before any non-essential information is stored on or read from a user&apos;s device. The CNIL&apos;s guidance treats analytics cookies as requiring consent unless they meet a narrow set of audience-measurement criteria.</p>
            <p>Rejection rates vary considerably by country, industry, banner design and implementation. There is no figure to plug into a spreadsheet — your own rate is the only one that matters, and you can measure it.</p>
            <h3 className={h3}>How Sealmetrics tracks</h3>
            <p>Sealmetrics uses no cookies, no <code className={code}>localStorage</code> and no <code className={code}>sessionStorage</code>. The session identifier is a hash of standard device characteristics (user agent, timezone, languages, screen resolution and similar) plus your site&apos;s account ID, computed in the browser and never written to the device. Before anything is stored, the server re-keys it with a secret and a daily salt that is destroyed on rotation. The result:</p>
            <ul className={dashList}>
              <li>The session ends after roughly two hours of inactivity</li>
              <li>The stored identifier changes every day, and the raw hash is never stored</li>
              <li>No returning-visitor recognition: visits cannot be linked across days — not even by Sealmetrics — or to a person</li>
              <li>Enables no cross-site tracking (the account ID is part of the hash)</li>
            </ul>
            <p>Nothing is stored on the device. The tracker does read standard browser properties to compute the session identifier, which engages ePrivacy Article 5(3); Sealmetrics relies on the audience-measurement exemption for that read (the first-party, no-cross-site-tracking criteria above) rather than on consent, so, on our own assessment, no consent banner is required for its analytics. See <Link href="/docs/security-privacy/what-we-track#6-session-identifier" className={link}>what we track</Link> and <Link href="/docs/security-privacy/how-consentless-works" className={link}>how consentless works</Link>.</p>
            <h2 className={h2}>Data Capture: Where GA4 Loses Traffic</h2>
            <p>GA4 has three distinct loss vectors, and they compound.</p>
            <p><strong>1. Consent rejection.</strong> When a visitor rejects the banner, GA4 records nothing. They browse, they may convert, and they leave no row in your data.</p>
            <p><strong>2. Ad blockers.</strong> uBlock Origin, AdBlock Plus and Brave block <code className={code}>google-analytics.com</code> by default. This applies globally, including to visitors who accepted the banner.</p>
            <p><strong>3. Browser tracking protection.</strong> Safari&apos;s <a href="https://webkit.org/tracking-prevention/" className={link} target="_blank" rel="noopener noreferrer">Intelligent Tracking Prevention</a> caps script-writable cookies at 7 days, so returning visitors look new after a week without a visit. Firefox&apos;s tracking protection can block analytics scripts in stricter modes.</p>
            <h3 className={h3}>The bias problem is worse than the volume problem</h3>
            <p>The volume gap is not the only problem. Visitors who accept cookie banners are not a random sample. They skew toward users who are less privacy-conscious, often less technical, and frequently more engaged. GA4&apos;s data doesn&apos;t just have fewer rows; it describes a <strong>different population</strong> from your actual audience.</p>
            <p>This is why the consequences show up as bad decisions rather than as obviously missing data. A channel that converts well among banner-accepters may perform quite differently across your real traffic, and GA4 cannot tell you that.</p>
            <p><strong>A related symptom: inflated Direct traffic.</strong> A visitor arrives from a Google Ads campaign, rejects the banner, and GA4 — unable to set attribution cookies — files the visit under <code className={code}>Direct / (none)</code>. Sealmetrics reads UTM parameters from the URL on every pageview without any cookie, so attribution survives regardless of consent. If your GA4 Direct bucket looks implausibly large, this is usually why. See <Link href="/docs/reports/insights/direct-traffic" className={link}>understanding Direct traffic</Link>.</p>
            <h3 className={h3}>What Sealmetrics captures</h3>
            <p>No consent gate means no consent-driven loss, and first-party delivery means ad blockers have little to match on. Sealmetrics is not &quot;unblockable&quot; — no analytics tool is, and any vendor claiming otherwise is overselling — but it is not an advertising product, doesn&apos;t track across sites, and can be served from your own domain. See <Link href="/docs/security-privacy/adblocker-bypass" className={link}>ad blocker bypass</Link>.</p>
            <h3 className={h3}>What this looks like in practice</h3>
            <p>Published customer results from companies running Sealmetrics alongside their existing stack.</p>
            <p><strong><Link href="/case-studies/dreamplace-hotels" className={link}>Dreamplace Hotels</Link></strong> — around two years on Sealmetrics, focused on channel attribution across Meta and Google, where pixel-reported numbers diverged most.</p>
            <blockquote className={quote}>
              <p>&quot;What it gives us is what we&apos;ve always needed: data as real as possible, as close to reality as possible.&quot; — Eduardo Martin, Analytics &amp; Campaigns, Dreamplace Hotels</p>
            </blockquote>
            <p><strong><Link href="/case-studies/palladium-hotel-group" className={link}>Palladium Hotel Group</Link></strong> — the problem here was attribution quality rather than raw volume. Before Sealmetrics, <strong>40% of inbound traffic arrived with no attribution</strong> and <strong>35% of GA4 booking events weren&apos;t tied to a campaign or channel</strong>, with Meta Pixel, the Google Ads tag, GA4, the booking engine and agency platforms all reporting different numbers.</p>
            <p>Measuring DV360 display on cost-per-availability-search and rebalancing the mix on that basis produced a <strong>165% improvement in cost-per-search</strong> — same budget, different measurement, different decisions.</p>
            <blockquote className={quote}>
              <p>&quot;The data Sealmetrics delivers is agnostic, unbiased and neutral. There&apos;s no black box.&quot; — Toni Andújar, Digital &amp; Direct Sales Director, Palladium Hotel Group</p>
            </blockquote>
            <h3 className={h3}>Note the size of that gap</h3>
            <p>In the <Link href="/case-studies/incapto" className={link}>Incapto case</Link> — one Shopify store using Consent Mode, same site and same days — GA4 did not record 29% of real visits. That is a meaningful gap and not a multiplier, and it&apos;s worth being clear about why, because inflated claims are easy to find in this category — including in earlier versions of this article.</p>
            <p>Cookie rejection rates don&apos;t translate one-to-one into missing traffic. Consent Mode v2 models part of the gap, some rejected visitors are returning users GA4 has already counted, and rejection varies enormously by market, industry and banner design. A 50% rejection rate does not mean GA4 shows you half your traffic; the real shortfall is usually smaller, and always specific to your site.</p>
            <p>So treat every multiplier you read — ours included — as a prompt to measure, not as a forecast. Run both tools in parallel for 30 days, compare Sealmetrics entrances against GA4 sessions, and sanity-check both against a source neither vendor controls: Search Console clicks for organic, or your ad platform&apos;s own click counts for paid. <strong>Your gap is the only number worth acting on</strong>, and it may well be smaller than the headline figures elsewhere in this market.</p>
            <p>The attribution finding often matters more than the volume one anyway. Palladium&apos;s 35% of GA4 booking events without a campaign or channel wasn&apos;t traffic that went unrecorded — it arrived and converted, but couldn&apos;t be credited to anything.</p>
            <h2 className={h2}>GDPR, ePrivacy and Transfers</h2>
            <h3 className={h3}>What the rules ask of a GA4 setup</h3>
            <p><strong>1. Consent is required.</strong> GA4 sets cookies and enables cross-site measurement, so Article 5(3) ePrivacy consent applies. That means a banner, no pre-checked boxes, rejection as easy as acceptance, and no tracking before an explicit opt-in.</p>
            <p><strong>2. IP addresses are processed.</strong> GA4 receives the full IP before any anonymisation is applied. Hashing and truncation are pseudonymisation, not anonymisation, and GDPR Article 4(5) treats pseudonymised data as personal data.</p>
            <p><strong>3. Transfers outside the EU.</strong> After the Schrems II ruling invalidated Privacy Shield in 2020, transfers of personal data to the US needed Standard Contractual Clauses and a transfer impact assessment. The Austrian, French and Italian DPAs issued decisions in 2022 finding specific Google Analytics implementations unlawful on transfer grounds; those decisions predate the EU-US Data Privacy Framework adopted in July 2023, which US transfers can now rely on. Your DPO will still want to know where analytics data is processed.</p>
            <p><strong>4. Retention is capped.</strong> Standard GA4 properties allow 2 or 14 months of event-data retention; Analytics 360 extends to 50. Google also states that Large and XL properties are limited to 2 months (<a href="https://support.google.com/analytics/answer/7667196" className={link} target="_blank" rel="noopener noreferrer">data retention</a>, checked 3 December 2026).</p>
            <h3 className={h3}>Sealmetrics&apos; position (self-assessed)</h3>
            <p><strong>1. Minimal data under legitimate interest.</strong> No cookies, no cross-site tracking, no IP stored, and collection minimised to what analytics actually requires. The session identifier is pseudonymised data that rotates daily and, once rotated, not even Sealmetrics can reconstruct; the per-hit log is purged after one day and reports are always aggregated. That short-lived operational data relies on legitimate interest, GDPR Article 6(1)(f). IPs are covered in point 2.</p>
            <p><strong>2. No IP-derived anything.</strong> We don&apos;t store IPs. To filter bots we check the IP in flight against a public list of automated-traffic IPs, and against customer-configured exclusions, and don&apos;t keep it. It is never hashed into an identifier and <strong>never used for geolocation</strong>. Visitor country comes from the <Link href="/docs/security-privacy/country-detection" className={link}>browser timezone</Link>, read via <code className={code}>Intl.DateTimeFormat().resolvedOptions().timeZone</code>. This is why Sealmetrics reports country and not city: there is no IP lookup to derive a city from.</p>
            <p><strong>3. EU-only processing.</strong> Analytics data is hosted and processed only in the EU (Dublin) — every hit, report and backup. Service emails go through Resend (US) under SCCs. See <Link href="/docs/security-privacy/data-location" className={link}>data location</Link> and the <Link href="/docs/compliance/subprocessors" className={link}>subprocessor list</Link>.</p>
            <p><strong>4. 24-month retention with no consent</strong> — within the CNIL&apos;s 25-month limit for consent-exempt audience measurement, so retention doesn&apos;t undermine the exemption the whole arrangement rests on.</p>
            <p>Published self-assessments against each regulator: <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL</Link> (France), <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>TDDDG</Link> (Germany), <Link href="/docs/compliance/italy-garante-self-assessment" className={link}>Garante</Link> (Italy), <Link href="/docs/compliance/uk-pecr-self-assessment" className={link}>UK PECR</Link>, <Link href="/docs/compliance/switzerland-fadp-self-assessment" className={link}>Swiss FADP</Link>, plus a full analysis of the <Link href="/docs/compliance/omnibus" className={link}>EU Digital Omnibus</Link>.</p>
            <h2 className={h2}>Feature Comparison</h2>
            <h3 className={h3}>Privacy &amp; compliance</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Feature</th><th className={th}>Google Analytics 4</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>Requires cookies</td><td className={td}>Yes (<a href="https://support.google.com/analytics/answer/11397207" className={link} target="_blank" rel="noopener noreferrer">cookie usage</a>)</td><td className={td}>No</td></tr>
                    <tr><td className={td}>Requires consent banner</td><td className={td}>Yes (EU)</td><td className={td}>No (self-assessed; Germany: open question)</td></tr>
                    <tr><td className={td}>Stores IP addresses</td><td className={td}>No: used for geolocation, then discarded (<a href="https://support.google.com/analytics/answer/2763052" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}>No</td></tr>
                    <tr><td className={td}>IP used for geolocation</td><td className={td}>Yes</td><td className={td}><strong>No — browser timezone</strong></td></tr>
                    <tr><td className={td}>GDPR legal basis</td><td className={td}>Consent, in the EU</td><td className={td}><strong>Legitimate interest 6(1)(f) — minimal pseudonymised data, unrecoverable after daily rotation</strong></td></tr>
                    <tr><td className={td}>Data location</td><td className={td}>EU collection servers, then Analytics servers (<a href="https://support.google.com/analytics/answer/12017362" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}><strong>Analytics data EU only (Dublin)</strong></td></tr>
                    <tr><td className={td}>Event data retention</td><td className={td}>2 or 14 months; 2 for Large and XL properties (<a href="https://support.google.com/analytics/answer/7667196" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}><strong>24 months</strong></td></tr>
                </tbody>
              </table>
            </div>
            <h3 className={h3}>Core analytics</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Feature</th><th className={th}>Google Analytics 4</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>Pageviews</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Sessions / entrances</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}><strong>Unique visitors</strong></td><td className={td}>Yes</td><td className={td}>No — <strong>Not tracked, by design</strong></td></tr>
                    <tr><td className={td}>Bounce rate</td><td className={td}>Yes</td><td className={td}>(aggregate, no individual tracking)</td></tr>
                    <tr><td className={td}>Engagement rate / engaged sessions</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Pages per session</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}><strong>Session duration</strong></td><td className={td}>Yes</td><td className={td}>No — <strong>Not tracked, by design</strong></td></tr>
                    <tr><td className={td}>Traffic sources &amp; referrers</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Device / browser / OS</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Geolocation</td><td className={td}>City-level</td><td className={td}>Country-level</td></tr>
                    <tr><td className={td}>Real-time data</td><td className={td}>Yes</td><td className={td}>(under 2 min)</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Why some metrics are missing.</strong> Unique visitors and session duration require an identifier that follows one person across page loads and sessions. Any such identifier is personal data under GDPR, and Sealmetrics&apos; consentless basis depends on not carrying one. These are deliberate omissions, not gaps.</p>
            <p>Bounce rate is <strong>not</strong> in that category, and an earlier version of this article got it wrong in both directions. Sealmetrics computes it in aggregate as <code className={code}>(Entrances − Engaged Entrances) / Entrances × 100</code>, where engaged means more than one pageview. No identifier needed. Full definitions in the <Link href="/docs/reports/definitions" className={link}>Metrics Reference</Link>.</p>
            <p>Use <strong>entrances</strong> where you would have used unique visitors — it measures distinct sessions, which is what most decisions actually need.</p>
            <h3 className={h3}>Analysis &amp; attribution</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Feature</th><th className={th}>Google Analytics 4</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>Custom events</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Conversion tracking with revenue</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Micro-conversions</td><td className={td}>Partly — Via custom events</td><td className={td}>Native</td></tr>
                    <tr><td className={td}>Funnel analysis</td><td className={td}>(Explorations)</td><td className={td}>Built-in report</td></tr>
                    <tr><td className={td}>eCommerce tracking</td><td className={td}>Advanced</td><td className={td}>Native, item-level</td></tr>
                    <tr><td className={td}>Custom properties / dimensions</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Content grouping</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Custom channel grouping</td><td className={td}>Yes</td><td className={td}>Drafts → test → publish, CSV import/export</td></tr>
                    <tr><td className={td}>Saved segments</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}><strong>Audience builder / remarketing lists</strong></td><td className={td}>Yes</td><td className={td}>No</td></tr>
                    <tr><td className={td}><strong>Predictive metrics</strong></td><td className={td}>Yes</td><td className={td}>No</td></tr>
                    <tr><td className={td}><strong>Cross-device user journeys</strong></td><td className={td}>Yes</td><td className={td}>No — By design</td></tr>
                    <tr><td className={td}>Attribution model</td><td className={td}>Data-driven, configurable</td><td className={td}>Last-click</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className={h3}>AI &amp; agent capabilities</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Capability</th><th className={th}>Google Analytics 4</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>MCP server for AI assistants</strong></td><td className={td}>Google publishes one (<a href="https://developers.google.com/analytics/devguides/MCP" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}><Link href="/docs/integrations/mcp-server" className={link}>Hosted</Link></td></tr>
                    <tr><td className={td}>Natural-language chat and reports inside the product</td><td className={td}>—</td><td className={td}><Link href="/docs/lens" className={link}>LENS AI</Link></td></tr>
                    <tr><td className={td}>EU-hosted LLM inference</td><td className={td}>—</td><td className={td}><Link href="/docs/billing/seal-ai-private" className={link}>Seal AI Private</Link> (Paris, no prompt retention)</td></tr>
                    <tr><td className={td}>Bring your own LLM key</td><td className={td}>—</td><td className={td}>Anthropic, OpenAI, Gemini, DeepSeek</td></tr>
                    <tr><td className={td}>AI-assisted install</td><td className={td}>—</td><td className={td}><Link href="/docs/integrations/agentic-package" className={link}>Agentic package</Link></td></tr>
                </tbody>
              </table>
            </div>
            <p>Connect <code className={code}>https://mcp.sealmetrics.com/mcp</code> to Claude, ChatGPT, Cursor or Codex and ask <em>&quot;why did conversions drop last week?&quot;</em> against live data. Connections are OAuth-based, scoped to a single site, and revocable from <Link href="/docs/platform/settings/account/connected-apps" className={link}>Connected Apps</Link>.</p>
            <h3 className={h3}>Integration, export &amp; governance</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Feature</th><th className={th}>Google Analytics 4</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Google Ads integration</strong></td><td className={td}>Native</td><td className={td}>No — UTM tracking only</td></tr>
                    <tr><td className={td}><strong>Search Console integration</strong></td><td className={td}>Native</td><td className={td}>Partly — Via MCP</td></tr>
                    <tr><td className={td}>Google Tag Manager</td><td className={td}>Yes</td><td className={td}>incl. custom template</td></tr>
                    <tr><td className={td}>BigQuery export</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Data Studio</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>API access</td><td className={td}>Yes</td><td className={td}>All plans (240–480 req/min)</td></tr>
                    <tr><td className={td}>CSV / JSON export</td><td className={td}>Yes</td><td className={td}></td></tr>
                    <tr><td className={td}>Webhooks</td><td className={td}>—</td><td className={td}>Scale and above</td></tr>
                    <tr><td className={td}>Shared / public dashboards</td><td className={td}>Via Data Studio</td><td className={td}>Partly — <Link href="/docs/api/shared-dashboards" className={link}>API only</Link> — no dashboard UI</td></tr>
                    <tr><td className={td}>Bot filtering</td><td className={td}>Known bots</td><td className={td}>Multi-layer</td></tr>
                    <tr><td className={td}>Audit log</td><td className={td}>—</td><td className={td}>Scale and above</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className={h3}>Cost</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}></th><th className={th}>GA4 (free)</th><th className={th}>Analytics 360</th><th className={th}>Sealmetrics Growth</th><th className={th}>Sealmetrics Scale</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>Monthly cost</td><td className={td}>Free</td><td className={td}>Sold through Google and its partners; no public list price</td><td className={td}>€599 (€499 annual)</td><td className={td}>€1,079 (€899 annual)</td></tr>
                    <tr><td className={td}>Events included</td><td className={td}>—</td><td className={td}>—</td><td className={td}>5M/mo</td><td className={td}>15M/mo</td></tr>
                    <tr><td className={td}>Event data retention</td><td className={td}>Up to 14 months</td><td className={td}>Up to 50 months (<a href="https://support.google.com/analytics/answer/7667196" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}>24 months</td><td className={td}>24 months</td></tr>
                    <tr><td className={td}>Per-event overage invoice</td><td className={td}>—</td><td className={td}>—</td><td className={td}>None</td><td className={td}>None</td></tr>
                    <tr><td className={td}>Support</td><td className={td}>—</td><td className={td}>—</td><td className={td}>Email</td><td className={td}>Priority, guided onboarding</td></tr>
                </tbody>
              </table>
            </div>
            <p>Every Sealmetrics account starts with its first 1M events free, with no card.</p>
            <h2 className={h2}>Implementation</h2>
            <h3 className={h3}>GA4 setup</h3>
            <p>Basic tracking is quick. Getting GA4 into a <em>defensible</em> EU configuration is not, and that&apos;s the real comparison:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Create the property and configure data streams</li>
              <li>Deploy gtag.js or GTM across the site</li>
              <li>Define conversions and events</li>
              <li>Implement <strong>Consent Mode v2</strong> and wire it to your CMP</li>
              <li>Set retention and data-sharing settings</li>
              <li>Execute the Data Processing Amendment</li>
              <li>Conduct a Transfer Impact Assessment</li>
              <li>Integrate and test the consent banner across accept, reject and ignore states</li>
              <li>Train the team on the GA4 model</li>
            </ol>
            <p>Then maintain it: CMP updates, privacy policy revisions, monitoring rejection rates, and re-testing whenever the banner changes.</p>
            <h3 className={h3}>Sealmetrics setup</h3>
            <p>One tag before <code className={code}>&lt;/head&gt;</code>:</p>
            <pre className={pre}><code>{"<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p>No consent mode, no CMP integration for Sealmetrics itself. Pageviews start immediately. Conversions are the only real work, and they are one call:</p>
            <pre className={pre}><code>{"sealmetrics.conv('purchase', 149.99, {\n  currency: 'EUR',\n  payment_method: 'credit_card',\n  items: [\n    { product_name: 'Camiseta', price: 19.95, quantity: 2, category: 'Ropa' },\n    { product_name: 'Pantalón', price: 49.99, quantity: 1, category: 'Ropa' }\n  ]\n});"}</code></pre>
            <p>Intent signals short of a conversion use <code className={code}>sealmetrics.micro(&apos;add_to_cart&apos;)</code>, which is what fills the <Link href="/docs/reports/funnel" className={link}>funnel report</Link>. Full reference: <Link href="/docs/implementation/tracker/api-reference" className={link}>tracker API</Link> and <Link href="/docs/implementation/tracker/conversions" className={link}>conversions</Link>.</p>
            <p>If you&apos;d rather not do it by hand, the <Link href="/docs/integrations/agentic-package" className={link}>agentic package</Link> has an AI assistant create the account, generate the snippet and verify instrumentation from chat.</p>
            <h2 className={h2}>When to Choose Google Analytics</h2>
            <p>GA4 is genuinely the better tool in several situations, and pretending otherwise would waste your time.</p>
            <p><strong>You depend on Google Ads.</strong> Conversion import, Smart Bidding signals and remarketing audience sync are native to GA4 and Sealmetrics does not offer them. If automated bidding drives your revenue, this alone can be decisive.</p>
            <p><strong>You need predictive metrics.</strong> Purchase probability, churn probability and predicted revenue have no Sealmetrics equivalent. Sealmetrics reports observed behaviour, not forecasts.</p>
            <p><strong>You need user-level and cross-device analysis.</strong> Individual journeys, cohort retention and cross-device stitching require exactly the persistent identifier Sealmetrics refuses to carry. This is a design boundary, not a roadmap item.</p>
            <p><strong>You need city-level geography.</strong> Country is as granular as timezone-derived geo gets.</p>
            <p><strong>You operate primarily outside the EU.</strong> Where consent is not required or rejection rates are low, GA4&apos;s consent-driven loss is much smaller — though ad blockers remain a global factor.</p>
            <p><strong>You have deep existing GA infrastructure.</strong> Years of history, BigQuery pipelines, trained analysts and custom dashboards are real switching costs.</p>
            <h2 className={h2}>When to Choose Sealmetrics</h2>
            <p><strong>Your traffic is substantially EU.</strong> In our experience with clients, between 40% and 60% of traffic doesn&apos;t accept cookies, and of those who do, 40% don&apos;t accept on the first pageview. Measuring the traffic the banner hides changes what your reports mean, not just how big the numbers are — and you can measure it on your own site.</p>
            <p><strong>You want to drop the consent banner for your analytics.</strong> Not just for the data — for the UX. That only works if analytics is the sole reason for the banner, so audit what else the CMP gates first.</p>
            <p><strong>Marketing attribution drives budget decisions.</strong> Conversions, revenue, micro-conversions and custom channel rules are standard on every plan, and campaign attribution survives regardless of consent.</p>
            <p><strong>You want AI over your analytics.</strong> LENS for natural-language questions and reports, the MCP server so your existing assistant reads live data, and EU-hosted inference if US LLM providers are unacceptable to your DPO.</p>
            <p><strong>Your DPO won&apos;t sign off on GA4.</strong> Transfers, IP processing and consent complexity are common objections. Sealmetrics was designed for the legitimate-interest route and documents it regulator by regulator.</p>
            <p><strong>You run many sites or a large team.</strong> Unlimited sites and users on every plan.</p>
            <h2 className={h2}>Migration Guide</h2>
            <h3 className={h3}>Step 1 — Audit what you have</h3>
            <p>Document the metrics you actually use, the events and eCommerce tracking configured, your integration points, and who needs access. Then be explicit about what you will lose: Google Ads attribution, predictive metrics, cross-device journeys, city-level geography, and your GA4 history — Sealmetrics does not import it.</p>
            <p>Decide the approach. <strong>Parallel running for 30–60 days</strong> is strongly recommended over a hard cutover, because the numbers will differ and you want to understand why before you rely on them.</p>
            <h3 className={h3}>Step 2 — Install Sealmetrics</h3>
            <p>Add the script tag, or add it via GTM as a Custom HTML tag on an All Pages trigger. Direct implementation is simpler and faster if GTM isn&apos;t already in place for other reasons. Verify with <Link href="/docs/getting-started/see-your-data-flow" className={link}>see your data flow</Link>.</p>
            <h3 className={h3}>Step 3 — Map your events</h3>
            <p>This is the substance of the migration. Each GA4 conversion event becomes a <code className={code}>sealmetrics.conv()</code> call; each intent signal becomes <code className={code}>sealmetrics.micro()</code>. The <Link href="/docs/guides/ga4-migration-checklist" className={link}>GA4 migration checklist</Link> walks through the mapping event by event.</p>
            <h3 className={h3}>Step 4 — Run in parallel and reconcile</h3>
            <p>Expect Sealmetrics to report more traffic in EU markets, by an amount specific to your site. Before concluding anything, check the differences you should expect:</p>
            <ul className={dashList}>
              <li><strong>Entrances ≠ GA4 sessions.</strong> Different session-window definitions produce different counts even with identical traffic.</li>
              <li><strong>No unique visitors</strong> to compare against GA4&apos;s.</li>
              <li><strong>Bot filtering differs.</strong> The two tools filter different bots.</li>
              <li><strong>Attribution differs.</strong> GA4 uses data-driven attribution by default; Sealmetrics is last-click.</li>
            </ul>
            <p>Triangulate against something neither tool controls — Search Console clicks, ad platform click counts, or your order table. <Link href="/docs/troubleshooting/lower-numbers-than-other-tools" className={link}>Why your numbers differ</Link> covers the common cases.</p>
            <h3 className={h3}>Step 5 — Cut over</h3>
            <p>Remove the GA4 tag, take GA4 out of the CMP configuration, and simplify or remove the banner if analytics was its only purpose. Update the privacy policy. Keep the GA4 property archived and read-only for historical reference rather than deleting it.</p>
            <h2 className={h2}>Conclusion</h2>
            <p>The choice isn&apos;t really about features. GA4 has more of them, and some — Google Ads integration, predictive metrics, user-level analysis — Sealmetrics will never have, because they depend on the persistent identifier that consentless operation rules out.</p>
            <p>The choice is about <strong>what your data represents</strong>. In EU markets GA4 shows you a subset of visitors selected by their willingness to accept a cookie banner, and that subset doesn&apos;t behave like your actual audience. Every conclusion drawn from it inherits that bias.</p>
            <p><strong>Choose GA4</strong> if Google Ads drives your revenue, if you need predictive or user-level analysis, if you need city-level geography, or if your traffic is mostly outside the EU.</p>
            <p><strong>Choose Sealmetrics</strong> if your traffic is substantially EU, if marketing attribution drives budget decisions, if you want to drop the banner, if you want AI and MCP access over your analytics, or if your DPO won&apos;t approve US transfers.</p>
            <p><strong>Or run both</strong> — GA4 for Google Ads optimisation on consented users, Sealmetrics for the traffic and conversions the banner hides. It&apos;s a legitimate answer rather than a fence-sit.</p>
          </div>

          <CommercialModule hook="Want to see how much of your traffic GA4 isn't recording? Run Sealmetrics alongside it for 30 days and measure the gap on your own site." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Frequently Asked Questions" />
        </div>
      </article>
    </V5Page>
  );
}
