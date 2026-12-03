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
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/long-term-analytics.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 */

const SLUG = "long-term-analytics-data-retention";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Long-Term Analytics: 24-Month Data Retention Without Consent";
const DESCRIPTION =
  "How cookieless analytics keeps 24 months of aggregated reports without depending on consent, and why that stays inside the CNIL's 25-month ceiling.";
const OG_DESCRIPTION =
  "How cookieless analytics keeps 24 months of aggregated reports without depending on consent, and why that stays inside the CNIL's 25-month ceiling.";

export const metadata: Metadata = {
  title: "Long-Term Analytics: 24-Month Retention Without Consent",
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
    "question": "Is 24-month retention compatible with the GDPR?",
    "answer": "On our own assessment, yes. What Sealmetrics keeps for 24 months is aggregated, non-identifying reports; the per-hit log is purged after one day, and no IPs or cookies are stored. The 24 months come with automatic deletion — it's proportionate for business analytics and it keeps the retention question uncontroversial in a vendor review."
  },
  {
    "question": "Why not unlimited retention?",
    "answer": "While technically possible (the long-term data is aggregated), 24 months balances analytical value with a reasonable storage limit, and stays below the CNIL's 25-month ceiling. It covers two full years, including two of each season."
  },
  {
    "question": "What happens to data after 24 months?",
    "answer": "Data older than 24 months is automatically and permanently deleted from Sealmetrics systems. This cannot be reversed. Export any critical historical analysis before the 24-month mark if you need records beyond this period."
  },
  {
    "question": "Do I need consent banners with 24-month retention?",
    "answer": "No, on our own assessment — though in Germany it is an open question (see Germany). Nothing is stored on the visitor's device, and the standard browser properties read to compute the session identifier rely on the audience-measurement exemption from ePrivacy Article 5(3) — the rule that mandates cookie banners — rather than on consent. Nothing stored identifies anyone, and the short-lived pseudonymised data relies on legitimate interest, not consent. You don't need cookie banners, consent management platforms, or consent tracking for Sealmetrics. Your privacy policy should mention Sealmetrics usage, but no active user consent is required."
  },
  {
    "question": "Can I reduce retention to less than 24 months?",
    "answer": "Retention is fixed and identical for every plan — it is enforced by database TTLs and is not configurable. Since what is kept for 24 months is aggregated and non-identifying, there's typically no compliance reason to shorten it. If your organization needs data removed earlier, contact support to request deletion."
  },
  {
    "question": "Can I track individual users across 24 months?",
    "answer": "No. Sealmetrics uses session-based tracking, not persistent user tracking. Each visit generates a new Session-ID. This means you can see aggregate patterns over 24 months (traffic trends, popular pages, etc.) but cannot track individual users across sessions or time periods."
  },
  {
    "question": "What if my business needs longer than 24 months?",
    "answer": "Export your data before it ages out: CSV exports from the dashboard, the API, or the BigQuery integration let you keep aggregated metrics for as long as your own policies allow, under your own control. Within Sealmetrics itself, 24 months covers seasonal analysis, year-over-year comparisons, and most B2B sales cycles."
  },
  {
    "question": "How do I access my 24-month historical data?",
    "answer": "All Sealmetrics dashboard views and API endpoints automatically include the full 24-month history. No special configuration needed. Simply set your date range in queries to span up to 24 months."
  },
  {
    "question": "Is data deleted exactly at 24 months or gradually?",
    "answer": "Data is purged on a rolling basis. When analytics data reaches exactly 24 months old (measured from the date of collection), it's automatically deleted. This means your oldest data is always approaching the 24-month mark, and you always have approximately 24 months of history available."
  },
  {
    "question": "Can competitors see my historical data?",
    "answer": "No. Sealmetrics data is completely private to your account. Unlike some analytics platforms that aggregate data across customers, your 24-month historical data is isolated and accessible only to users with your account credentials."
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

export default function LongTermAnalyticsDataRetentionPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "24-month data retention" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Product",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "24-month data retention", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr", ".key-takeaways"] })} />

      <article className="pt-12 pb-28 bg-v5-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Product
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="11 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Sealmetrics keeps 24 months of aggregated, non-identifying reports without depending on consent; the per-hit log is purged after one day.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-v5-paper-white border border-warm-100 rounded-v5">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Key Takeaways</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li><strong>24-month retention without consent</strong>: Sealmetrics stores aggregated, non-identifying analytics for two years; the per-hit log is purged after one day</li>
              <li><strong>No dependence on consent renewals</strong>: the history does not break when a visitor&apos;s cookie or consent choice expires</li>
              <li><strong>Two years of aggregated history</strong>: seasonal trends, year-over-year growth and long-tail content, in aggregate</li>
              <li><strong>Designed to comply with the GDPR</strong>: cookieless tracking and no stored IP addresses, built around data minimisation</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>Long-term trends are where many marketing decisions are made, but consent-based analytics has a structural limit: it only ever holds the history of the visitors who accepted cookies, and that history is cut every time a cookie expires or consent has to be asked again. Sealmetrics keeps <strong>24 months of aggregated reports without depending on consent</strong>.</p>
            <h2 className={h2}>The Data Retention Problem in Consent-Based Analytics</h2>
            <p>Consent-based analytics does not lose history because of one rule. It loses it through three mechanisms that add up.</p>
            <h3 className={h3}>Why Cookie-Based Analytics Lose Historical Data</h3>
            <p>Cookie-based platforms need consent under Article 5(3) of the ePrivacy Directive before they set or read their cookie. That creates three problems for long-term analysis:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Visitors who refuse are never recorded</strong>, so every year of history counts only the share of traffic that accepted that year</li>
              <li><strong>Consent and cookies expire</strong>: the CNIL, for example, recommends a maximum cookie lifetime of 13 months, and a visitor who is asked again and says no stops being counted</li>
              <li><strong>Withdrawal has consequences</strong>: when consent is the legal basis and a visitor withdraws it, the data processed on that basis has to stop being used, and may have to be erased if no other basis applies (GDPR Article 17(1)(b))</li>
            </ol>
            <p>On top of that, many tools cap how long they keep user-level data by default, which is a product setting rather than a legal requirement.</p>
            <h3 className={h3}>The Business Impact of Short Data Retention</h3>
            <p>Limited data retention affects critical business decisions:</p>
            <ul className={dashList}>
              <li><strong>Seasonal analysis</strong>: Q4 this year is compared with a Q4 last year that counted a different share of visitors</li>
              <li><strong>Trend identification</strong>: long-term patterns are mixed with changes in consent rates</li>
              <li><strong>Channel comparisons</strong>: channels whose audiences refuse cookies more often look weaker every year</li>
            </ul>
            <h2 className={h2}>How Sealmetrics Enables 24-Month Data Retention</h2>
            <p>Sealmetrics stores <strong>nothing on the device and no data that identifies anyone</strong>, and what it keeps long-term is aggregated.</p>
            <h3 className={h3}>The Legal Position: Short-Lived Pseudonymised Data, Aggregated Reports</h3>
            <p>The only identifier Sealmetrics handles is a session identifier that is pseudonymised data while its key and daily salt exist (GDPR Recital 26). The salt rotates daily and the old one is destroyed, after which not even Sealmetrics can reconstruct the identifier, and the per-hit log is purged after one day. What is kept for 24 months is aggregated reports, which are non-identifying.</p>
            <p>Sealmetrics is in that position because:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>No identifying data stored</strong>: no IP addresses, no stored fingerprints, no cross-site identifiers</li>
              <li><strong>Session-based tracking</strong>: the session identifier is computed in the browser, never written to the device, and re-keyed daily on the server so it cannot be linked across days</li>
              <li><strong>Data minimization</strong>: only aggregate behavioural data, no individual profiles</li>
              <li><strong>Transparent processing</strong>: a clear privacy policy explains what is measured</li>
            </ol>
            <p>For the short-lived pseudonymised operational data (per-hit log, live session, one day), Sealmetrics relies on legitimate interest, GDPR Article 6(1)(f). The CNIL&apos;s 2020 guidelines set out the conditions under which audience measurement can be exempt from consent; our <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL self-assessment</Link> checks Sealmetrics against each one.</p>
            <h3 className={h3}>Technical Implementation: Minimal Data</h3>
            <p>Sealmetrics uses a dual tracking approach:</p>
            <p><strong>Session-Based Tracking</strong>:</p>
            <ul className={dashList}>
              <li>Session identifier = an in-browser hash of standard device characteristics, re-keyed daily on the server with a salt that is then destroyed</li>
              <li>Session-ID expires after ~2 hours of inactivity</li>
              <li>No cross-session tracking by default</li>
              <li>Unrecoverable after the daily rotation, not even by Sealmetrics</li>
            </ul>
            <p><strong>Isolated Hit Recording</strong>:</p>
            <ul className={dashList}>
              <li>Each pageview = independent data point</li>
              <li>No IP address storage (not even hashed)</li>
              <li>No stored device fingerprint (the session hash is re-keyed daily and never stored as sent)</li>
              <li>Aggregate patterns only</li>
            </ul>
            <p>This architecture means the data we retain for 24 months contains <strong>no personal identifiers</strong>: it is aggregated reports, not visitor records.</p>
            <h3 className={h3}>Why 24 Months Specifically?</h3>
            <p>The 24-month retention period is strategically chosen:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Two full years of data</strong>: Enables year-over-year comparisons and full seasonal cycles</li>
              <li><strong>GDPR proportionality</strong>: Long enough for legitimate business needs, not excessive</li>
              <li><strong>CNIL criteria</strong>: deliberately below the 25-month ceiling the CNIL sets for consent-exempt audience measurement</li>
            </ol>
            <p>After 24 months, data is automatically purged from Sealmetrics systems, in line with the GDPR&apos;s storage limitation principle.</p>
            <h2 className={h2}>Retention at a Glance</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}></th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Legal basis</strong></td><td className={td}>Legitimate interest, for minimal pseudonymised data; reports are aggregated</td></tr>
                    <tr><td className={td}><strong>Consent banner for its own analytics</strong></td><td className={td}>No (our self-assessment; Germany is an open question)</td></tr>
                    <tr><td className={td}><strong>Daily aggregates and conversions</strong></td><td className={td}>24 months</td></tr>
                    <tr><td className={td}><strong>Hourly aggregates</strong></td><td className={td}>90 days</td></tr>
                    <tr><td className={td}><strong>Per-hit log</strong></td><td className={td}>1 day</td></tr>
                    <tr><td className={td}><strong>IP addresses stored</strong></td><td className={td}>None</td></tr>
                    <tr><td className={td}><strong>Cross-session tracking</strong></td><td className={td}>None: the session identifier rotates daily</td></tr>
                </tbody>
              </table>
            </div>
            <h2 className={h2}>Implementation Guide: Enabling Long-Term Analytics</h2>
            <p>Installation takes 5 to 30 minutes depending on the platform; retention itself needs no setup.</p>
            <h3 className={h3}>Step 1: Install Tracking Script</h3>
            <p>Add the Sealmetrics script to your site:</p>
            <pre className={pre}><code>{"<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p>That&apos;s it. No consent banner configuration needed for Sealmetrics (our self-assessment).</p>
            <h3 className={h3}>Step 2: Understand the Retention Schedule</h3>
            <p>Sealmetrics retention is fixed and identical for every plan, enforced by database TTLs: daily aggregates and conversions are kept 24 months, hourly aggregates 90 days, and the per-hit log 1 day. There is nothing to configure — and since what is kept for 24 months is aggregated and non-identifying, there&apos;s no compliance reason to shorten it. If you ever need data removed earlier (for example when closing an account), contact support.</p>
            <h3 className={h3}>Step 3: Access Historical Data</h3>
            <p>Query data from the full 24-month period via <Link href="/docs/api/quick-start" className={link}>the API</Link> or the dashboard:</p>
            <pre className={pre}><code>{"curl \"https://my.sealmetrics.com/api/v1/stats/overview?site_id=YOUR_SITE_ID&start_date=2024-12-01&end_date=2026-11-30\" \\\n  -H \"X-API-Key: sm_your_api_key_here\""}</code></pre>
            <h3 className={h3}>Step 4: Verify Compliance</h3>
            <p>Check your privacy policy includes:</p>
            <pre className={pre}><code>{"We use Sealmetrics, a cookieless analytics platform, to understand \nhow visitors use our website. Sealmetrics:\n- Does not use cookies or store anything on your device\n- Does not store IP addresses\n- Retains aggregated analytics data for 24 months\n- Stores nothing on your device and no data that identifies anyone;\n  the session identifier rotates daily and cannot be reconstructed\n\nThis minimal pseudonymised data is processed on the basis of our\nlegitimate interest (GDPR Art. 6(1)(f)). For more: https://sealmetrics.com/privacy"}</code></pre>
            <h2 className={h2}>Use Cases: When Long-Term Analytics Matter</h2>
            <h3 className={h3}>Seasonal Business Analysis</h3>
            <p>eCommerce sites with strong seasonal patterns need multi-year data:</p>
            <pre className={pre}><code>{"Q4 2022 revenue: €150,000\nQ4 2023 revenue: €180,000 (+20%)\nQ4 2024 revenue: €225,000 (+25%)\n\nWith consent-based analytics: each year counts only the visitors who accepted cookies that year\nWith Sealmetrics: two seasons measured the same way, without consent rates moving the baseline"}</code></pre>
            <h3 className={h3}>Content Marketing ROI</h3>
            <p>Blog posts and content assets generate traffic for years. Long-term analytics show:</p>
            <ul className={dashList}>
              <li>Which 2-year-old articles still drive conversions</li>
              <li>SEO traffic growth patterns over 24 months</li>
              <li>Content decay rates and refresh opportunities</li>
            </ul>
            <h3 className={h3}>Product-Led Growth Tracking</h3>
            <p>SaaS products need to understand, in aggregate and over two years:</p>
            <ul className={dashList}>
              <li>How signups and trial starts per channel evolve month by month</li>
              <li>Which landing pages and campaigns keep producing conversions a year later</li>
              <li>Seasonality in activation events, compared year over year</li>
            </ul>
            <p>Sealmetrics does not follow individual users or cohorts over time — no identifier links one visit to another — so user-level activation and cohort retention belong in your product analytics, where users are logged in. What 24-month retention gives you is the aggregate trend line.</p>
            <h2 className={h2}>GDPR: Why 24 Months Is Proportionate</h2>
            <h3 className={h3}>Data Minimization Principle</h3>
            <p>GDPR Article 5(1)(c) requires data minimization:</p>
            <blockquote className={quote}>
              <p>&quot;Personal data shall be adequate, relevant and limited to what is necessary.&quot;</p>
            </blockquote>
            <p>Our assessment rests on:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Minimal collection</strong>: No IPs, no cookies, no persistent identifiers</li>
              <li><strong>Aggregate data only</strong>: Session-based metrics, not individual profiles</li>
              <li><strong>Automatic purge</strong>: 24-month deletion ensures data isn&apos;t kept indefinitely</li>
            </ol>
            <h3 className={h3}>Storage Limitation Principle</h3>
            <p>GDPR Article 5(1)(e) requires storage limitation:</p>
            <blockquote className={quote}>
              <p>&quot;Personal data shall be kept in a form which permits identification of data subjects for no longer than is necessary.&quot;</p>
            </blockquote>
            <p>Our assessment rests on:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Data cannot identify individuals</strong>: Session-IDs are temporary and non-linkable</li>
              <li><strong>24 months is proportionate</strong>: Reasonable for business analytics needs</li>
              <li><strong>Automatic deletion</strong>: Built-in expiration prevents indefinite storage</li>
            </ol>
            <h3 className={h3}>The Assessment a DPO Will Actually Ask For</h3>
            <p>Three questions:</p>
            <p><strong>Is any of it personal data?</strong><br />Only briefly. The session identifier is pseudonymised data while its daily salt exists; it changes daily, cannot be linked across days, is never written to the device, and once rotated not even Sealmetrics can reconstruct it. The per-hit log is purged after one day. No IP is stored, hashed or otherwise. The 24-month reports are aggregated and non-identifying.</p>
            <p><strong>Is anything stored on or read from the user&apos;s device?</strong><br />Nothing is stored on it. The tracker does read standard browser properties to compute the session identifier, which engages ePrivacy Article 5(3), the rule behind cookie banners; that read relies on the audience-measurement exemption (CNIL&apos;s criteria), not on consent.</p>
            <p><strong>So which Article 6 basis applies?</strong><br />Legitimate interest, Article 6(1)(f), for the short-lived pseudonymised operational data. The balance is easy because the data is minimal and unrecoverable after one day.</p>
            <p>The CNIL&apos;s 2020 guidelines set the criteria for consent-exempt audience measurement; whether a deployment meets them is for you and your DPO to assess.</p>
            <h2 className={h2}>Best Practices for Long-Term Analytics</h2>
            <h3 className={h3}>1. Leverage Full Historical Data</h3>
            <p>Don&apos;t limit queries to recent months out of habit:</p>
            <pre className={pre}><code>{"// Bad: Only checking last 3 months\nconst recentData = await getAnalytics({ months: 3 });\n\n// Good: Using full 24-month history\nconst fullHistory = await getAnalytics({ months: 24 });\nconst yearOverYear = compareYears(fullHistory);"}</code></pre>
            <h3 className={h3}>2. Build Year-Over-Year Dashboards</h3>
            <p>Create dashboards that automatically compare:</p>
            <ul className={dashList}>
              <li>This month vs. same month last year</li>
              <li>This quarter vs. same quarter last year</li>
              <li>Rolling 12-month trends</li>
            </ul>
            <h3 className={h3}>3. Track Channel Performance Long-Term</h3>
            <p>Compare how each acquisition channel performs over two years, in aggregate:</p>
            <ul className={dashList}>
              <li>Traffic sources from last year: which ones still drive conversions and revenue this year?</li>
              <li>Campaigns: how did the same campaign perform this season versus the last?</li>
            </ul>
            <p>Sealmetrics cannot follow a user cohort over time: there is no identifier that links one visit to the next.</p>
            <h3 className={h3}>4. Identify Long-Tail Content Value</h3>
            <p>Find content that generates value long after publication:</p>
            <ul className={dashList}>
              <li>Articles from 2022 still driving traffic in 2024</li>
              <li>Evergreen content that compounds over years</li>
              <li>Historical posts that become more valuable over time</li>
            </ul>
            <h3 className={h3}>5. Plan for Data Purge at 24 Months</h3>
            <p>When data reaches 24 months:</p>
            <ul className={dashList}>
              <li>Export critical insights before deletion</li>
              <li>Document key trends and patterns</li>
              <li>Update forecasting models with latest complete cycles</li>
            </ul>
            <h2 className={h2}>Conclusion: The Strategic Advantage of Long-Term Analytics</h2>
            <p>In a privacy-first world where consent-based analytics platforms lose historical data to consent expiration, <strong>Sealmetrics&apos; 24-month retention provides a strategic competitive advantage</strong>.</p>
            <p>Businesses using Sealmetrics can:</p>
            <ul className={dashList}>
              <li><strong>Compare seasons</strong> with two years of aggregated history</li>
              <li><strong>Identify long-term trends</strong> without consent rates moving the baseline</li>
              <li><strong>Compare channel revenue</strong> across two years, last click</li>
              <li><strong>Find long-tail content</strong> that keeps bringing traffic</li>
            </ul>
            <p>All while storing <strong>nothing on the device and no data that identifies anyone</strong>.</p>
          </div>

          <CommercialModule hook="Want two seasons of history that consent rates haven't bent? Start measuring today and the year-over-year view builds itself." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Frequently Asked Questions" />
        </div>
      </article>
    </V5Page>
  );
}
