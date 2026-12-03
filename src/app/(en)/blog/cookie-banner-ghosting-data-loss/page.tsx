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
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/cookie-banner-ghosting-data-loss.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 */

const SLUG = "cookie-banner-ghosting-data-loss";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Cookie Banner Ghosting: Why Analytics Loses Part of Your Data";
const DESCRIPTION =
  "Many visitors never answer the cookie banner, they ignore it. Why ghosting, not rejection, is the quiet reason cookie-based analytics loses data.";
const OG_DESCRIPTION =
  "Many visitors never answer the cookie banner, they ignore it. Why ghosting, not rejection, is the quiet reason cookie-based analytics loses data.";

export const metadata: Metadata = {
  title: "Cookie Banner Ghosting: Why Analytics Loses Data",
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
    "question": "How many users ghost cookie banners?",
    "answer": "Often enough that ghosting, not rejection, is the larger group. In our experience with clients, between 40% and 60% of traffic doesn't accept cookies, and of those who do, 40% don't accept on the first pageview. Be careful what you infer: those are consent figures, not your data loss. The loss that reaches your reports is smaller than the raw non-acceptance rate, and specific to each site."
  },
  {
    "question": "Why do users ghost banners instead of rejecting?",
    "answer": "Decision avoidance: decision fatigue, status quo bias, choice overload, temporal discounting, reactance and banner blindness. Ghosting takes no effort; clicking \"Reject\" does."
  },
  {
    "question": "Is banner ghosting the same as cookie rejection?",
    "answer": "No. Rejection is an active click on \"Reject All\" or a customised refusal. Ghosting is ignoring the banner. For analytics, both mean no tracking for that visit, but ghosting is often the larger group and is harder to quantify, because it generates no event."
  },
  {
    "question": "What's the total data loss from ghosting plus rejection?",
    "answer": "It depends on your sector, the strength of your brand and where your traffic comes from. Measure it side by side on your own site; in the Incapto case (one store, not a benchmark), GA4 did not record 29% of real visits. Don't reach a number by adding ghosting and rejection together — Consent Mode models part of the gap back in, and some ghosters accept on a later visit."
  },
  {
    "question": "Can cookie-based analytics solve the ghosting problem?",
    "answer": "No. Ghosting is caused by the existence of the banner, not by its design. Cookie-based analytics needs consent under ePrivacy Article 5(3), consent needs a banner, and banners trigger decision avoidance."
  },
  {
    "question": "How does Sealmetrics avoid banner ghosting?",
    "answer": "Sealmetrics doesn't use cookies and stores nothing on the device, so on our own assessment no consent is required for its analytics (in Germany an open question). With no banner for analytics, there is nothing to ghost. Measurement begins on page load."
  },
  {
    "question": "Is cookieless analytics legal without a consent banner?",
    "answer": "On Sealmetrics' own assessment, yes, when it is genuinely cookieless and stores no data that identifies anyone. ePrivacy Article 5(3), the rule that mandates cookie banners, applies to storing or reading information on the device — Sealmetrics stores nothing, and the browser properties it reads for the session identifier rely on the audience-measurement exemption. The GDPR governs personal data: the daily-rotating session identifier is pseudonymised data while its salt exists, so Sealmetrics relies on legitimate interest for that short-lived data, and reports are always aggregated. No supervisory authority certifies or approves individual analytics tools."
  },
  {
    "question": "What happens to my historical Google Analytics data?",
    "answer": "It stays in Google Analytics for as long as Google retains it under your property's settings. Export what you need before you stop maintaining the property. Sealmetrics measures from installation forward."
  },
  {
    "question": "How long does it take to migrate from GA4 to Sealmetrics?",
    "answer": "Installing the tracker takes 5 to 30 minutes depending on the platform. With a parallel-running period, validation and team training, a migration typically takes a few weeks."
  },
  {
    "question": "Will I lose conversion tracking without cookies?",
    "answer": "No. Sealmetrics records conversions, goals and custom events without cookies, whatever the visitor's consent choice. Source, medium and campaign come from the referrer and UTM parameters, and each conversion is credited last click."
  },
  {
    "question": "What about users who block JavaScript?",
    "answer": "Visitors who block JavaScript, or whose ad blocker stops the tracker, cannot be measured by any JavaScript-based analytics, Sealmetrics included. The difference is what sits on top: cookie-based analytics loses those visitors plus the ghosters and the rejecters."
  },
  {
    "question": "Can I use Sealmetrics with Google Tag Manager?",
    "answer": "Yes, through Google Tag Manager or directly in the HTML <head>. Direct installation is simpler when GTM isn't needed for other tags."
  },
  {
    "question": "Does Sealmetrics track across subdomains?",
    "answer": "Yes. Sessions continue across subdomains of the same site. Sealmetrics does not track across separate sites."
  },
  {
    "question": "How does Sealmetrics handle returning visitors?",
    "answer": "It doesn't identify them. When a visitor returns on another day, that visit is counted as a new, independent entrance. There is no cross-session history or profile."
  },
  {
    "question": "Can users opt out of Sealmetrics tracking?",
    "answer": "Sealmetrics stores no data that identifies a visitor, and the session identifier becomes unrecoverable after the daily rotation, so there is no individual record to exclude. Sealmetrics does not read Do Not Track or Global Privacy Control signals (see GPC and DNT signals) and has no opt-out API. A site that wants to honour those signals, or an objection, can simply not load the tracker for that visitor, and should describe its approach in its privacy policy."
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

export default function CookieBannerGhostingDataLossPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Cookie banner ghosting" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Data quality",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Cookie banner ghosting", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr", ".key-takeaways"] })} />

      <article className="pt-12 pb-28 bg-v5-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Data quality
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="17 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Many visitors never answer the cookie banner: they ignore it. Ghosting, not rejection, is the quiet reason cookie-based analytics loses the visitors who reject or ignore the banner.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-v5-paper-white border border-warm-100 rounded-v5">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Key Takeaways</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li><strong>Many visitors ignore cookie banners entirely</strong> without making any decision (banner ghosting)</li>
              <li><strong>Combined with outright rejection, cookie-based analytics loses the visitors who reject or ignore the banner</strong> — how many depends on sector, brand strength and traffic sources</li>
              <li><strong>Banner ghosting is psychological avoidance behaviour</strong>, not technical blocking</li>
              <li><strong>Cookie-based analytics cannot remove it</strong> — the banner itself causes the behaviour</li>
              <li><strong>Cookieless analytics like Sealmetrics needs no banner for its own analytics</strong>, so there is no consent-driven data loss to begin with</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <h2 className={h2}>Introduction</h2>
            <p><strong>The quieter threat to your analytics isn&apos;t cookie rejection — it&apos;s cookie banner ghosting.</strong></p>
            <p>While marketers watch rejection rates (users clicking &quot;Reject All&quot;), the larger drain is often the visitors who simply ignore the consent banner. They don&apos;t accept. They don&apos;t reject. They just carry on.</p>
            <p>This is &quot;banner ghosting&quot;, or decision avoidance: faced with an unwanted decision, people put it off or avoid it entirely. Cookie consent banners trigger that behaviour at scale.</p>
            <p><strong>The math nobody runs</strong>:</p>
            <ul className={dashList}>
              <li><strong>One group ignores the banner</strong> — no decision, no consent, no tracking</li>
              <li><strong>A second group rejects outright</strong> — explicit refusal, no tracking</li>
              <li><strong>Only the accepters are measured</strong> — and how big that group is depends on who your visitors are</li>
            </ul>
            <p>In our experience with clients, between 40% and 60% of traffic doesn&apos;t accept cookies. And of those who do, 40% don&apos;t accept on the first pageview. That is a consent figure, not a loss figure: what cookie-based analytics actually loses is driven by your sector, the strength of your brand and where your traffic comes from. A recognised consumer brand whose visitors mostly arrive direct loses less; a site buying cold traffic in a privacy-sensitive market loses more. The only reliable number is the one you measure on your own site.</p>
            <p>This isn&apos;t a rounding error. Companies running cookie-based analytics make decisions on part of their traffic, and never a random part: the visitors who go missing are systematically different from the ones who stay.</p>
            <p><strong>The answer</strong>: measure with a tool that doesn&apos;t need the banner for its own analytics. On our own assessment Sealmetrics is one (Germany is an open question, see below). No banner for analytics means no ghosting and no rejection of analytics. Nothing that identifies anyone is stored, the session identifier rotates daily and becomes unrecoverable, and reports are always aggregated.</p>
            <h2 className={h2}>The Banner Ghosting Phenomenon</h2>
            <h3 className={h3}>What is Banner Ghosting?</h3>
            <p><strong>Banner ghosting</strong> occurs when a website visitor:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Sees the cookie consent banner</li>
              <li>Does not click &quot;Accept All&quot;</li>
              <li>Does not click &quot;Reject All&quot;</li>
              <li>Does not customise preferences</li>
              <li>Continues using the site with the banner present</li>
            </ol>
            <p>The visitor neither consents nor refuses. While that lasts, cookie-based analytics cannot track them, because no consent has been given.</p>
            <p>A caution before you reach for a calculator: <strong>ghosting rates are a statement about your banner, not about your dataset.</strong> How much analytics data you actually lose is a different number, and a smaller one. We work through why below.</p>
            <h3 className={h3}>Psychology of Decision Avoidance</h3>
            <p>Banner ghosting is not a technical phenomenon — it&apos;s psychological. Visitors ghost banners because of well-documented cognitive biases:</p>
            <p><strong>Decision fatigue</strong>: web users meet many cookie banners a day, and each one demands a privacy decision. After the first few, people start ignoring them to conserve effort.</p>
            <p><strong>Status quo bias</strong>: the status quo, from the visitor&apos;s point of view, is &quot;get on with what I came to do&quot;. Ignoring the banner preserves it; clicking requires a deliberate decision.</p>
            <p><strong>Choice overload</strong>: banners often present several categories — necessary, functional, analytics, marketing — at once. Too many choices lead to no choice.</p>
            <p><strong>Temporal discounting</strong>: the privacy implications of cookies are abstract and future; access to the content is immediate. People discount the future cost and skip the decision.</p>
            <p><strong>Reactance</strong>: a banner that stands between the visitor and the content feels like a restriction. Refusing to engage is a quiet way to reassert control.</p>
            <p><strong>Banner blindness</strong>: years of popups and overlays have trained people to filter out rectangular boxes. Many don&apos;t register the banner as something that needs action.</p>
            <h3 className={h3}>How Long Ghosting Lasts</h3>
            <p>Ghosting takes a few recognisable forms:</p>
            <p><strong>Single-session ghosters</strong> ignore the banner for a whole visit: they browse, may convert, and leave. If they come back days later, they often ignore it again.</p>
            <p><strong>Multi-session ghosters</strong> ignore the banner across several visits over days or weeks.</p>
            <p><strong>Permanent ghosters</strong> never interact with cookie banners on any site.</p>
            <p>For cookie-based analytics, ghosting is functionally equivalent to rejection while it lasts: no data is captured for that visit.</p>
            <h3 className={h3}>What Happens Technically</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Visitor arrives</strong>: the browser loads the page</li>
              <li><strong>Analytics script loads</strong> but checks for consent and finds none</li>
              <li><strong>Banner displays</strong></li>
              <li><strong>Visitor ignores the banner</strong></li>
              <li><strong>Analytics waits</strong>: it cannot set its cookies without consent</li>
              <li><strong>Visitor browses</strong> — views pages, clicks, maybe converts</li>
              <li><strong>No tracking occurs</strong> for any of it</li>
              <li><strong>Visitor leaves</strong> without ever having been measured</li>
            </ol>
            <p>From the analytics platform&apos;s point of view, the visit never happened — unless Consent Mode models it back in as an estimate.</p>
            <h3 className={h3}>Banner Ghosting vs Technical Blocking</h3>
            <p><strong>Technical blocking</strong> (ad blockers, privacy extensions):</p>
            <ul className={dashList}>
              <li>The visitor actively installs something</li>
              <li>It stops analytics scripts from loading</li>
              <li>It reflects an active privacy preference</li>
            </ul>
            <p><strong>Banner ghosting</strong>:</p>
            <ul className={dashList}>
              <li>The visitor passively ignores the banner</li>
              <li>Analytics scripts load but cannot set cookies</li>
              <li>It reflects decision avoidance, not necessarily a privacy preference</li>
            </ul>
            <p>Both lose data. <strong>Cookieless analytics removes the ghosting loss for its own measurement, but not technical blocking</strong>: a visit where the tracker never runs is not measured by any JavaScript-based tool.</p>
            <h2 className={h2}>What Ghosting Actually Costs You</h2>
            <h3 className={h3}>The Real Data Loss Math</h3>
            <p><strong>The usual analysis</strong>: count the people who clicked &quot;Reject All&quot;, call that your data loss, move on. That assumes every visitor makes a decision. Many don&apos;t.</p>
            <p><strong>What actually determines the number</strong>: three variables, none of which is the banner&apos;s design.</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Your sector.</strong> A privacy-sensitive vertical — finance, health, anything a visitor would rather not be seen browsing — pushes acceptance down.</li>
              <li><strong>Your brand strength.</strong> People accept cookies from brands they know and trust. An unfamiliar domain gets ghosted.</li>
              <li><strong>Your traffic sources.</strong> Direct and branded-search visitors arrive with intent and accept more often. Cold bought traffic does not.</li>
            </ol>
            <p>Businesses differ, which is why no single percentage holds for everyone.</p>
            <h3 className={h3}>Why the Loss Is Smaller Than the Non-Acceptance Rate</h3>
            <p><strong>The share of visitors who don&apos;t accept the banner is not the share of data you lose.</strong> Two things sit in between:</p>
            <p><strong>Consent Mode modelling.</strong> Google Consent Mode v2 sends cookieless pings for non-consenting users and models the missing conversions and sessions from them. That modelled data is an estimate rather than an observation — you cannot segment it, you cannot trust it at low volumes, and you should not present it to a board as measured fact — but it recovers part of the gap.</p>
            <p><strong>Repeat visits.</strong> A visitor who ghosts on Monday may accept on Thursday. Ghosting is per visit, so part of the ghosted population folds back into your measured data over time.</p>
            <p>Net of both, the honest figure for a cookie-based setup is the consent gap you measure — not the larger number you get by adding ghosters and rejecters. <strong>The problem is real without inflation</strong>, and inflated numbers are the fastest way to lose an argument with a sceptical CFO. The one comparison we can state as a number is a named case: at Incapto, a Shopify store running GA4 with Consent Mode, GA4 missed 29% of real visits and 45% of real pageviews over 48 days (<Link href="/case-studies/incapto" className={link}>case study</Link>). One store, not a benchmark.</p>
            <h3 className={h3}>Site by Site: Why the Loss Varies</h3>
            <p>The profile of your business predicts more than the country does. Three sketches:</p>
            <p><strong>Profile A — strong consumer brand, mostly direct traffic</strong></p>
            <pre className={pre}><code>{"Sector:      retail / DTC, a name people recognise\nTraffic:     direct + branded search\nAcceptance:  comparatively high (visitors already trust the brand)\nData loss:   at the low end"}</code></pre>
            <p><strong>Profile B — mid-market B2B, mixed acquisition</strong></p>
            <pre className={pre}><code>{"Sector:      SaaS / professional services\nTraffic:     organic, paid search, social referrals\nAcceptance:  moderate, and inconsistent between channels\nData loss:   in between, and uneven across channels"}</code></pre>
            <p>The dangerous case: the loss distorts comparisons between channels rather than just shrinking the totals.</p>
            <p><strong>Profile C — cold paid traffic, privacy-sensitive market</strong></p>
            <pre className={pre}><code>{"Sector:      finance, health, legal, anything sensitive\nTraffic:     bought, cold, no prior brand relationship\nAcceptance:  low\nData loss:   at the high end"}</code></pre>
            <h3 className={h3}>Why Ghosting Makes Rejection Statistics Misleading</h3>
            <p>Published &quot;rejection rates&quot; are usually <strong>rejection among the visitors who engaged with the banner</strong>, not among all visitors — and neither is your data loss rate.</p>
            <pre className={pre}><code>{"Rejections / (Acceptances + Rejections)   =   rejection rate among deciders\nNon-accepters / All visitors              =   your consent gap\nMeasured shortfall vs reality             =   your actual data loss"}</code></pre>
            <p>Focusing on rejection rates understates the behaviour. Summing ghosting and rejection overstates the damage. <strong>Ghosting is often larger than rejection</strong> and gets little attention because ghosters generate no event at all — there is no click to count.</p>
            <h3 className={h3}>Sample Bias: Who Accepts Cookies?</h3>
            <p>The visitors who accept cookies are not a random sample of your audience. Visitors who are more privacy-aware, more technical or more sceptical of an unfamiliar site are more likely to ghost or reject. Your cookie-based reports therefore describe a self-selected group.</p>
            <p>Example: you A/B test a checkout change. Among cookie accepters, variant B converts better, so you deploy it. If the visitors you don&apos;t measure react differently — say, more privacy-aware buyers who distrust the new form — the result in production can differ from the test. The test was valid for the sample, not necessarily for your audience.</p>
            <p>Cookieless analytics reduces that bias for your own measurement: it reports on visitors whatever their consent choice, minus those whose browser blocks the tracker.</p>
            <h3 className={h3}>An Illustration: How Uneven Loss Reorders Channels</h3>
            <p>The capture rates below are <strong>hypothetical, chosen only to show the mechanism</strong> — they are not typical values. Measure your own.</p>
            <p>A team spends €10,000 on search ads and €4,000 on LinkedIn. Cookie-based analytics shows 200 conversions from search (€50 CPA) and 40 from LinkedIn (€100 CPA). LinkedIn looks twice as expensive, so its budget gets cut.</p>
            <p>Now suppose search visitors, who arrive with intent, accept the banner more often (say 60% measured) and LinkedIn&apos;s B2B audience less often (say 40%). The underlying figures are about 333 search conversions (€30 CPA) and 100 from LinkedIn (€40 CPA). LinkedIn is still the more expensive channel — but by a third, not by double, and it was cut on a gap that was mostly a measurement artefact.</p>
            <p><strong>Uneven loss between channels doesn&apos;t shrink your report, it reorders it.</strong> The channel that looks worst may simply be the channel whose audience reads cookie banners.</p>
            <h2 className={h2}>Why Cookie-Based Analytics Cannot Remove Ghosting</h2>
            <p>Banner ghosting is not an engineering problem a cookie-based tool can fix. It is caused by the banner. As long as a banner is needed, ghosting will occur.</p>
            <h3 className={h3}>Approaches That Fall Short</h3>
            <p><strong>1. Consent Mode</strong></p>
            <ul className={dashList}>
              <li>Sends cookieless pings and models non-consenting visitors</li>
              <li>Still requires a banner, so ghosting continues</li>
              <li>Modelled data is estimated, not observed — you can&apos;t segment or drill into it</li>
              <li>Modelling quality degrades at low traffic volumes</li>
              <li>It narrows the gap rather than closing it</li>
            </ul>
            <p><strong>2. Delayed banners</strong></p>
            <ul className={dashList}>
              <li>Showing the banner after a delay or a scroll defers ghosting rather than removing it</li>
              <li>Tracking before consent is not allowed, so nothing is gained for analytics in the meantime</li>
            </ul>
            <p><strong>3. Banner design optimisation</strong></p>
            <ul className={dashList}>
              <li>Regulators, the CNIL among them, require &quot;Reject&quot; to be as easy as &quot;Accept&quot;</li>
              <li>Dark patterns (hiding &quot;Reject&quot;, pre-ticked boxes) are not allowed</li>
              <li>Design changes can move acceptance a little; they don&apos;t remove decision avoidance</li>
            </ul>
            <p><strong>4. Incentivised consent</strong></p>
            <ul className={dashList}>
              <li>Consent must be freely given under the GDPR, so incentives are legally delicate</li>
              <li>Decision avoiders ignore the offer as well</li>
            </ul>
            <h3 className={h3}>The Structural Problem</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>ePrivacy Article 5(3) requires consent</strong> to store or read information on a user&apos;s device, which is what analytics cookies do</li>
              <li><strong>Consent requires a banner</strong></li>
              <li><strong>Banners trigger ghosting</strong> through decision avoidance</li>
              <li><strong>Ghosting prevents tracking</strong> because no consent was given</li>
            </ol>
            <p>This cycle cannot be broken inside a cookie-based architecture. The way out for your own measurement is analytics that doesn&apos;t need the banner.</p>
            <h3 className={h3}>Why Cookieless Analytics Removes Ghosting</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>No cookies</strong> used for analytics</li>
              <li><strong>No consent required for its own analytics</strong>, because nothing is stored on the device, the browser properties read for the session identifier rely on the audience-measurement exemption from ePrivacy Article 5(3), and the session identifier rotates daily and becomes unrecoverable (our self-assessment)</li>
              <li><strong>No banner needed</strong> for analytics</li>
              <li><strong>Nothing to ghost</strong> for analytics: we measure all the traffic you lose today to the cookie banner</li>
            </ol>
            <p>If your site still needs a banner for other tags (advertising, social), visitors will still see it — but your analytics no longer depends on their answer.</p>
            <h2 className={h2}>How Sealmetrics Works</h2>
            <h3 className={h3}>Cookieless Tracking</h3>
            <p><strong>Session-ID tracking (primary method)</strong>:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Visitor arrives</strong></li>
              <li><strong>Session identifier computed</strong> in the browser from a hash of standard device characteristics (user agent, timezone, languages, screen resolution and similar) plus your site&apos;s account ID</li>
              <li><strong>No browser storage</strong>: never stored on the device — no cookies, no localStorage, no sessionStorage</li>
              <li><strong>Session tracking</strong>: pageviews in the same visit share the identifier</li>
              <li><strong>Expiry and daily re-keying</strong>: the session ends after 2 hours of inactivity, and before anything is stored the server re-keys the identifier with a daily salt that is destroyed on rotation — so visits cannot be linked across days, not even by Sealmetrics</li>
              <li><strong>No consent required for its own analytics</strong>: nothing is stored on the device, and the browser properties read to compute the identifier rely on the audience-measurement exemption; the short-lived pseudonymised operational data relies on legitimate interest, GDPR Article 6(1)(f)</li>
            </ol>
            <p><strong>Isolated hits (fallback)</strong>: for visits where no session identifier arrives, each pageview is counted on its own as a new entrance.</p>
            <h3 className={h3}>Why No Consent Is Required</h3>
            <p>Two separate tracks, and it is worth keeping them apart:</p>
            <p><strong>Track one — ePrivacy Article 5(3).</strong> This is the rule that actually mandates cookie banners. It requires consent to store information on, or gain access to information stored in, a user&apos;s device. Sealmetrics writes nothing to the device. It does read standard browser properties to compute its session identifier, so Article 5(3) is engaged by that read, and Sealmetrics relies on the audience-measurement exemption for it rather than on consent.</p>
            <p><strong>Track two — GDPR.</strong> While its key and daily salt exist, the session identifier is a pseudonym, and pseudonymised data is personal data (Recital 26). Sealmetrics keeps that window short: the salt rotates daily and the old one is destroyed, after which not even Sealmetrics can reconstruct the identifier; the per-hit log is purged after one day, and reports are always aggregated. That minimal operational data relies on legitimate interest, Article 6(1)(f).</p>
            <p>We don&apos;t store IPs. To filter bots we check the IP in flight against a public list of automated-traffic IPs, and don&apos;t keep it.</p>
            <p><strong>Regulatory guidance</strong>: the CNIL publishes criteria under which audience measurement can run without consent. It does not certify or approve individual tools, and neither does any other supervisory authority. See our <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL self-assessment</Link> for how we assess ourselves against them. In Germany the question is open — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link>.</p>
            <h3 className={h3}>Data Capture Comparison</h3>
            <p><strong>Cookie-based analytics</strong>:</p>
            <pre className={pre}><code>{"Ghosting + rejection: the missing slice\nConsent Mode:         models part of it back, as estimates\nData capture:         visitors who consent, varying by sector,\n                      brand strength and traffic sources"}</code></pre>
            <p><strong>Cookieless analytics (Sealmetrics)</strong>:</p>
            <pre className={pre}><code>{"Banner for analytics: none, so no ghosting or rejection of analytics\nData capture:         visits whose browser runs the tracker,\n                      minus the blockers no JavaScript tool can see\nConsent-driven loss:  none"}</code></pre>
            <h2 className={h2}>Migrating to Cookieless Analytics</h2>
            <h3 className={h3}>Step 1: Measure Your Gap</h3>
            <p><strong>Install Sealmetrics alongside your current analytics</strong>:</p>
            <pre className={pre}><code>{"<!-- Keep existing Google Analytics -->\n<script async src=\"https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID\"></script>\n\n<!-- Add Sealmetrics -->\n<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p>Run both for 14 to 30 days and compare visits and conversions. There is no standard figure to compare yours against: the gap depends on your sector, your banner and your audience. Before you trust it, check your setup: a very small gap usually means Consent Mode modelling is filling in your GA4 side, and a very large one usually means a tagging error. Then reconcile both against a source neither tool controls — your order table, your payment processor, or your ad platforms&apos; click counts.</p>
            <h3 className={h3}>Step 2: Validate Your Legal Position</h3>
            <p><strong>Review what Sealmetrics processes</strong>:</p>
            <ul className={dashList}>
              <li>No cookies</li>
              <li>No IP addresses stored (not even hashed)</li>
              <li>No cross-site tracking and no third-party data sharing</li>
              <li>Session identifiers re-keyed daily on the server, never written to the device</li>
              <li>Analytics data hosted and processed only in the EU (Dublin)</li>
            </ul>
            <p><strong>With your DPO</strong>: share the Sealmetrics privacy documentation and DPA, and review the reasoning above.</p>
            <p><strong>Update your privacy policy</strong>, for example:</p>
            <pre className={pre}><code>{"We use Sealmetrics, a cookieless analytics service, to understand website\nusage and improve user experience. Sealmetrics does not use cookies, does not\nstore IP addresses, and stores no data that identifies anyone. Nothing is stored\non your device; standard browser properties are read only to compute a session\nidentifier that changes daily and cannot link your visits across days. Once\nrotated, not even Sealmetrics can reconstruct it, and reports are always\naggregated."}</code></pre>
            <h3 className={h3}>Step 3: Review the Consent Banner</h3>
            <p>If analytics was the only reason for your banner, you can remove it — after checking every other tag the consent platform gates (advertising pixels, social embeds, chat widgets). If other tags still need consent, keep the banner for them; your analytics no longer depends on it.</p>
            <h3 className={h3}>Step 4: Decide on Google Analytics</h3>
            <p>If you no longer need it, remove the GA4 tag and export the history you want to keep (reports or a BigQuery export). If you rely on Google Ads features, you may keep it alongside Sealmetrics.</p>
            <h3 className={h3}>Step 5: Verify</h3>
            <ul className={dashList}>
              <li><strong>Reconcile against a source of truth</strong>: compare Sealmetrics orders and revenue with your shop or payment processor over the same days. Expect a small gap — visits where the JavaScript never runs are not measured. At Incapto, Sealmetrics recorded 95.7% of real online orders (<Link href="/case-studies/incapto" className={link}>case study</Link>).</li>
              <li><strong>Test browsers</strong>: Chrome, Safari and Firefox, desktop and mobile, and check visits arrive in real time</li>
              <li><strong>Test conversions</strong>: complete test purchases or signups and check source, medium and campaign</li>
            </ul>
            <h3 className={h3}>Step 6: Re-Run Old Decisions</h3>
            <p>The finding is rarely the headline difference. It is which channels, devices and pages rise more than the average — those are the ones whose audiences consented least, and the ones your old reports undervalued. Re-run channel budgets on the new numbers and see which decisions flip.</p>
            <h2 className={h2}>Conclusion</h2>
            <p><strong>Ghosting, more than rejection, is the quiet cause of analytics data loss.</strong> Combined with explicit rejection, it produces a real gap whose size depends on your sector, the strength of your brand and where your traffic comes from. The missing visitors aren&apos;t privacy extremists running ad blockers; they&apos;re ordinary people avoiding a decision, which is exactly why they go missing in a systematic pattern rather than an even one.</p>
            <p>Cookie-based analytics cannot remove that, because the banner causes it. Cookieless analytics can, for your own measurement: no banner for analytics, nothing to ghost, and the traffic you lose today to the cookie banner measured. The broader case is set out in <Link href="/consentless-analytics" className={link}>consentless analytics</Link>.</p>
          </div>

          <CommercialModule hook="How many of your visitors ghost the banner? Run Sealmetrics alongside your current tool and see which channels move most." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Frequently Asked Questions" />
        </div>
      </article>
    </V5Page>
  );
}
