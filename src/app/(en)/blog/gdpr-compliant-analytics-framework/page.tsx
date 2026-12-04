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
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/gdpr-compliant-analytics-framework.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 * Slug kept from the docs blog; title and copy no longer state GDPR compliance as a fact (brain ruling 1).
 */

const SLUG = "gdpr-compliant-analytics-framework";
const URL = `/blog/${SLUG}`;
const HEADLINE = "GDPR and Web Analytics: A Framework for 2026";
const DESCRIPTION =
  "What the GDPR and ePrivacy ask of web analytics: legal bases, a checklist, country notes and how to measure without losing visitors to the banner.";
const OG_DESCRIPTION =
  "What the GDPR and ePrivacy ask of web analytics: legal bases, a checklist, country notes and how to measure without losing visitors to the banner.";

export const metadata: Metadata = {
  title: "GDPR and Web Analytics: A Framework for 2026",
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
    "question": "Is Google Analytics GDPR-compliant?",
    "answer": "It depends on the configuration and on consent. Google Analytics uses cookies, so in the EU it needs consent under ePrivacy Article 5(3), which means a banner and the visitors who reject or ignore it. Google states that GA4 does not log or store IP addresses (Google, checked 3 December 2026). In 2022, the Austrian, French and Italian authorities found specific Google Analytics implementations unlawful on transfer grounds; those decisions predate the EU-US Data Privacy Framework adopted in July 2023. Sealmetrics is designed to comply with the GDPR without a banner for its own analytics (our self-assessment, not a certification)."
  },
  {
    "question": "Can I use analytics without a cookie banner?",
    "answer": "On our own assessment, yes, with properly implemented cookieless analytics like Sealmetrics (in Germany an open question). Cookie banners are required by the ePrivacy Directive when websites store information on user devices or read information from them, unless an exemption applies. If your analytics uses no cookies and whatever it reads is covered by an exemption, no banner is needed for it. The GDPR is a separate question, and both have to be satisfied."
  },
  {
    "question": "What's the difference between legitimate interest and consent?",
    "answer": "Consent (Article 6(1)(a)) requires users to opt in before processing begins: for analytics, a banner and the consent gap in your data. Legitimate interest (Article 6(1)(f)) allows processing when your interest is not overridden by the user's rights, provided the purpose is audience measurement rather than advertising, collection is minimised, safeguards are in place and users can object. What makes legitimate interest strong is how little data you hold."
  },
  {
    "question": "Does hashing IP addresses make them anonymous under the GDPR?",
    "answer": "No. Hashing is pseudonymisation, not anonymisation, and Recital 26 states that pseudonymised data \"which could be attributed to a natural person by the use of additional information should be considered to be information on an identifiable natural person.\" Sealmetrics never stores IP addresses, hashed or otherwise."
  },
  {
    "question": "How long can I store analytics data under the GDPR?",
    "answer": "The GDPR doesn't set a number: keep data only as long as necessary for documented purposes. The CNIL's criteria for consent-exempt audience measurement cap retention of the collected data at 25 months and tracker lifetime at 13 months. Sealmetrics keeps aggregates and conversion events for 24 months, with automatic deletion."
  },
  {
    "question": "Do I need a DPA with my analytics provider?",
    "answer": "Yes. GDPR Article 28 requires a written contract between controller and processor covering the subject matter, duration, nature and purpose of processing, the types of data and data subjects, and the processor's obligations. Sealmetrics includes a standard DPA."
  },
  {
    "question": "Do I need a DPIA?",
    "answer": "A DPIA is required under Article 35 when processing is likely to result in high risk — for example systematic profiling with significant effects or large-scale processing of special-category data. Minimal cookieless analytics usually doesn't reach that threshold; document your reasoning either way."
  },
  {
    "question": "Can I use Sealmetrics without consent in Germany (TDDDG)?",
    "answer": "It is an open question. Sealmetrics' reading is that no consent is needed, but check with your DPO or counsel: the DSK does not extend the §25(2) TDDDG exemption to audience measurement, and the tracker reads device properties via JavaScript, which may count as \"access\" under §25(1). How §25 applies to that read is assessed in our Germany self-assessment."
  },
  {
    "question": "What if my DPO pushes back on cookieless analytics?",
    "answer": "Give them the material to assess it: the CNIL's guidelines (criteria, not a certification), the technical documentation (no cookies, no IP storage, session-scoped identifiers never written to the device, EU-only analytics data), and what is stored field by field and for how long. Be precise about consent-driven data loss and don't inflate it — a DPO who catches an exaggerated number will discount everything else. If concerns remain, ask for a second opinion from external counsel."
  },
  {
    "question": "How do I document a consentless analytics setup?",
    "answer": "Purpose: \"We measure website usage to understand how visitors navigate our site, to improve it and to decide where to invest.\" Scope: Stored: pages viewed, referrer, aggregate engagement, country derived from the browser timezone. Not stored: IP addresses in any form, user IDs, cross-session identifiers. Device storage: none; standard browser properties are read only to compute a session identifier that the server re-keys daily. Conclusion: the session identifier is pseudonymised data under legitimate interest (Article 6(1)(f)), the per-hit log is purged after one day and the identifier is unrecoverable after the daily rotation; reports are aggregated. Safeguards: cookieless, no IP storage, EU-only analytics data, 24-month retention with automatic purging. Objection: describe how your site stops loading the tracker for visitors who object."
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
const code = "font-mono text-[0.9em] bg-paper-white px-1 rounded-chip [overflow-wrap:anywhere]";
const pre = "font-mono text-[0.85rem] leading-[1.6] bg-night text-text-dark p-4 rounded-box overflow-x-auto";
const quote = "border-l-2 border-warm-200 pl-5 text-text-secondary";

export default function GdprCompliantAnalyticsFrameworkPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "GDPR and web analytics" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Regulation",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "GDPR and web analytics", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr"] })} />

      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Regulation
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="18 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Two rules apply to analytics: ePrivacy Article 5(3) for the device and the GDPR for personal data. Legal bases, a checklist, country notes and an implementation guide.
          </p>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>&quot;GDPR-compliant analytics&quot; is one of the most searched phrases in European marketing, and one of the least understood. Many businesses either accept the data loss that comes with cookie consent or run in a grey area they would rather not look at closely.</p>
            <p>This framework explains what the GDPR and the ePrivacy Directive ask of web analytics, which legal bases are used, and how to measure without losing the visitors who reject or ignore the cookie banner. It is not legal advice: conclusions about a real deployment belong with your DPO.</p>
            <p><strong>Key Takeaways</strong>:</p>
            <ul className={dashList}>
              <li>Consent-based analytics loses the visitors who reject or ignore the cookie banner; the stronger position is minimising the data so far that no banner is needed for your analytics</li>
              <li>Two rules apply: ePrivacy Article 5(3) for what is stored on or read from the device, and the GDPR for personal data</li>
              <li>Sealmetrics stores nothing on the device and no data that identifies anyone; its session identifier rotates daily and, once rotated, not even Sealmetrics can reconstruct it, and reports are always aggregated</li>
              <li>Country-specific rules (TDDDG in Germany, the CNIL&apos;s criteria in France) add requirements beyond the baseline</li>
            </ul>
            <h2 className={h2}>What the GDPR Asks of Analytics</h2>
            <h3 className={h3}>Three Principles</h3>
            <p><strong>Legal basis (Article 6)</strong>: every processing of personal data needs a lawful basis. For analytics that touches personal data, that means consent or legitimate interest. How little data you handle, and for how long, determines how strong that position is.</p>
            <p><strong>Data minimisation (Article 5)</strong>: collect only what is adequate, relevant and limited to what is necessary. That rules out unnecessary identifiers, full IP addresses without justification, and retention longer than needed.</p>
            <p><strong>Data protection by design (Article 25)</strong>: technical and organisational measures from the design stage, including pseudonymisation, encryption and privacy-protective defaults.</p>
            <p>Sealmetrics was designed around all three.</p>
            <h2 className={h2}>Legal Bases for Analytics</h2>
            <p>GDPR Article 6 defines six legal bases. For web analytics, two get used — consent and legitimate interest. The question that comes first, and usually gets skipped, is how much personal data you are processing, and for how long.</p>
            <h3 className={h3}>Consent (Article 6(1)(a)) — The Problem</h3>
            <p>Consent means users must actively opt in before any tracking occurs.</p>
            <p><strong>The data loss problem</strong>: in our experience with clients, between 40% and 60% of traffic doesn&apos;t accept cookies. And of those who do, 40% don&apos;t accept on the first pageview.</p>
            <p>Be careful how you translate that into a data loss figure — it is a consent figure, not your loss rate. Consent Mode v2 models part of the unconsented traffic back in as estimates, and visitors who ignore a banner on one visit sometimes accept on the next. What actually reaches your reports is a shortfall whose size depends on your sector, the strength of your brand and where your traffic comes from. Measure it on your own site.</p>
            <p><strong>Implementation complexity</strong>: consent must be explicit, informed and freely given. Your banner must explain what you collect and why, allow granular control, and make withdrawal as easy as acceptance.</p>
            <p><strong>Proof</strong>: consent must be documented and provable — who consented, when, to what, and whether it is still valid.</p>
            <h3 className={h3}>Legitimate Interest (Article 6(1)(f))</h3>
            <p>Legitimate interest allows processing when your interest is not overridden by the user&apos;s rights. You weigh your interest against the user&apos;s, document the reasoning and keep it on file.</p>
            <p><em>Your interest</em>: understanding how visitors use your website to improve it and decide where to invest.</p>
            <p><em>User impact</em>: low when analytics is cookieless, stores no IP addresses and minimises data.</p>
            <p><strong>What it comes with</strong>: relying on any Article 6 basis means you are processing personal data, so the downstream obligations follow — data subject rights, the right to object under Article 21, records of processing, the balancing test you have to defend. The less data you hold, and the shorter you hold it, the lighter those become.</p>
            <h3 className={h3}>Minimal, Short-Lived Data — The Stronger Position</h3>
            <p><strong>GDPR Recital 26</strong> is explicit that anonymous information is outside the GDPR, but that pseudonymised data — data that could still be attributed to a person with additional information — is personal data. A daily-rotating session identifier is a pseudonym while its key and salt exist. Sealmetrics keeps that window to one day: the salt rotates daily and the old one is destroyed, after which not even Sealmetrics can reconstruct the identifier, and reports are always aggregated. That minimal operational data relies on legitimate interest, Article 6(1)(f).</p>
            <p><strong>ePrivacy Article 5(3)</strong> is the separate rule that actually mandates cookie banners. It requires consent to store information on, or gain access to information stored in, a user&apos;s device. It is not about personal data at all — it applies to anything written to or read from the device. A tool that writes nothing still engages it if it reads information from the device — Sealmetrics reads standard browser properties to compute its session identifier — and then needs an exemption, such as the audience-measurement exemption described below.</p>
            <p>Both have to hold. Clear one and fail the other and you still need a banner.</p>
            <p><strong>When this position applies</strong>: to cookieless analytics that:</p>
            <ul className={dashList}>
              <li>Collects only necessary data (pageviews, sessions, referrers)</li>
              <li>Stores no data that identifies anyone — no IP addresses, not even hashed</li>
              <li>Writes nothing to the device — no cookies, no localStorage, no persisted fingerprint — and reads from it only what an audience-measurement exemption covers</li>
              <li>Doesn&apos;t use data for other purposes (advertising, profiling)</li>
              <li>Retains aggregates for a reasonable period (24 months for trend analysis)</li>
            </ul>
            <p><strong>The CNIL&apos;s 2020 guidelines</strong> set out when audience measurement can run without consent: own-purpose statistics, no cross-site tracking, no re-identification, limited tracker lifetime and data retention. The CNIL does not certify or approve individual analytics tools, and neither does any other supervisory authority. What exists is guidance you can assess yourself against — see our <Link href="/docs/compliance/cnil-self-assessment" className={link}>CNIL self-assessment</Link>.</p>
            <h2 className={h2}>The Checklist</h2>
            <h3 className={h3}>Technical Requirements</h3>
            <p><strong>No unnecessary data collection</strong>: collect only what analytics needs. Sealmetrics records pageviews, sessions, referrers, device types and engagement metrics — no names, no emails, no precise locations.</p>
            <p><strong>IP address handling</strong>: IP addresses can be personal data (CJEU, <em>Breyer</em>, C-582/14), and hashing them is pseudonymisation, not anonymisation. We don&apos;t store IPs: to filter bots we check the IP in flight against a public list of automated-traffic IPs, and don&apos;t keep it.</p>
            <p><strong>Retention limits</strong>: set retention periods and enforce them. Sealmetrics keeps aggregates and conversion events for 24 months, hourly aggregates for 90 days and the per-hit log for one day, enforced automatically.</p>
            <p><strong>Security</strong>: encryption in transit and at rest, and access controls. Sealmetrics uses TLS 1.2+ on every external connection, encrypts application secrets at rest and offers role-based access.</p>
            <h3 className={h3}>Legal Requirements</h3>
            <p><strong>Privacy policy</strong>: explain what analytics you use, what is collected, how long it is kept, and on what footing you operate. With Sealmetrics, say that it handles minimal pseudonymised data under legitimate interest, keeps the per-hit log for one day, reports in aggregate, and explain why no consent is required for it.</p>
            <p><strong>Legal position documentation</strong>: whichever footing you use, document what is stored field by field and how long each part is kept. For legitimate interest, also document the purpose, why the data is necessary, how you minimise impact and what safeguards apply.</p>
            <p><strong>Data Processing Agreement</strong>: GDPR Article 28 requires a DPA between you and your analytics provider. Sealmetrics includes a standard <Link href="/dpa" className={link}>DPA</Link>.</p>
            <p><strong>DPIA</strong>: required when processing is likely to result in high risk. Minimal cookieless analytics usually doesn&apos;t meet that threshold, but document why you concluded a DPIA isn&apos;t needed.</p>
            <h3 className={h3}>Organisational Requirements</h3>
            <p><strong>Records of processing</strong> (Article 30): what analytics you use, why, on what basis, what data and where it is stored.</p>
            <p><strong>Training</strong>: make sure the team knows how to handle data requests.</p>
            <p><strong>Incident response</strong>: procedures for breaches, including notification to the authority within 72 hours where required.</p>
            <h2 className={h2}>Where Analytics Setups Run Into Trouble</h2>
            <h3 className={h3}>IP Addresses</h3>
            <p>The GDPR defines personal data as any information relating to an identified or identifiable person, and the Court of Justice has held that IP addresses can be personal data (<em>Breyer</em>).</p>
            <p><strong>The hashing myth</strong>: hashing an IP is pseudonymisation, not anonymisation. The same IP produces the same hash, hashes can be matched across systems, and the IPv4 space is small enough to enumerate. Recital 26 is clear that pseudonymised data remains personal data.</p>
            <p>Sealmetrics never stores IP addresses. Its session identifier is ephemeral: nothing is stored on the device, and the server re-keys it with a salt that rotates daily and is then destroyed, so it cannot be linked across days or across sites.</p>
            <h3 className={h3}>Cookies and Device Access</h3>
            <p>ePrivacy Article 5(3) — often called the cookie law — requires consent before storing or reading information on user devices, alongside the GDPR.</p>
            <p><strong>The consent trap</strong>: analytics tools that use cookies can ask for consent and lose the visitors who reject or ignore the banner, or run without consent outside an exemption, which the rule does not allow.</p>
            <p><strong>The exemptions</strong>: Article 5(3) exempts what is strictly necessary for a service the user explicitly requested. Analytics cookies generally do not qualify, except where an authority&apos;s audience-measurement criteria are met.</p>
            <p>Sealmetrics stores nothing on the device, and its ephemeral session identifier, which rotates daily, is assessed against the audience-measurement exemption rather than consent — so, on our own assessment, no consent banner for its own analytics and no data loss from rejections (in Germany an open question — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link>).</p>
            <h3 className={h3}>Transfers Outside the EU</h3>
            <p><strong>Schrems II</strong> (CJEU, 2020) invalidated the Privacy Shield framework, holding that US surveillance law did not offer adequate protection for EU personal data. In 2022 the Austrian, French and Italian authorities issued decisions finding specific Google Analytics implementations unlawful on transfer grounds. Those decisions predate the EU-US Data Privacy Framework adopted in July 2023, which US transfers can now rely on. Your DPO will still ask where analytics data is processed and by whom.</p>
            <p>For Sealmetrics: analytics data is hosted and processed only in the EU (Dublin). Service emails go through Resend (US) under SCCs; the full list of sub-processors is Annex 3 of the <Link href="/dpa" className={link}>DPA</Link>.</p>
            <h2 className={h2}>How Sealmetrics Handles the GDPR</h2>
            <h3 className={h3}>No Consent Banner for Its Own Analytics</h3>
            <p>The reasoning has two parts. Nothing is stored on the user&apos;s device; the tracker does read standard browser properties to compute a session identifier, which engages ePrivacy Article 5(3) and relies on its audience-measurement exemption rather than on consent. And nothing stored identifies anyone: the session identifier rotates daily and becomes unrecoverable, and reports are aggregated; that short-lived pseudonymised data relies on legitimate interest, Article 6(1)(f). This is our self-assessment; in Germany it is an open question.</p>
            <p><strong>The technical foundation</strong>: the tracker computes, in the browser, a hash of standard device characteristics and never writes it to the device. Before anything is stored, the server re-keys it with a secret and a daily salt that is destroyed on rotation, so the stored identifier changes every day and two days of the same device cannot be linked. A session ends after 2 hours of inactivity. The site&apos;s account ID in the hash prevents correlation across sites. See <Link href="/docs/security-privacy/what-we-track#6-session-identifier" className={link}>what we track</Link>.</p>
            <h3 className={h3}>No IP Storage</h3>
            <p>We don&apos;t store IP addresses — not full, not truncated, not hashed. When a pageview arrives, the IP is checked in flight against a public list of automated-traffic IPs, and not kept. Country comes from the browser timezone, not the IP.</p>
            <h3 className={h3}>24-Month Retention</h3>
            <p>Sealmetrics retains aggregated analytics data for 24 months, below the CNIL&apos;s 25-month ceiling for consent-exempt audience measurement:</p>
            <ul className={dashList}>
              <li>Year-over-year comparisons and full seasonal cycles</li>
              <li>Automatic deletion after 24 months, enforced by database TTLs</li>
              <li>What is retained is aggregate data containing no personal identifiers</li>
            </ul>
            <h3 className={h3}>EU Infrastructure</h3>
            <p>Analytics data is hosted and processed only in the EU (Dublin). The sub-processor list is short — infrastructure and database hosting in Ireland, managed LLM inference in Paris for the optional Seal AI Private add-on, and a transactional email provider (Resend, US, under SCCs). The authoritative, always-current list is Annex 3 of the <Link href="/dpa" className={link}>DPA</Link>, which also sets out the notification procedure if sub-processors change. If you use LENS with your own LLM key instead, that provider is your contract, not our sub-processor.</p>
            <h2 className={h2}>Country-Specific Considerations</h2>
            <h3 className={h3}>Germany (TDDDG)</h3>
            <p>Germany&apos;s TDDDG (renamed from TTDSG in May 2024) regulates storing and reading information on devices in §25, with exemptions in §25(2).</p>
            <p><strong>Sealmetrics position</strong>: an open question. Sealmetrics stores nothing on the device, and our reading is that no consent is needed. But the DSK does not extend the §25(2) exemption to audience measurement, and the tracker reads device properties via JavaScript, which may count as &quot;access&quot; under §25(1) (EDPB Guidelines 2/2023 read access broadly). Check with your DPO or counsel.</p>
            <h3 className={h3}>France (CNIL)</h3>
            <p>The CNIL&apos;s 2020 guidelines describe audience measurement that can be exempt from consent under conditions:</p>
            <ul className={dashList}>
              <li>Purpose limited to measuring the audience of the site, for its own use</li>
              <li>No cross-site tracking and no combination with other processing</li>
              <li>No data sharing with third parties for other purposes</li>
              <li>Tracker lifetime of at most 13 months and data retention of at most 25 months</li>
              <li>Transparent information to users</li>
            </ul>
            <p><strong>Sealmetrics and the CNIL criteria</strong>: on our <Link href="/docs/compliance/cnil-self-assessment" className={link}>self-assessment</Link>, Sealmetrics meets the CNIL criteria for the audience-measurement exemption. No supervisory authority certifies analytics tools.</p>
            <h3 className={h3}>Other Countries</h3>
            <p>Other authorities publish their own guidance on analytics and consent. Check the one that applies to your audience, and document what you process — no IPs, no cookies, minimal pseudonymised data under legitimate interest that becomes unrecoverable daily, aggregated reports — in your privacy policy.</p>
            <h2 className={h2}>Implementation Guide</h2>
            <h3 className={h3}>Step 1: Establish Your Legal Position</h3>
            <pre className={pre}><code>{"Decision tree:\n\nDoes your analytics store identifying data\n(IP addresses, hashed or not, user IDs, persistent identifiers)?\n│\n├─ No, and it writes nothing to the device\n│  └─ Legitimate interest for minimal, short-lived data\n│     No consent needed if the audience-measurement\n│     exemption to ePrivacy 5(3) is met\n│\n└─ Yes → pick a basis for that data:\n   │\n   ├─ Consent → implement a cookie banner\n   │  └─ Accept consent-driven data loss, unevenly distributed\n   │\n   └─ Legitimate interest → run and document a balancing test\n      └─ Accept the obligations that come with processing personal data"}</code></pre>
            <p><strong>Minimal-data checklist</strong> — every answer must be yes:</p>
            <ul className={dashList}>
              <li>Are you certain no IP address is stored, in any form, including hashed?</li>
              <li>Is nothing written to the user&apos;s device (no cookies, no localStorage, no persisted fingerprint), and is anything read from it covered by an ePrivacy exemption?</li>
              <li>Are all identifiers session-scoped and never correlated across visits?</li>
              <li>Is the retained data aggregate, with no field that could single out a person, and is any per-hit data purged quickly?</li>
              <li>Can you show all of the above to a DPO in writing?</li>
            </ul>
            <p>If any answer is no, you are processing more personal data than you need, and the no-banner position gets harder to defend. Don&apos;t assert it for a tool that doesn&apos;t earn it.</p>
            <h3 className={h3}>Step 2: Technical Setup</h3>
            <p>For Sealmetrics, one tag in the <code className={code}>&lt;head&gt;</code>:</p>
            <pre className={pre}><code>{"<script src=\"https://t.sealmetrics.com/t.js?id=YOUR_SITE_ID\" defer></script>"}</code></pre>
            <p>No cookie configuration and no consent management for Sealmetrics itself. Installation takes 5 to 30 minutes depending on the platform; see <Link href="/docs/implementation/tracker/installation" className={link}>tracker installation</Link>.</p>
            <p><strong>For other platforms</strong>:</p>
            <ul className={dashList}>
              <li>Remove or configure cookie-based tracking</li>
              <li>Disable advertising features and user ID tracking</li>
              <li>Check where data is stored and processed</li>
            </ul>
            <h3 className={h3}>Step 3: Legal Documentation</h3>
            <p><strong>Privacy policy</strong> — add or update your analytics section, for example:</p>
            <pre className={pre}><code>{"We use Sealmetrics for web analytics. Sealmetrics collects minimal\nusage data (pages viewed, referral sources, aggregate engagement)\nwithout cookies and without storing IP addresses. Nothing is stored\non your device; standard browser properties are read only to compute\na session identifier that changes daily and cannot link your visits\nacross days; once rotated, it cannot be reconstructed. This\npseudonymised data is processed on the basis of our legitimate\ninterest (GDPR Art. 6(1)(f)), the per-hit log is kept for one day,\nreports are aggregated, and measurement relies on the\naudience-measurement exemption rather than consent. Analytics data\nis retained for 24 months for trend analysis and hosted and\nprocessed only in the EU (Dublin, Ireland). You can object at\n[link to your objection page]; we will then stop loading the\nanalytics script for you."}</code></pre>
            <p><strong>Internal records</strong>:</p>
            <ul className={dashList}>
              <li>What is stored, field by field, and how long (per-hit log one day, aggregated reports 24 months)</li>
              <li>That nothing is written to the device, what is read from it (standard browser properties for the session identifier), and the ePrivacy Article 5(3) exemption relied on for that read</li>
              <li>That the session identifier is pseudonymised data under legitimate interest, Article 6(1)(f), and becomes unrecoverable after the daily rotation</li>
              <li>Safeguards: cookieless, no IP storage, EU-only analytics data, limited retention</li>
              <li>Alternative considered: consent-based analytics, rejected because of consent-driven data loss</li>
            </ul>
            <p><strong>DPA</strong>: execute the Sealmetrics DPA, which covers processor obligations, sub-processors, assistance with data subject rights, breach notification and deletion at the end of the contract.</p>
            <h3 className={h3}>Step 4: Verify</h3>
            <p><strong>Technical</strong>:</p>
            <ul className={dashList}>
              <li>Open developer tools → Application → Cookies, and confirm no analytics cookies are set</li>
              <li>Check the dashboard is receiving data</li>
              <li>If you offer an objection page, check the tracker no longer loads after objecting</li>
            </ul>
            <p><strong>Legal</strong>:</p>
            <ul className={dashList}>
              <li>Privacy policy describes the analytics accurately, including why no consent is required</li>
              <li>DPA executed</li>
              <li>Internal documentation complete</li>
              <li>Retention schedule understood (fixed 24 months for aggregates and conversions)</li>
            </ul>
            <p><strong>Ongoing</strong>: review the configuration and documentation when practices or guidance change.</p>
            <h2 className={h2}>Common Mistakes</h2>
            <h3 className={h3}>Mistake 1: Relying on Consent for Analytics by Default</h3>
            <p><strong>The problem</strong>: consent sounds safe but costs you the visitors who reject or ignore the banner, spread unevenly across your channels — which reorders your rankings rather than just shrinking your totals.</p>
            <p><strong>The fix</strong>: use a properly implemented cookieless tool that stores nothing on the device and no data that identifies anyone, and rely on legitimate interest for the minimal data it handles. Document what is stored and for how long.</p>
            <h3 className={h3}>Mistake 2: Installing a Cookie-Based Tool With Default Settings</h3>
            <p><strong>The problem</strong>: default configurations of cookie-based tools typically set cookies before consent, enable advertising features and send data to the vendor for its own purposes.</p>
            <p><strong>The fix</strong>: configure the tool deliberately (consent integration, advertising features off, data sharing reviewed) and accept consent-driven data loss, or use cookieless analytics for your own measurement.</p>
            <h3 className={h3}>Mistake 3: Thinking Hashed IPs Solve It</h3>
            <p><strong>The problem</strong>: hashing IP addresses is pseudonymisation, not anonymisation, and pseudonymised data is still personal data.</p>
            <p><strong>The fix</strong>: use analytics that doesn&apos;t store IP addresses at all.</p>
            <h3 className={h3}>Mistake 4: No DPA With the Analytics Provider</h3>
            <p><strong>The problem</strong>: Article 28 requires a DPA between controller and processor. Operating without one is a breach regardless of how privacy-protective the tool is.</p>
            <p><strong>The fix</strong>: sign the provider&apos;s DPA.</p>
            <h3 className={h3}>Mistake 5: Vague Privacy Policy Disclosures</h3>
            <p><strong>The problem</strong>: Article 13 requires transparent information. &quot;We use analytics&quot; is not enough.</p>
            <p><strong>The fix</strong>: disclose which analytics you use, what is collected, where it is stored, how long it is kept, on what basis, and how users can object. See Step 3.</p>
            <h2 className={h2}>What the Sources Say</h2>
            <h3 className={h3}>The CNIL</h3>
            <p>The CNIL&apos;s 2020 guidelines are the most detailed published criteria for consent-exempt audience measurement: purpose limited to the site&apos;s own audience measurement, no cross-site tracking or profiling, limited tracker lifetime and data retention, and transparent information. Several other authorities point to similar criteria. The output has to be statistical: reports aggregated and non-identifying.</p>
            <h3 className={h3}>GDPR Article 5(1)(c) — Data Minimisation</h3>
            <blockquote className={quote}>
              <p>&quot;Personal data shall be adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed.&quot;</p>
            </blockquote>
            <p>For analytics: collect the metrics you use, no unnecessary identifiers, no IP storage if your approach doesn&apos;t need it, and no retention beyond your documented purposes.</p>
            <h3 className={h3}>The Sealmetrics Approach</h3>
            <p>Sealmetrics was designed around these principles:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Cookieless</strong>: nothing stored on the device; the session identifier is assessed against the audience-measurement exemption rather than consent, so no data loss from rejections</li>
              <li><strong>No IP storage</strong>: IPs are checked in flight for bots and not kept</li>
              <li><strong>Session-based</strong>: an identifier that rotates daily, with no cross-day or cross-site tracking</li>
              <li><strong>EU location</strong>: analytics data hosted and processed only in the EU (Dublin)</li>
              <li><strong>Purpose limitation</strong>: audience measurement only — no advertising integrations, no data selling</li>
              <li><strong>Documented retention</strong>: 24 months, purged automatically</li>
            </ol>
            <p>Sealmetrics is designed to comply with the GDPR; that is our self-assessment, not a certification. No supervisory authority certifies analytics tools, and Sealmetrics holds no ISO 27001 or SOC 2 certification.</p>
            <h2 className={h2}>Conclusion</h2>
            <p>The consent-or-data-loss dilemma comes from cookie-based architectures, not from the GDPR. The path to a defensible position without giving up the visitors who reject the banner:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>Ask the prior question</strong>: how little data can you handle, and for how short a time?</li>
              <li><strong>Use cookieless analytics</strong> that writes nothing to the device and reads from it only what an exemption covers</li>
              <li><strong>Store no IP addresses</strong>, hashed or truncated</li>
              <li><strong>Document your approach</strong>: what is stored, for how long, and on what basis</li>
              <li><strong>Update your privacy policy</strong> with specific disclosures</li>
              <li><strong>Sign a DPA</strong> with your analytics provider</li>
            </ol>
            <p>Sealmetrics is designed for that position: nothing stored on the device, a session identifier that rotates daily, no IP storage, analytics data hosted and processed only in the EU (Dublin), and 24-month retention with automatic purging. It measures the traffic the banner loses, not just the visitors who accept it.</p>
          </div>

          <CommercialModule hook="Preparing the analytics file for your DPO? Start with a setup that stores nothing on the device and no IP addresses." />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Frequently Asked Questions" />
        </div>
      </article>
    </V5Page>
  );
}
