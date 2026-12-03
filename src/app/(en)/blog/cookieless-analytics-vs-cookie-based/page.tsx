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
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/cookieless-analytics-vs-cookie-based.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 */

const SLUG = "cookieless-analytics-vs-cookie-based";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Cookie-Based vs Cookieless Analytics: Technical Comparison";
const DESCRIPTION =
  "Cookie-based analytics loses the visitors who reject or ignore the banner. A technical comparison of the two approaches: accuracy, law and setup.";
const OG_DESCRIPTION =
  "Cookie-based analytics loses the visitors who reject or ignore the banner. A technical comparison of the two approaches: accuracy, law and setup.";

export const metadata: Metadata = {
  title: "Cookie-Based vs Cookieless Analytics Compared",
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
    "question": "Is cookieless analytics as accurate as cookie-based analytics?",
    "answer": "Cookieless analytics sees visitors that cookie-based tools never record: those who reject or ignore the banner. Cookie-based tools lose them; cookieless analytics also measures the traffic the banner loses. The trade-off is cross-session tracking. Cookie-based analytics can recognise the same browser across visits over months. Cookieless analytics measures within sessions but doesn't link returning visitors. For most marketing decisions, single-session data on all consent choices beats multi-session data on a partial, self-selected sample."
  },
  {
    "question": "Does cookieless analytics work with ad blockers?",
    "answer": "Partly. Sealmetrics doesn't use tracking cookies or known advertising domains, so it is blocked less often than advertising-linked tools. An ad blocker can still hide some visits, though."
  },
  {
    "question": "Can cookieless analytics help with GDPR compliance?",
    "answer": "It makes the assessment simpler. Sealmetrics stores no data that identifies anyone: the session identifier rotates daily and, once rotated, not even Sealmetrics can reconstruct it, and reports are always aggregated. For that short-lived pseudonymised data it relies on legitimate interest, Article 6(1)(f). Separately, nothing is written to the device; the tracker does read standard browser properties to compute its session identifier, and for that read it relies on the ePrivacy audience-measurement exemption rather than consent. Sealmetrics is designed to meet the CNIL's published exemption criteria (self-assessed; the CNIL does not certify or approve individual tools)."
  },
  {
    "question": "What's the difference between cookieless and cookie-free analytics?",
    "answer": "These terms are often used interchangeably, but there's a subtle distinction: Cookieless analytics: uses alternative tracking methods instead of cookies. Cookie-free analytics: may use local storage or other browser APIs instead of cookies. Sealmetrics is both: its session identifier is computed in the browser but never written to any browser storage mechanism, and is re-keyed daily on the server."
  },
  {
    "question": "Does cookieless analytics support conversion tracking?",
    "answer": "Yes, Sealmetrics tracks conversions, goals, events and custom properties without cookies. eCommerce sites can track purchases, SaaS products can track trial signups, and media sites can track subscriptions — all without a consent banner for its own analytics (our self-assessment). The implementation is simpler than cookie-based conversion tracking because there's no consent logic: trigger events via JavaScript and conversions are recorded whatever the visitor's consent choice."
  },
  {
    "question": "How does cookieless analytics handle returning visitors?",
    "answer": "Cookieless analytics doesn't persistently identify returning visitors across sessions. In Sealmetrics a session ends after 2 hours of inactivity, and the stored identifier rotates every day, so a visit can't be linked to one on another day. Closing the browser doesn't end it. This limitation is intentional. Sealmetrics has no returning-visitor or unique-visitor metric: each entrance is counted on its own. For most analytics use cases (traffic by channel, content performance, conversions and revenue by source), session-based data is sufficient."
  },
  {
    "question": "Can I migrate from Google Analytics to cookieless analytics?",
    "answer": "Yes. Add the Sealmetrics script tag to your website, run dual tracking for 7–30 days to compare data, then remove Google Analytics. You'll typically see more visitor data in Sealmetrics than Google Analytics shows — how much more is specific to your site. Export your historical GA data before migration to preserve long-term trends."
  },
  {
    "question": "Does cookieless analytics work for mobile apps?",
    "answer": "Sealmetrics focuses on web analytics. Mobile apps have different tracking rules (IDFA, GAID) that don't involve cookie consent. Cookie-based vs cookieless is primarily a web browser distinction. For websites accessed via mobile browsers, cookieless analytics works the same as on desktop."
  },
  {
    "question": "What happens to my data with cookieless analytics?",
    "answer": "Sealmetrics analytics data is hosted and processed only in the EU (Dublin, Ireland), with 24-month retention of aggregated reports. No IP addresses are stored, there are no persistent identifiers, and reports are always aggregated. The architecture is designed to comply with the GDPR."
  },
  {
    "question": "How do I explain cookieless analytics to my DPO?",
    "answer": "Tell your Data Protection Officer: Nothing stored on the device: no cookies; the ephemeral session identifier rotates daily and its computation relies on the audience-measurement exemption (self-assessed). No IP storage: IP addresses are never stored, not even hashed. Legal basis: legitimate interest, Article 6(1)(f), for minimal pseudonymised data that becomes unrecoverable after the daily rotation; reports are aggregated. CNIL exemption criteria: architecture designed to meet the CNIL's published criteria (self-assessed — the CNIL does not certify tools). No consent required for its own analytics: removes consent management complexity for analytics. Give your DPO the CNIL's guidelines on audience measurement and Sealmetrics' data processing documentation, including the DPA."
  },
  {
    "question": "Can cookieless analytics replace Google Analytics completely?",
    "answer": "For many marketing teams, yes. Sealmetrics provides: Real-time reports. Pageview and event analytics. Conversion and goal tracking. Traffic source attribution (last click). Device and browser data. Country-level geography. Data export and API access. The main limitation is cross-session user tracking. If your business requires tracking the same user across multiple visits over months, or Google Ads features such as audience sync and Smart Bidding signals, you may need supplementary tools."
  },
  {
    "question": "Is cookieless analytics more expensive than Google Analytics?",
    "answer": "Google Analytics is free, but the total cost of cookie-based analytics includes a consent management platform, legal review, ongoing policy maintenance and the opportunity cost of the visitors who reject the banner, who go untracked and not at random. Sealmetrics starts with the first 1M events free, then €599/month (€499/month with annual billing) depending on event volume, with no consent tooling needed for its own analytics. Whether the total is lower depends on your volumes and on what you pay today for consent tooling."
  },
  {
    "question": "What's the future of analytics: cookie-based or cookieless?",
    "answer": "Cookieless analytics is where measurement is moving. Safari's ITP, Firefox's ETP, consent banners and GDPR enforcement make cookie-based analytics increasingly incomplete. What to watch: How the EU Digital Omnibus proposal on cookie consent evolves. Browser tracking protections (Google dropped its plan to remove third-party cookies from Chrome). Wider adoption of cookieless analytics. Businesses that move to cookieless analytics now measure the traffic lost to the cookie banner, while others make decisions on the visitors their banner happens to let through."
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

export default function CookielessAnalyticsVsCookieBasedPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Cookie-based vs cookieless" }]} />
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
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Cookie-based vs cookieless", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr"] })} />

      <article className="pt-12 pb-28 bg-v5-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Guides
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="15 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Cookie-based analytics loses the visitors who reject or ignore the cookie banner. How cookieless tracking differs in method, legal footing, accuracy and implementation.
          </p>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>Many EU visitors reject or ignore cookie banners, and the resulting shortfall in your reports is large enough to distort the decisions people make with cookie-based analytics. This technical comparison explains how cookieless analytics differs from cookie-based approaches, and what each one can and cannot measure.</p>
            <p><strong>Key Takeaways:</strong></p>
            <ul className={dashList}>
              <li>Cookie-based analytics loses the visitors who reject or ignore the cookie banner, by an amount that depends on sector, brand strength and traffic sources</li>
              <li>Cookieless analytics measures the traffic lost to the consent banner, without requiring one for its own analytics</li>
              <li>Sealmetrics uses session-based tracking without cookies or IP storage</li>
              <li>The legal footing differs: consent, versus storing nothing on the device and no data that identifies anyone, with a session identifier that becomes unrecoverable daily</li>
            </ul>
            <h2 className={h2}>What Are Cookie-Based Analytics?</h2>
            <p>Cookie-based analytics tools like Google Analytics rely on cookies to recognise a browser across visits. When a visitor lands on a website, the analytics script sets a cookie with a unique identifier. GA4&apos;s <code className={code}>_ga</code> cookie, for example, lasts two years by default (<a href="https://support.google.com/analytics/answer/11397207" className={link} target="_blank" rel="noopener noreferrer">Google, cookie usage</a>, checked 3 December 2026), which is what lets the tool recognise returning visitors.</p>
            <p>The technical implementation involves:</p>
            <ul className={dashList}>
              <li><strong>Cookie placement</strong>: JavaScript sets a tracking cookie with a unique ID</li>
              <li><strong>Data collection</strong>: each pageview sends the cookie ID and event data to the vendor&apos;s servers</li>
              <li><strong>Cross-session tracking</strong>: the same cookie ID links visits over days, weeks or months</li>
              <li><strong>IP address processing</strong>: the IP is used for geolocation</li>
              <li><strong>Consent requirement</strong>: in the EU, the ePrivacy Directive requires consent before non-exempt cookies are set or read</li>
            </ul>
            <p>Google Analytics, Adobe Analytics and most traditional analytics platforms use this cookie-based approach. Under the ePrivacy Directive, analytics cookies outside the narrow audience-measurement exemption need consent in the EU, so these tools lose the visitors who refuse.</p>
            <p>The cookie-based model worked well for two decades, but consent banners and browser privacy features (Safari ITP, Firefox ETP) have made it increasingly incomplete for businesses that need accurate analytics.</p>
            <h2 className={h2}>What Are Cookieless Analytics?</h2>
            <p>Cookieless analytics removes cookies entirely and uses other technical approaches to measure visits. Sealmetrics is designed to comply with the GDPR with a dual tracking system that measures the traffic cookie tools lose to the consent banner, without requiring one for its own analytics.</p>
            <p>The technical implementation of cookieless analytics:</p>
            <ul className={dashList}>
              <li><strong>Session identifiers</strong>: computed in the browser, never stored on the device, and re-keyed daily on the server (not persistent cookies)</li>
              <li><strong>Server-side processing</strong>: data processed on the backend, not in client-side cookies</li>
              <li><strong>No IP storage</strong>: IP addresses are never stored, not even hashed</li>
              <li><strong>Isolated hits</strong>: individual pageviews measured without cross-session linking</li>
              <li><strong>Ephemeral identifier</strong>: the session identifier rotates daily and, once rotated, not even Sealmetrics can reconstruct it; reports are always aggregated</li>
            </ul>
            <p>Sealmetrics uses a dual approach:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Session-ID tracking</strong>: groups pageviews within a single session for session-level metrics</li>
              <li><strong>Isolated hits</strong>: captures individual metrics without session linking</li>
            </ol>
            <p>On our own assessment, this cookieless approach means no consent banner is required for Sealmetrics&apos; own analytics — the ePrivacy rule that mandates them (Article 5(3)) applies to storing or reading information on the device; nothing is stored, and the browser properties read for the session identifier rely on the audience-measurement exemption. In Germany this is an open question — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link>. The CNIL&apos;s 2020 guidelines set out the criteria an audience-measurement tool must meet to be exempt from consent; our <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL self-assessment</Link> checks Sealmetrics against each one.</p>
            <p>Unlike cookie-based tools, which lose the visitors who reject or ignore the cookie banner, cookieless analytics measures the traffic the banner loses. In the <Link href="/case-studies/incapto" className={link}>Incapto case</Link> (one Shopify store, same site and same days, not a benchmark), GA4 did not record 29% of real visits.</p>
            <h2 className={h2}>Technical Comparison: Cookie-Based vs Cookieless</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Technical Aspect</th><th className={th}>Cookie-Based (Google Analytics)</th><th className={th}>Cookieless (Sealmetrics)</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}><strong>Tracking method</strong></td><td className={td}>Persistent cookies in the browser</td><td className={td}>Session identifiers + isolated hits</td></tr>
                    <tr><td className={td}><strong>Requires cookies</strong></td><td className={td}>Yes</td><td className={td}>No cookies used</td></tr>
                    <tr><td className={td}><strong>Requires consent</strong></td><td className={td}>Yes, in the EU (ePrivacy 5(3))</td><td className={td}>No for its own analytics (nothing stored on the device; audience-measurement exemption, self-assessed)</td></tr>
                    <tr><td className={td}><strong>Consent-driven data loss</strong></td><td className={td}>Varies by site</td><td className={td}>None — no consent gate</td></tr>
                    <tr><td className={td}><strong>IP address</strong></td><td className={td}>Used for geolocation, then discarded (<a href="https://support.google.com/analytics/answer/2763052" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}>Never stored, never used for geolocation</td></tr>
                    <tr><td className={td}><strong>Cross-session tracking</strong></td><td className={td}>Links visits over months</td><td className={td}>Limited to the session</td></tr>
                    <tr><td className={td}><strong>Browser restrictions</strong></td><td className={td}>Script-set cookies capped at 7 days by Safari ITP (<a href="https://webkit.org/tracking-prevention/" className={link} target="_blank" rel="noopener noreferrer">WebKit</a>)</td><td className={td}>No cookies to cap; an ad blocker can still hide visits</td></tr>
                    <tr><td className={td}><strong>Implementation</strong></td><td className={td}>Tag plus consent management</td><td className={td}>One script tag; 5 to 30 minutes depending on the platform</td></tr>
                    <tr><td className={td}><strong>GDPR position</strong></td><td className={td}>Consent</td><td className={td}>Legitimate interest for minimal pseudonymised data, unrecoverable after daily rotation</td></tr>
                    <tr><td className={td}><strong>Data retention</strong></td><td className={td}>Event data: 2 months by default, up to 14 (<a href="https://support.google.com/analytics/answer/7667196" className={link} target="_blank" rel="noopener noreferrer">Google</a>)</td><td className={td}>24 months without consent</td></tr>
                    <tr><td className={td}><strong>Geolocation</strong></td><td className={td}>City-level (IP-based)</td><td className={td}>Country (browser timezone)</td></tr>
                    <tr><td className={td}><strong>User identification</strong></td><td className={td}>Persistent per browser; cross-device with User-ID</td><td className={td}>Single session, rotated daily</td></tr>
                    <tr><td className={td}><strong>Script size</strong> (uncompressed, measured 3 Dec 2026)</td><td className={td}>~437 KB for gtag.js, plus consent tooling</td><td className={td}>2.2 KB</td></tr>
                    <tr><td className={td}><strong>CNIL exemption criteria</strong></td><td className={td}>Requires configuration</td><td className={td}>Designed to meet criteria (self-assessed)</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className={h3}>Data Collection Accuracy</h3>
            <p>Cookie-based analytics has become less complete since consent banners became standard:</p>
            <ul className={dashList}>
              <li><strong>Before consent banners</strong>: cookie-based tools saw almost every visitor whose browser ran the script</li>
              <li><strong>With consent banners</strong>: <strong>partial capture</strong> — visitors who ghost or reject the banner are lost</li>
            </ul>
            <p>Be careful with published rejection rates. A rejection rate is measured among the visitors who engaged with the banner, and Consent Mode v2 models part of the unconsented traffic back in as estimates. Net of that, cookie-based tools still miss part of your visitors — how many depends on your sector, the strength of your brand and where your traffic comes from.</p>
            <p>Cookieless analytics has no such gap, because no consent is required for its own analytics. Sealmetrics measures all the traffic you lose today to the cookie banner, whatever the visitor&apos;s consent choice — though an ad blocker can still hide some visits.</p>
            <h2 className={h2}>Implementation Comparison</h2>
            <h3 className={h3}>Cookie-Based Analytics Setup</h3>
            <p>Implementing Google Analytics requires:</p>
            <pre className={pre}><code>{"<!-- Google Analytics 4 -->\n<script async src=\"https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX\"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag('js', new Date());\n  gtag('config', 'G-XXXXXXXXXX');\n</script>"}</code></pre>
            <p>Plus consent management:</p>
            <pre className={pre}><code>{"<!-- Consent banner required -->\n<script src=\"consent-management-platform.js\"></script>\n<script>\n  // Wait for consent before granting analytics storage\n  ConsentManager.onAccept('analytics', function() {\n    gtag('consent', 'update', {\n      'analytics_storage': 'granted'\n    });\n  });\n</script>"}</code></pre>
            <p><strong>Ongoing maintenance</strong>: cookie policy updates, consent management, re-testing whenever the banner changes <strong>Legal review</strong>: required before launch</p>
            <h3 className={h3}>Cookieless Analytics Setup</h3>
            <p>Implementing Sealmetrics requires:</p>
            <pre className={pre}><code>{"<!-- Sealmetrics cookieless analytics -->\n<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p><strong>Implementation time</strong>: 5 to 30 minutes depending on the platform <strong>Ongoing maintenance</strong>: keeping conversion events in step with your site <strong>Legal review</strong>: simpler (no cookies, no data that identifies anyone), but still worth doing with your DPO</p>
            <p>Cookie-based analytics also needs a consent management platform, which is a recurring cost of its own. Cookieless analytics like Sealmetrics needs one script tag for its own measurement.</p>
            <h2 className={h2}>GDPR Legal Framework Comparison</h2>
            <h3 className={h3}>Cookie-Based Analytics: Consent Requirement</h3>
            <p>ePrivacy Directive Article 5(3) requires consent for storing or reading information on the device, and the GDPR sets what valid consent means:</p>
            <blockquote className={quote}>
              <p>&quot;The storing of information, or the gaining of access to information already stored, in the terminal equipment of a subscriber or user shall only be allowed on condition that the subscriber or user concerned has given his or her consent.&quot;</p>
            </blockquote>
            <p>This means:</p>
            <ul className={dashList}>
              <li>Consent banner required before tracking</li>
              <li>Clear opt-in mechanism needed</li>
              <li>Easy withdrawal of consent</li>
              <li>Granular consent per purpose</li>
              <li>Pre-ticked boxes not allowed</li>
              <li>Cookie walls not allowed (mostly)</li>
            </ul>
            <p>US-based tools also raise a transfer question. The Schrems II ruling (2020) invalidated the Privacy Shield; the EU-US Data Privacy Framework adopted in July 2023 is the current basis for many transfers. Your DPO will still ask where analytics data is processed.</p>
            <h3 className={h3}>Cookieless Analytics: Minimal Data, No Consent Banner</h3>
            <p><strong>GDPR Recital 26</strong> states that the principles of data protection do not apply to anonymous information, but pseudonymised data is still personal data. A daily-rotating session identifier is a pseudonym while its key and salt exist, so the goal is to keep it minimal and short-lived. Properly implemented cookieless analytics does that:</p>
            <ul className={dashList}>
              <li>Nothing stored on the device, and the browser properties read for the session identifier kept within the audience-measurement exemption = the ePrivacy Article 5(3) consent rule does not require a banner</li>
              <li>No IP addresses stored, hashed or otherwise = nothing that singles out a person</li>
              <li>No cross-session identifiers = no profile can be assembled</li>
              <li>Aggregate output only = non-identifying reports</li>
            </ul>
            <p>Sealmetrics relies on legitimate interest, Article 6(1)(f), for the short-lived pseudonymised operational data: the identifier rotates daily and, once rotated, not even Sealmetrics can reconstruct it, and the per-hit log is purged after one day. We don&apos;t store IPs: to filter bots we check the IP in flight against a public list of automated-traffic IPs, and don&apos;t keep it (Recital 49).</p>
            <p>The CNIL&apos;s 2020 guidelines set the criteria under which audience measurement can be exempt from consent. Sealmetrics&apos; architecture is designed to meet those published criteria. Note that the CNIL does not certify, approve, or validate individual analytics tools, and no supervisory authority operates such a scheme — see our <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL self-assessment</Link> for a criterion-by-criterion analysis.</p>
            <p>The legal distinction: cookie-based analytics <strong>requires consent</strong>; cookieless analytics can be <strong>designed to fall within the exemption</strong>. Whether a deployment does is for you and your DPO to assess, and in Germany it is an open question.</p>
            <h2 className={h2}>Data Loss Analysis: The Consent Gap</h2>
            <p>Cookie rejection creates blind spots in the reports that budgets are decided on.</p>
            <h3 className={h3}>What the gap looks like</h3>
            <p>In our experience with clients, between 40% and 60% of traffic doesn&apos;t accept cookies. And of those who do, 40% don&apos;t accept on the first pageview. That is a consent figure, not a measure of what any tool loses: Consent Mode modelling, returning visitors and ad blockers all move the final number.</p>
            <p>The one comparison we can state as a number is a named case. At <strong>Incapto</strong>, a Shopify store running GA4 with Consent Mode, GA4 missed <strong>29% of real visits and 45% of real pageviews</strong> over 48 days, measured on the same site and the same days (<Link href="/case-studies/incapto" className={link}>case study</Link>). It is one store, not a benchmark.</p>
            <p>The business impact of a gap like that:</p>
            <ul className={dashList}>
              <li><strong>Revenue attribution</strong>: conversions from visitors who refused cookies are missing or credited to the wrong channel</li>
              <li><strong>Marketing ROI</strong>: uneven across campaigns, which is worse than uniformly low</li>
              <li><strong>A/B testing</strong>: results biased by the exclusion of privacy-conscious users</li>
            </ul>
            <p>Measure it on your own site: run both tools for 30 days and compare each against a source neither controls, such as your order table or your ad platform&apos;s click counts.</p>
            <h2 className={h2}>Browser Privacy Features Impact</h2>
            <p>Browsers increasingly restrict cookie-based tracking:</p>
            <h3 className={h3}>Safari ITP (Intelligent Tracking Prevention)</h3>
            <ul className={dashList}>
              <li><strong>Script-set first-party cookies</strong>: capped at 7 days (<a href="https://webkit.org/tracking-prevention/" className={link} target="_blank" rel="noopener noreferrer">WebKit</a>)</li>
              <li><strong>Third-party cookies</strong>: blocked</li>
              <li><strong>Impact</strong>: a returning Safari visitor who hasn&apos;t visited for a week looks new to cookie-based tools, on top of any consent gap</li>
            </ul>
            <h3 className={h3}>Firefox ETP (Enhanced Tracking Protection)</h3>
            <ul className={dashList}>
              <li><strong>Third-party cookies</strong>: isolated or blocked by default</li>
              <li><strong>Stricter modes</strong>: can block known analytics scripts</li>
              <li><strong>Impact</strong>: further loss on top of the consent gap</li>
            </ul>
            <h3 className={h3}>Chrome</h3>
            <ul className={dashList}>
              <li><strong>Third-party cookies</strong>: blocked by Safari and Firefox; Google dropped its plan to remove them from Chrome</li>
            </ul>
            <p>Because it doesn&apos;t use cookies, Sealmetrics works the same way across Safari, Firefox, Chrome, Brave and other browsers. An ad blocker that stops the script still hides the visit.</p>
            <h2 className={h2}>Performance Comparison</h2>
            <h3 className={h3}>Page Load Impact</h3>
            <p>Script weight and load timing are measured, not estimated, in the <Link href="/docs/guides/tracker-performance-report" className={link}>tracker performance report</Link>. Measured on 3 December 2026, the Sealmetrics tracker was 2.2 KB uncompressed and loads with <code className={code}>defer</code>, while a cookie-based setup loads gtag.js (about 437 KB uncompressed that day) plus a consent management platform and its banner.</p>
            <h2 className={h2}>Migration Considerations</h2>
            <h3 className={h3}>When to Stay Cookie-Based</h3>
            <p>Cookie-based analytics may still be appropriate if:</p>
            <ul className={dashList}>
              <li>You only operate in markets where analytics cookies don&apos;t need consent</li>
              <li>You need cross-device tracking (same user, multiple devices)</li>
              <li>You need user-level visitor history over 12+ months</li>
              <li>You already have very high cookie acceptance rates</li>
            </ul>
            <h3 className={h3}>When to Switch to Cookieless</h3>
            <p>Cookieless analytics fits if:</p>
            <ul className={dashList}>
              <li>A significant share of your traffic is in the EU</li>
              <li>Your cookie acceptance rate is low</li>
              <li>Your DPO is pushing back on your current setup</li>
              <li>You want to measure the traffic you lose today to the cookie banner</li>
              <li>You want to remove the consent banner for your analytics</li>
              <li>You want a lighter page</li>
              <li>You want a simpler legal assessment</li>
            </ul>
            <h3 className={h3}>Migration Process</h3>
            <p>Switching from Google Analytics to Sealmetrics:</p>
            <p><strong>Preparation</strong> (Day 1):</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Export historical GA data</li>
              <li>Document current reports and dashboards</li>
              <li>Identify key metrics to preserve</li>
            </ol>
            <p><strong>Implementation</strong> (Day 1):</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Add the Sealmetrics script tag</li>
              <li>Run dual tracking (GA + Sealmetrics) for 7–30 days</li>
              <li>Compare the numbers against a source neither tool controls</li>
            </ol>
            <p><strong>Transition</strong> (Day 30):</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Remove the consent banner if it was only used for analytics</li>
              <li>Remove the Google Analytics script</li>
              <li>Update the privacy policy</li>
              <li>Train the team on the new dashboard</li>
            </ol>
            <p><strong>Completion</strong> (Day 31+):</p>
            <ul className={dashList}>
              <li>Data capture no longer dependent on consent</li>
              <li>No consent banner for its own analytics (self-assessed; Germany: open question)</li>
              <li>Designed to comply with the GDPR</li>
              <li>Lighter pages</li>
            </ul>
            <h2 className={h2}>Cost Comparison</h2>
            <h3 className={h3}>Cookie-Based Analytics Total Cost</h3>
            <p>Google Analytics is free; the infrastructure around it is not:</p>
            <ul className={dashList}>
              <li><strong>Consent management platform</strong>: a recurring subscription, or development time for a custom banner</li>
              <li><strong>Legal review</strong>: before launch and whenever the setup changes</li>
              <li><strong>Ongoing compliance</strong>: policy updates and banner re-testing</li>
              <li><strong>Data loss cost</strong>: the visitors who reject the banner go untracked, distorting every channel comparison you make</li>
            </ul>
            <h3 className={h3}>Cookieless Analytics Total Cost</h3>
            <p>Sealmetrics pricing (volume-based, unlimited sites and users):</p>
            <ul className={dashList}>
              <li><strong>Free start</strong>: the first 1M events, with no card</li>
              <li><strong>Growth</strong>: €599/month (5M events) — €499/month with annual billing</li>
              <li><strong>Scale</strong>: €1,079/month (15M events) — €899/month with annual billing</li>
              <li><strong>Enterprise</strong>: custom pricing (unlimited events)</li>
              <li><strong>Consent management for Sealmetrics itself</strong>: not needed</li>
              <li><strong>Consent-driven data loss</strong>: none (no banner for its own analytics)</li>
            </ul>
            <p>Compare the costs on your own numbers: subscription, consent tooling, and the traffic the banner hides.</p>
            <h2 className={h2}>Conclusion: The Case for Cookieless Analytics</h2>
            <p>The technical comparison favours cookieless analytics for EU marketing teams: it measures the visitors the banner hides, needs a lighter script and no consent tooling for its own analytics, and simplifies the legal assessment.</p>
            <p>Cookie-based analytics worked for two decades, but consent banners, browser privacy features and user behaviour have changed what it can see. Losing the visitors who reject the banner — unevenly, and skewed toward your most privacy-aware customers — is a poor basis for budget decisions.</p>
            <p>Sealmetrics removes both cookies and IP storage, which, on our own assessment, is what lets it measure all the traffic you lose today to the cookie banner, without one.</p>
            <p>For businesses operating in EU markets, start dual tracking, compare the numbers against a source neither tool controls, and see the visitors your banner hides.</p>
          </div>

          <CommercialModule hook="Want to see the visitors your cookie banner hides? Measure cookieless alongside your current tool and compare on your own numbers." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Frequently Asked Questions" />
        </div>
      </article>
    </V5Page>
  );
}
