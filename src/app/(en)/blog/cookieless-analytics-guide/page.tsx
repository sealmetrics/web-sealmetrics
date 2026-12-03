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
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/cookieless-analytics-guide.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 */

const SLUG = "cookieless-analytics-guide";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Cookieless Analytics: A Guide for 2026";
const DESCRIPTION =
  "How cookieless analytics works, why it can run without a consent banner for its own analytics, and what to check before choosing a platform.";
const OG_DESCRIPTION =
  "How cookieless analytics works, why it can run without a consent banner for its own analytics, and what to check before choosing a platform.";

export const metadata: Metadata = {
  title: "Cookieless Analytics: A Guide for 2026",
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
    "question": "Is cookieless analytics legal under the GDPR?",
    "answer": "It can be, when properly implemented. Nothing is written to the device and the browser properties read for the session identifier rely on the audience-measurement exemption of ePrivacy Article 5(3). The identifier rotates daily and becomes unrecoverable, reports are aggregated, and the short-lived pseudonymised data relies on legitimate interest, GDPR Article 6(1)(f). The CNIL's 2020 guidelines set the criteria under which audience measurement does not need consent."
  },
  {
    "question": "Do I need a consent banner with cookieless analytics?",
    "answer": "Not for Sealmetrics' own analytics, on our own assessment: nothing is written to the device and the audience-measurement exemption covers reading the browser properties used for the session identifier. \"Cookieless\" alone is not enough — reading device properties can also need consent under ePrivacy Article 5(3). In Germany it is an open question: check with your DPO. You still need a banner for any other cookies or trackers on the site (advertising, social media, etc.)."
  },
  {
    "question": "How does cookieless analytics identify returning visitors?",
    "answer": "It doesn't. Sealmetrics treats each visit as independent. Each entrance is counted on its own — there is no returning-visitor metric, because no identifier links one visit to another."
  },
  {
    "question": "Can cookieless analytics track conversions?",
    "answer": "Yes. If a user visits and converts in the same session, the conversion is credited to that session's source. If they return days later and convert, you see the conversion but it is not linked to the first visit."
  },
  {
    "question": "What's the difference between cookieless and cookie-free?",
    "answer": "The terms are used interchangeably: both mean analytics that doesn't use cookies. Some \"cookie-free\" tools still use other persistent identifiers (localStorage, fingerprinting) which may require consent."
  },
  {
    "question": "Does cookieless analytics work with ad blockers?",
    "answer": "Partially. Sealmetrics doesn't use cookies, so the consent banner costs it nothing, but its JavaScript tracker can still be stopped by an ad blocker, and a visit hidden that way isn't measured."
  },
  {
    "question": "How accurate is cookieless analytics compared to Google Analytics?",
    "answer": "More accurate for traffic volume, because there is no consent-driven loss, while Google Analytics only sees visitors who consent. Less detailed for user-level analysis across sessions."
  },
  {
    "question": "Can I use cookieless analytics and Google Analytics together?",
    "answer": "Yes. During a migration, running both for a few weeks helps you understand the differences. Long term, some teams keep GA4 for Google Ads features and use cookieless analytics for the traffic the banner hides."
  },
  {
    "question": "Does cookieless analytics affect SEO?",
    "answer": "No direct effect. Removing the banner for your analytics removes an interruption on the first visit, which may help engagement."
  },
  {
    "question": "What about data retention with cookieless analytics?",
    "answer": "The CNIL caps tracker lifetime at 13 months and sets a 25-month ceiling on the resulting data. Sealmetrics retains aggregates for 24 months, for year-over-year comparison — and what is retained contains no personal identifiers."
  },
  {
    "question": "Is hashing IP addresses enough to be \"cookieless\"?",
    "answer": "No. IP addresses can be personal data (CJEU, Breyer), and hashing them is pseudonymisation, not anonymisation (GDPR Recital 26). Sealmetrics never stores IP addresses at all, not even hashed."
  },
  {
    "question": "How does cookieless analytics handle bot traffic?",
    "answer": "Sealmetrics filters known bots (search engine crawlers, monitoring services) and checks IPs in flight against a public list of automated-traffic IPs. Many simple bots don't execute JavaScript, so the tracker never fires for them."
  },
  {
    "question": "Can I export data from cookieless analytics?",
    "answer": "Yes. Sealmetrics provides CSV exports, an API and a BigQuery integration."
  },
  {
    "question": "What happens if the rules change?",
    "answer": "Sealmetrics is designed against current GDPR, ePrivacy and CNIL guidance, and the self-assessments are updated when guidance changes. The EU Digital Omnibus proposal is the change to watch."
  },
  {
    "question": "How does cookieless analytics work for mobile apps?",
    "answer": "Mobile apps don't use browser cookies, so \"cookieless\" is a web term. Sealmetrics is a web analytics platform."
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

export default function CookielessAnalyticsGuidePage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Cookieless analytics guide" }]} />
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
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Cookieless analytics guide", url: URL }])} />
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
            Cookieless analytics measures the visitors cookie-based tools lose to the banner. How it works, the CNIL&apos;s criteria, the two rules that apply, and how to choose and install a platform.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-v5-paper-white border border-warm-100 rounded-v5">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Key Takeaways</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li><strong>Cookieless analytics measures the traffic the banner loses</strong>, closing the consent gap for your own analytics</li>
              <li><strong>No consent banner needed</strong> for Sealmetrics&apos; own analytics on our own assessment: nothing is written to the device, nothing stored identifies anyone, and the session identifier, which rotates daily and then cannot be reconstructed, is assessed against the audience-measurement exemption of ePrivacy Article 5(3). In Germany this is an open question — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link></li>
              <li><strong>Session-based tracking</strong> replaces cookies with temporary identifiers that are not linked across days</li>
              <li><strong>Sealmetrics doesn&apos;t store IP addresses</strong>, not even hashed</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <h2 className={h2}>Introduction</h2>
            <p>Cookie-based analytics loses the visitors who ghost or reject the cookie banner. Cookieless analytics measures that traffic without consent banners for its own analytics, without cookies and without storing personal identifiers like IP addresses.</p>
            <p>This guide explains how cookieless analytics works, how it can be designed to comply with the GDPR without consent, and what to check before you choose a platform.</p>
            <h2 className={h2}>What is Cookieless Analytics?</h2>
            <p>Cookieless analytics is a web analytics method that measures website visits without cookies. Instead of placing tracking cookies in users&apos; browsers, cookieless platforms use other ways to group the events of a visit, and the legal question becomes whether those methods fall within the ePrivacy Directive&apos;s exemptions.</p>
            <p>The core principle is <strong>session-based tracking</strong>. Rather than identifying returning visitors across multiple sessions (which requires a persistent identifier), cookieless analytics treats each visit as an independent session. In Sealmetrics the session ends after 2 hours of inactivity, and the stored identifier rotates every day, so visits can&apos;t be linked across days. Closing the browser doesn&apos;t end it.</p>
            <h3 className={h3}>Why Cookieless Analytics Matters in 2026</h3>
            <p>Traditional cookie-based analytics faces three challenges:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Data loss</strong>: visitors who reject or ignore the banner are not measured; how much data that costs is specific to each site</li>
              <li><strong>Legal complexity</strong>: consent requirements under the GDPR and ePrivacy create compliance work</li>
              <li><strong>User experience</strong>: consent banners interrupt the first visit</li>
            </ol>
            <p>Cookieless analytics addresses all three for your own measurement by removing cookies from the tracking process.</p>
            <h2 className={h2}>How Cookie-Based Analytics Creates Data Loss</h2>
            <h3 className={h3}>The Cookie Consent Problem</h3>
            <p>Under ePrivacy Directive Article 5(3), websites must obtain consent before setting non-exempt tracking cookies. This means:</p>
            <ul className={dashList}>
              <li><strong>Users see a consent banner</strong> before any tracking begins</li>
              <li><strong>Many reject it, and more ignore it entirely</strong> — ghosting is usually the larger group</li>
              <li><strong>Both become invisible</strong> to your analytics</li>
              <li><strong>Your data covers only the visitors who consent</strong>, depending on your sector, brand strength and traffic sources</li>
            </ul>
            <p>One caution: a rejection rate is not a data loss rate. Rejection is measured among the people who engaged with the banner, and Consent Mode v2 models some of the unconsented traffic back in as estimates. Net of that, cookie-based tools lose the visitors who reject or ignore the cookie banner.</p>
            <h3 className={h3}>What the Gap Looks Like</h3>
            <p>In our experience with clients, between 40% and 60% of traffic doesn&apos;t accept cookies. And of those who do, 40% don&apos;t accept on the first pageview. That is a consent figure, not a measure of what any tool loses.</p>
            <p>The one comparison we can state as a number is a named case: at <strong>Incapto</strong>, a Shopify store running GA4 with Consent Mode, GA4 missed <strong>29% of real visits and 45% of real pageviews</strong> over 48 days, on the same site and the same days (<Link href="/case-studies/incapto" className={link}>case study</Link>). One store, not a benchmark.</p>
            <p>Volume is the lesser half of the problem: the missing visitors are not a random sample, so their absence doesn&apos;t merely shrink the numbers, it bends them. Measure the gap on your own site.</p>
            <h2 className={h2}>How Cookieless Analytics Works: Technical Deep Dive</h2>
            <h3 className={h3}>Session-Based Tracking Methodology</h3>
            <p>Sealmetrics uses a dual-system approach that measures the traffic you lose today to the cookie banner, without requiring consent for its own analytics:</p>
            <h4 className={h4}>System 1: Session ID Tracking</h4>
            <p>For visitors whose browser runs the tracker:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Visitor arrives</strong> at your website</li>
              <li><strong>Session identifier computed</strong> in the browser from a hash of standard device characteristics (user agent, timezone, languages, screen resolution and similar) plus the site&apos;s account ID — never stored on the device (no cookie, no localStorage, no sessionStorage)</li>
              <li><strong>Events tracked</strong> with this session identifier throughout the visit</li>
              <li><strong>Session expires</strong> after ~2 hours of inactivity</li>
              <li><strong>Re-keyed daily on the server</strong> with a salt that is destroyed on rotation, so the stored identifier changes every day and visits cannot be linked across days (no returning visitor is recognised)</li>
            </ol>
            <p><strong>Key point</strong>: the session identifier is never written to the device. Computing it does read standard browser properties, which engages ePrivacy Article 5(3); Sealmetrics relies on the audience-measurement exemption for that read (see the CNIL guidance below) rather than on consent. Details: <Link href="/docs/security-privacy/what-we-track#6-session-identifier" className={link}>what we track</Link>.</p>
            <h4 className={h4}>System 2: Isolated Hits Tracking</h4>
            <p>For visits where a session identifier can&apos;t be computed:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Each pageview tracked independently</strong> without any identifier</li>
              <li><strong>No cross-page session tracking</strong> (pages cannot be connected to the same visit)</li>
              <li><strong>Aggregated statistics only</strong> (pageviews, referrers, devices)</li>
            </ol>
            <p>There is no consent gate for any of this to fail at. Visits where the JavaScript tracker never runs (JavaScript disabled, or an ad blocker that stops it) are not measured — there is no server-side capture for them.</p>
            <h3 className={h3}>The CNIL&apos;s Criteria</h3>
            <p>The CNIL does not define &quot;cookieless&quot;; it sets criteria under which audience measurement can be exempt from consent. Among them:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Strictly statistical purpose</strong>, for the site&apos;s own use</li>
              <li><strong>No cross-site tracking</strong> and no combination with other processing</li>
              <li><strong>No re-identification</strong>, including through the IP address</li>
              <li><strong>Limited lifetime and retention</strong>: trackers at most 13 months, collected data at most 25 months</li>
            </ol>
            <p>Sealmetrics is designed against those criteria:</p>
            <ul className={dashList}>
              <li><strong>Stored session identifiers change daily</strong> and cannot be linked across days</li>
              <li><strong>Users cannot be tracked across visits</strong> or across sites</li>
              <li><strong>No IP addresses stored</strong></li>
              <li><strong>Aggregates retained 24 months</strong>, inside the CNIL&apos;s 25-month ceiling</li>
            </ul>
            <p>Our <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL self-assessment</Link> goes through them one by one.</p>
            <h2 className={h2}>GDPR: Why Cookieless Analytics Can Work Without Consent</h2>
            <p>The most common question about cookieless analytics: <strong>&quot;If you&apos;re measuring visits, doesn&apos;t that require consent?&quot;</strong></p>
            <p>The answer depends on two separate rules, and on how the tool is built.</p>
            <h3 className={h3}>The Prior Question: Is There Personal Data at All?</h3>
            <p><strong>GDPR Recital 26</strong> sets the line: anonymous information is outside the GDPR, but pseudonymised data — data that could still be linked back with additional information — is personal data. A daily-rotating session identifier is a pseudonym while its key and salt exist. The honest goal is to keep that data minimal and short-lived, so that it becomes unrecoverable quickly.</p>
            <p>So the honest answer isn&apos;t just &quot;we have a good legal basis.&quot; It&apos;s:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Nothing stored identifies a person</strong>: no IPs, no persistent identifiers, no cross-session correlation</li>
              <li><strong>Nothing is written to the device</strong>: the standard browser properties read to compute the session identifier engage ePrivacy Article 5(3), the rule that actually mandates banners, and rely on its audience-measurement exemption rather than on consent</li>
              <li><strong>The session identifier is ephemeral</strong>: it rotates daily and, once rotated, not even Sealmetrics can reconstruct it; the per-hit log is purged after one day and reports are always aggregated. That short-lived pseudonymised data relies on legitimate interest, Article 6(1)(f), and no consent record needs to exist</li>
            </ol>
            <p>We don&apos;t store IPs. To filter bots we check the IP in flight against a public list of automated-traffic IPs, and don&apos;t keep it — a use Recital 49 addresses.</p>
            <h3 className={h3}>CNIL Guidance on Audience Measurement</h3>
            <p>In 2020 the CNIL published guidelines under which certain audience measurement can run without consent:</p>
            <blockquote className={quote}>
              <p>&quot;Audience measurement tools that are used to obtain statistics on the use of a website or mobile application can be exempted from consent if they meet certain conditions.&quot;</p>
            </blockquote>
            <p>Sealmetrics is designed to meet those conditions. Worth being precise: the CNIL publishes criteria, it does not certify or approve individual analytics tools — no supervisory authority does. Ours is a self-assessment against those criteria, not a regulatory endorsement.</p>
            <h3 className={h3}>How the ePrivacy Exemption Applies</h3>
            <p>ePrivacy Article 5(3) requires consent for storing information on the device or reading information already there, with two exemptions: technical storage or access for transmitting a communication, and what is strictly necessary to provide a service the user explicitly requested. Several authorities, the CNIL first among them, read audience measurement that meets their criteria under the second.</p>
            <p><strong>How this applies to Sealmetrics</strong>:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Nothing is stored on the device — no cookies, no localStorage, no sessionStorage</li>
              <li>The tracker does read standard browser properties to compute its session identifier, so Article 5(3) is engaged by that read</li>
              <li>Consent is avoided through the audience-measurement exemption (the CNIL&apos;s criteria), not by falling outside Article 5(3)</li>
            </ol>
            <p>This is why, on our own assessment, Sealmetrics requires no consent banner for its own analytics, while tools that don&apos;t meet those criteria do. Whether a deployment qualifies in your market is for you and your DPO to assess.</p>
            <h2 className={h2}>Cookieless vs Cookie-Based: Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Feature</th><th className={th}>Cookie-based analytics</th><th className={th}>Sealmetrics</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Requires cookies</strong></td><td className={td}>Yes</td><td className={td}><strong>No</strong></td></tr>
                    <tr><td className={td}><strong>Consent banner</strong></td><td className={td}>Yes, in the EU</td><td className={td}><strong>No for its own analytics (self-assessed; Germany: open question)</strong></td></tr>
                    <tr><td className={td}><strong>Stores IP addresses</strong></td><td className={td}>Depends on the tool</td><td className={td}><strong>Never</strong></td></tr>
                    <tr><td className={td}><strong>Consent-driven data loss</strong></td><td className={td}>Varies by site</td><td className={td}><strong>None</strong></td></tr>
                    <tr><td className={td}><strong>Cross-session tracking</strong></td><td className={td}>Yes</td><td className={td}><strong>No</strong></td></tr>
                    <tr><td className={td}><strong>GDPR legal basis</strong></td><td className={td}>Consent</td><td className={td}><strong>Legitimate interest — pseudonymised data, unrecoverable after daily rotation</strong></td></tr>
                    <tr><td className={td}><strong>CNIL exemption criteria</strong></td><td className={td}>Usually not met</td><td className={td}><strong>Designed to meet them (self-assessed)</strong></td></tr>
                    <tr><td className={td}><strong>Setup</strong></td><td className={td}>Tag plus consent management</td><td className={td}><strong>One script tag, 5 to 30 minutes by platform</strong></td></tr>
                    <tr><td className={td}><strong>Data retention</strong></td><td className={td}>Depends on the tool</td><td className={td}><strong>24 months</strong></td></tr>
                    <tr><td className={td}><strong>Price</strong></td><td className={td}>Often free, plus consent tooling</td><td className={td}><strong>First 1M events free, then from €499/mo (annual)</strong></td></tr>
                </tbody>
              </table>
            </div>
            <h3 className={h3}>Not All &quot;Cookieless&quot; Is Equal</h3>
            <p>Some tools described as &quot;cookieless&quot; or &quot;privacy-first&quot; still:</p>
            <ul className={dashList}>
              <li><strong>Derive identifiers from the IP address</strong>, hashed or not</li>
              <li><strong>Use localStorage instead of cookies</strong> (still storage on the device, so still Article 5(3))</li>
              <li><strong>Use persistent fingerprints</strong> to recognise returning visitors (requires consent)</li>
            </ul>
            <p>Sealmetrics:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Never stores IP addresses (not even hashed) and never derives an identifier from them</li>
              <li>Uses only a session identifier that rotates daily (no persistent identifier)</li>
              <li>Is designed to meet the CNIL&apos;s criteria by default, without configuration changes</li>
            </ol>
            <h2 className={h2}>Benefits of Cookieless Analytics</h2>
            <h3 className={h3}>1. No Consent-Driven Data Loss</h3>
            <p><strong>The biggest advantage</strong>: you also see the visitors the banner hides, not just the visitors who accept the banner — a self-selected sample, not your audience.</p>
            <p><strong>Business impact</strong>:</p>
            <ul className={dashList}>
              <li>More accurate conversion rates</li>
              <li>Better channel attribution (last click)</li>
              <li>No consent-driven blind spots in your data</li>
            </ul>
            <h3 className={h3}>2. No Consent Banner for Its Own Analytics (Self-Assessed)</h3>
            <p><strong>User experience</strong>:</p>
            <ul className={dashList}>
              <li>One less interruption on the first visit</li>
              <li>Lighter pages (no consent management script for analytics)</li>
            </ul>
            <p><strong>Legal simplification</strong>:</p>
            <ul className={dashList}>
              <li>No consent management platform for your analytics</li>
              <li>Simpler privacy policy</li>
              <li>A shorter DPO review</li>
            </ul>
            <h3 className={h3}>3. Designed to Comply with the GDPR by Default</h3>
            <p><strong>Built-in safeguards</strong>:</p>
            <ul className={dashList}>
              <li>No data that identifies anyone; the session identifier rotates daily and becomes unrecoverable (legitimate interest, Article 6(1)(f), for that short-lived data)</li>
              <li>ePrivacy Article 5(3): nothing written to the device; the browser properties read for the session identifier rely on the audience-measurement exemption</li>
              <li>Designed to meet the CNIL&apos;s exemption criteria (self-assessed)</li>
              <li>Data minimisation as the starting point</li>
              <li>Analytics data hosted and processed only in the EU (Dublin)</li>
            </ul>
            <h3 className={h3}>4. Better Performance</h3>
            <p><strong>Technical advantages</strong>:</p>
            <ul className={dashList}>
              <li>Smaller tracking script (measured on 3 December 2026, uncompressed: Sealmetrics 2.2 KB; GA4&apos;s gtag.js about 437 KB; method in the <Link href="/docs/guides/tracker-performance-report" className={link}>tracker performance report</Link>)</li>
              <li>No cookies for browsers to block or expire</li>
              <li>Faster page loads</li>
            </ul>
            <h2 className={h2}>How to Choose a Cookieless Analytics Platform</h2>
            <p>When evaluating cookieless analytics tools, ask these questions:</p>
            <h3 className={h3}>Question 1: Does it need consent for its own analytics?</h3>
            <p><strong>Red flag</strong>: &quot;cookieless, but show a banner to be safe&quot; means the vendor has not done the assessment.</p>
            <p><strong>Sealmetrics answer</strong>: no consent banner required for its own analytics, on our self-assessment (in Germany an open question — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link>).</p>
            <h3 className={h3}>Question 2: Does it store IP addresses?</h3>
            <p><strong>Red flag</strong>: IP addresses can be personal data (CJEU, <em>Breyer</em>, C-582/14), and hashing them is pseudonymisation, not anonymisation.</p>
            <p><strong>Sealmetrics answer</strong>: we don&apos;t store or hash IP addresses. To filter bots we check the IP in flight against a public list of automated-traffic IPs, and don&apos;t keep it.</p>
            <h3 className={h3}>Question 3: What&apos;s the data retention period?</h3>
            <p><strong>CNIL guidance</strong>: trackers for audience measurement should last at most 13 months, and the data collected should be kept at most 25 months.</p>
            <p><strong>Sealmetrics approach</strong>: 24 months on aggregates, documented, inside the CNIL&apos;s 25-month ceiling.</p>
            <h3 className={h3}>Question 4: Can it track across sessions?</h3>
            <p><strong>The rule</strong>: cross-session tracking needs a persistent identifier, which puts you back inside ePrivacy Article 5(3) consent and the GDPR.</p>
            <p><strong>Sealmetrics approach</strong>: we don&apos;t track users across sessions. Each visit is independent.</p>
            <h3 className={h3}>Question 5: Where is data processed?</h3>
            <p><strong>GDPR concern</strong>: transfers to the US or other third countries need additional safeguards, a question the Schrems II ruling made central.</p>
            <p><strong>Sealmetrics answer</strong>: analytics data is hosted and processed only in the EU (Dublin). Service emails go through Resend (US) under SCCs.</p>
            <h3 className={h3}>Question 6: How complex is implementation?</h3>
            <p><strong>Time consideration</strong>: some tools need configuration to run without cookies.</p>
            <p><strong>Sealmetrics reality</strong>: cookieless by default; installation takes 5 to 30 minutes depending on the platform.</p>
            <h2 className={h2}>Implementation Guide: Switching to Cookieless Analytics</h2>
            <h3 className={h3}>Step 1: Choose Your Platform</h3>
            <p>Match the tool to your needs: whether you need self-hosting, revenue attribution, unlimited sites, EU-only processing, and how your DPO reads IP-derived identifiers. The questions above are the checklist.</p>
            <h3 className={h3}>Step 2: Set Up Tracking (Sealmetrics Example)</h3>
            <pre className={pre}><code>{"<!-- Add before </head> -->\n<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p>The tag fires the initial pageview automatically. Full reference: <Link href="/docs/implementation/tracker/installation" className={link}>tracker installation</Link>.</p>
            <h3 className={h3}>Step 3: Verify Data Collection</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Visit your website in a private window</li>
              <li>Check the Sealmetrics dashboard for the visit</li>
              <li>Verify events are tracking correctly</li>
            </ol>
            <h3 className={h3}>Step 4: Remove Old Analytics (If Migrating)</h3>
            <p>Before removing Google Analytics:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Export historical data</strong> (download reports, set up a BigQuery export)</li>
              <li><strong>Run parallel tracking</strong> for at least a week</li>
              <li><strong>Compare data quality</strong> (expect Sealmetrics to show more traffic; the size of the gap is specific to your site)</li>
              <li><strong>Remove the GA4 tracking code</strong></li>
              <li><strong>Remove the consent banner</strong> if it was only used for analytics</li>
            </ol>
            <h3 className={h3}>Step 5: Update Privacy Policy</h3>
            <p>Replace the analytics part of your cookie section with something like:</p>
            <blockquote className={quote}>
              <p>&quot;We use Sealmetrics, a cookieless analytics platform, to understand how visitors use our website. Sealmetrics does not use cookies, does not store IP addresses, stores nothing on your device, and cannot track you across different websites or visits. The session identifier rotates daily and, once rotated, cannot be reconstructed, and reports are always aggregated. Analytics data is retained for 24 months and hosted and processed only in the EU (Dublin, Ireland).&quot;</p>
            </blockquote>
            <h2 className={h2}>Common Misconceptions About Cookieless Analytics</h2>
            <h3 className={h3}>Misconception 1: &quot;Cookieless means less accurate data&quot;</h3>
            <p><strong>Reality</strong>: cookieless analytics also measures the traffic a banner loses, not just the visitors who accept the banner — and those visitors are not a random sample of your audience. At Incapto, GA4 missed 29% of real visits over 48 days (<Link href="/case-studies/incapto" className={link}>case study</Link>).</p>
            <h3 className={h3}>Misconception 2: &quot;You can&apos;t track conversions without cookies&quot;</h3>
            <p><strong>Reality</strong>: cookieless analytics records conversions within a session. What you can&apos;t do is attribute a conversion to a visit on another day — which needs a persistent identifier, and therefore consent.</p>
            <p><strong>Example</strong>: a user visits Monday, returns Tuesday and converts. Cookie-based analytics (with consent) can connect the two visits. Cookieless analytics sees two separate sessions and credits the conversion to Tuesday&apos;s source, last click. Attribution is different, not missing.</p>
            <h3 className={h3}>Misconception 3: &quot;Cookieless analytics always needs consent somewhere&quot;</h3>
            <p><strong>Reality</strong>: it depends on the tool and the country. A tool that stores nothing on the device, rotates its session identifier daily and meets the audience-measurement criteria can be assessed as exempt in many EU countries. Sealmetrics&apos; self-assessment reaches that conclusion; national readings differ.</p>
            <p><strong>Country notes</strong>:</p>
            <ul className={dashList}>
              <li><strong>Germany (TDDDG)</strong>: an open question. Sealmetrics&apos; reading is that no consent is needed, but the DSK does not extend the §25(2) exemption to audience measurement, and reading device properties via JavaScript may count as &quot;access&quot; under §25(1) (EDPB Guidelines 2/2023 read access broadly). Check with your DPO or counsel</li>
              <li><strong>France (CNIL)</strong>: published criteria for consent-exempt audience measurement</li>
              <li>Other authorities publish their own guidance; check the one that applies to you</li>
            </ul>
            <h3 className={h3}>Misconception 4: &quot;All analytics tools that claim &apos;no cookies&apos; are equal&quot;</h3>
            <p><strong>Reality</strong>: some &quot;cookieless&quot; tools still:</p>
            <ul className={dashList}>
              <li>Derive identifiers from IP addresses</li>
              <li>Use localStorage (still storage on the device)</li>
              <li>Use persistent fingerprints to recognise visitors across visits (requires consent)</li>
              <li>Ask for consent &quot;to be safe&quot;</li>
            </ul>
            <p>Check how each one is built before you compare prices.</p>
            <h2 className={h2}>The Future of Web Analytics Is Cookieless</h2>
            <p>Browsers restrict cookies more every year:</p>
            <ul className={dashList}>
              <li><strong>Safari</strong>: Intelligent Tracking Prevention blocks third-party cookies and caps script-set first-party cookies at 7 days (<a href="https://webkit.org/tracking-prevention/" className={link} target="_blank" rel="noopener noreferrer">WebKit</a>)</li>
              <li><strong>Firefox</strong>: Enhanced Tracking Protection isolates or blocks third-party cookies by default</li>
              <li><strong>Chrome</strong>: Google dropped its plan to remove third-party cookies</li>
              <li><strong>Brave</strong>: blocks trackers by default</li>
            </ul>
            <p><strong>The trend is clear</strong>: cookie-based tracking keeps losing ground, with or without consent.</p>
            <h3 className={h3}>Why Cookieless Analytics Is the Answer</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Privacy</strong>: no persistent tracking, no IP storage, no cross-site tracking</li>
              <li><strong>Accuracy</strong>: none of the consent gap — the traffic lost to the banner is measured</li>
              <li><strong>Compliance</strong>: nothing stored on the device and no data that identifies anyone, so no consent banner needed for its own analytics (our self-assessment)</li>
              <li><strong>Performance</strong>: smaller scripts, faster loads, no consent management overhead</li>
            </ol>
            <h2 className={h2}>Conclusion: The Cookieless Analytics Advantage</h2>
            <p>Cookie-based web analytics is under two pressures:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Legal</strong>: GDPR and ePrivacy enforcement make cookie consent increasingly complex</li>
              <li><strong>Technical</strong>: browsers restrict cookies regardless of consent</li>
            </ol>
            <p>Businesses that stay on cookie-based analytics alone face consent-driven data loss from banner ghosting and rejection, legal complexity across regions, an interrupted first visit, and cookies that browsers keep shortening.</p>
            <p>Cookieless analytics removes those problems for your own measurement. Sealmetrics adds:</p>
            <ul className={dashList}>
              <li><strong>No consent gap</strong>: we measure all the traffic you lose today to the cookie banner</li>
              <li><strong>No consent required for its own analytics</strong> (nothing stored on the device, no data that identifies anyone; self-assessed)</li>
              <li><strong>No IP storage</strong></li>
              <li><strong>Cookieless by default</strong></li>
              <li><strong>EU-hosted</strong>: analytics data is hosted and processed only in the EU (Dublin)</li>
            </ul>
            <p>The broader case for consentless measurement is set out in <Link href="/consentless-analytics" className={link}>consentless analytics</Link>.</p>
          </div>

          <CommercialModule hook="Ready to measure the visitors your banner hides? Install the cookieless tracker and compare it with your current analytics." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Frequently Asked Questions" />
        </div>
      </article>
    </V5Page>
  );
}
