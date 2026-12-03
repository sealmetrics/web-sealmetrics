import type { Metadata } from "next";
import Link from "next/link";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import { getAlternates } from "@/lib/i18n/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, speakableWebPageSchema } from "@/lib/schema";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

/**
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/2025-12-06-eu-omnibus-regulation.md`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 * A December 2025 snapshot of a proposal; the dated note at the top points to the 2026 guide.
 */

const SLUG = "eu-digital-omnibus-regulation-cookie-consent-changes";
const URL = `/blog/${SLUG}`;
const HEADLINE = "EU Digital Omnibus: The End of Cookie Banner Fatigue?";
const DESCRIPTION =
  "The proposed EU Digital Omnibus would change when cookie consent is needed for audience measurement. What the December 2025 proposal could mean for analytics.";
const OG_DESCRIPTION =
  "The proposed EU Digital Omnibus would change when cookie consent is needed for audience measurement. What the December 2025 proposal could mean for analytics.";

export const metadata: Metadata = {
  title: "EU Digital Omnibus: The End of Cookie Banner Fatigue?",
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

export default function EuDigitalOmnibusRegulationCookieConsentChangesPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "EU Digital Omnibus proposal" }]} />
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
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "EU Digital Omnibus proposal", url: URL }])} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr"] })} />

      <article className="pt-12 pb-28 bg-v5-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Regulation
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="7 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            The proposed EU Digital Omnibus would change when cookie consent is needed. Here is what the proposal, as published in November 2025, could mean for web analytics.
          </p>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>Cookie banners cost EU businesses money and users time, and many people click through them without reading — undermining the very goal of informed consent.</p>
            <p>On November 19, 2025, the European Commission published a proposal that could change how consent works for audience measurement: the <strong>EU Digital Omnibus Regulation</strong> (COM(2025) 837).</p>
            <p><em>This analysis was written when the proposal was published, in December 2025. For where the negotiation stands now and what it means for a marketing team, see <Link href="/blog/eu-digital-omnibus-marketer-guide-2026" className={link}>our 2026 guide to the Digital Omnibus</Link>.</em></p>
            <h2 className={h2}>What Just Happened?</h2>
            <p>The Digital Omnibus is the EU&apos;s most ambitious simplification of data regulation since the GDPR came into force in 2018. It consolidates five separate data laws into two and introduces fundamental changes to how cookie consent works.</p>
            <p><strong>The headline</strong>: if adopted as proposed, many websites would no longer need a banner for audience measurement done for their own use. It is still a proposal under negotiation.</p>
            <p>But there&apos;s more to the story.</p>
            <h2 className={h2}>The Cookie Consent Revolution</h2>
            <h3 className={h3}>Current Reality: A Broken System</h3>
            <p>Since the ePrivacy Directive of 2009, nearly every website in the EU has been forced to ask for cookie consent. The result:</p>
            <ul className={dashList}>
              <li>Average user encounters multiple banners daily</li>
              <li>Users suffer from &quot;consent fatigue&quot; and make uninformed decisions</li>
              <li>Businesses carry the cost of banners, consent platforms and legal review</li>
            </ul>
            <p>The system protects no one. Users are annoyed. Businesses are burdened. Privacy is undermined.</p>
            <h3 className={h3}>The New Framework: Articles 88a and 88b GDPR</h3>
            <p>The Omnibus <strong>repeals Article 5(3) of the ePrivacy Directive</strong> and brings cookie consent under the GDPR framework through two new articles:</p>
            <p><strong>Article 88a</strong>: Defines when consent is needed and when it&apos;s not.</p>
            <p><strong>Article 88b</strong>: Requires websites to respect browser-level privacy signals.</p>
            <h3 className={h3}>The Game-Changing Exemption</h3>
            <p>Here&apos;s the breakthrough. <strong>Article 88a(3)(c)</strong> creates a consent exemption for:</p>
            <blockquote className={quote}>
              <p>&quot;Creating aggregated information about the usage of an online service to measure the audience of such a service, where it is carried out by the controller of that online service solely for its own use&quot;</p>
            </blockquote>
            <p><strong>Translation</strong>: First-party analytics for your own use = <strong>no consent needed (if adopted as proposed)</strong>.</p>
            <p><strong>Requirements:</strong></p>
            <ul className={dashList}>
              <li>Data must be aggregated (not individual user tracking)</li>
              <li>Processing by the controller (website owner)</li>
              <li>For the controller&apos;s own use only (no sharing or selling)</li>
            </ul>
            <p><strong>What this means in practice:</strong></p>
            <p>You CAN do without consent:</p>
            <ul className={dashList}>
              <li>Measure total page views and visitors</li>
              <li>Understand traffic sources</li>
              <li>Analyze popular content</li>
              <li>Track conversions in aggregate</li>
              <li>Optimize user experience</li>
            </ul>
            <p>You CANNOT do without consent:</p>
            <ul className={dashList}>
              <li>Third-party tracking across sites</li>
              <li>Individual user profiling</li>
              <li>Sharing analytics data with advertisers</li>
              <li>Retargeting and behavioral advertising</li>
            </ul>
            <h2 className={h2}>Impact on Web Analytics</h2>
            <h3 className={h3}>Winners</h3>
            <p><strong>Consentless analytics providers</strong> such as Sealmetrics would benefit. These platforms already operate under privacy-first principles:</p>
            <ul className={dashList}>
              <li>No cookies or cookieless design</li>
              <li>First-party data only</li>
              <li>Aggregated measurement</li>
              <li>No cross-site tracking</li>
              <li>No data sharing</li>
            </ul>
            <p><strong>Result</strong>: As proposed, these tools would fall within Article 88a(3)(c) and could run their own analytics without consent banners.</p>
            <p><strong>Website operators</strong> using first-party analytics will benefit from:</p>
            <ul className={dashList}>
              <li>No cookie banner costs for their own analytics</li>
              <li>No traffic lost to consent denial</li>
              <li>Better user experience</li>
              <li>Simplified compliance</li>
            </ul>
            <h3 className={h3}>Losers</h3>
            <p><strong>Third-party tracking networks</strong> and <strong>advertising platforms</strong> that rely on cross-site tracking will:</p>
            <ul className={dashList}>
              <li>Still require consent (no exemption)</li>
              <li>Face lower consent rates when browser signals arrive</li>
              <li>Need to restructure or adapt business models</li>
            </ul>
            <p><strong>Consent Management Platforms (CMPs)</strong> face a contracting market:</p>
            <ul className={dashList}>
              <li>Many websites may no longer need banners, if the proposal is adopted as written</li>
              <li>Smaller addressable market</li>
              <li>Pressure on pricing</li>
            </ul>
            <h3 className={h3}>What About Mainstream Analytics Suites?</h3>
            <p><strong>It depends on configuration.</strong></p>
            <ul className={dashList}>
              <li><strong>No data sharing, no advertising features, first-party use only</strong>: likely within Article 88a(3)(c), if adopted as proposed</li>
              <li><strong>Advertising features or cross-site tracking</strong>: consent required</li>
            </ul>
            <p>The key question: is data used solely for your own audience measurement, or is it shared with the vendor for its own purposes (advertising, benchmarking)?</p>
            <p><strong>Recommendation</strong>: if uncertain, consult privacy counsel or your DPO before relying on the exemption.</p>
            <h2 className={h2}>Browser Signals: The Next Frontier</h2>
            <p><strong>Article 88b</strong> introduces a requirement for websites to accept <strong>machine-readable consent preferences</strong> from browsers.</p>
            <p><strong>Timeline:</strong></p>
            <ul className={dashList}>
              <li><strong>24 months</strong>: Websites must support browser signals</li>
              <li><strong>48 months</strong>: Browser vendors must provide user controls</li>
            </ul>
            <p><strong>What this means:</strong></p>
            <p>Users will eventually set privacy preferences once in their browser (think: &quot;reject all tracking by default&quot;). Websites must respect these settings.</p>
            <p><strong>Exception</strong>: Media service providers (news sites, publishers) are exempt and can still ask for consent directly.</p>
            <p><strong>Impact</strong>: consent rates for tracking are likely to fall when browsers offer default-reject settings. First-party analytics within the exemption would not depend on that signal.</p>
            <h2 className={h2}>What Sealmetrics Users Should Know</h2>
            <p>Sealmetrics is designed precisely for the Article 88a(3)(c) exemption:</p>
            <p><strong>Aggregated measurement</strong>: No individual user tracking across sessions.</p>
            <p><strong>First-party data only</strong>: Data belongs to you, not shared with third parties.</p>
            <p><strong>For your own use</strong>: Sealmetrics acts as your processor; data is used solely for your audience insights.</p>
            <p><strong>Result</strong>: On our own assessment, Sealmetrics users could run its analytics <strong>without a cookie banner</strong> under the proposed framework (Germany remains an open question today — see <Link href="/docs/compliance/germany-ttdsg-self-assessment" className={link}>Germany</Link>).</p>
            <p><strong>Advantages if the exemption is adopted as proposed:</strong></p>
            <ul className={dashList}>
              <li>An explicit legal basis in the GDPR, instead of national readings of ePrivacy</li>
              <li>No consent-denial data loss</li>
              <li>Cost savings (no CMP, no banner for its own analytics)</li>
              <li>Better UX (no interruptions)</li>
              <li>Future-proof for browser signals (exempt analytics unaffected)</li>
            </ul>
            <h2 className={h2}>Timeline and Next Steps</h2>
            <p><strong>Now (November 2025)</strong>: Commission proposal published</p>
            <p><strong>2026</strong>: European Parliament and Council negotiation</p>
            <p><strong>Expected adoption</strong>: Late 2026 or early 2027</p>
            <p><strong>Entry into force</strong>: 20 days after publication</p>
            <p><strong>Operational dates:</strong></p>
            <ul className={dashList}>
              <li>Cookie exemptions: Mid-2027</li>
              <li>Website browser signal support: 2028-2029</li>
              <li>Full browser controls: 2029-2030</li>
            </ul>
            <h2 className={h2}>Prepare for the New Framework</h2>
            <h3 className={h3}>For Website Operators</h3>
            <p><strong>1. Audit your analytics</strong></p>
            <ul className={dashList}>
              <li>Which tools do you use?</li>
              <li>Are they first-party and aggregated?</li>
              <li>Do they share data with third parties?</li>
            </ul>
            <p><strong>2. Identify consent requirements</strong></p>
            <ul className={dashList}>
              <li>First-party analytics for own use: No consent</li>
              <li>Third-party tracking, advertising: Consent required</li>
            </ul>
            <p><strong>3. Consider switching to consentless analytics</strong></p>
            <ul className={dashList}>
              <li>Evaluate consentless, privacy-first analytics platforms</li>
              <li>Calculate savings: CMP costs, and the traffic you lose today to the banner</li>
            </ul>
            <p><strong>4. Update privacy policies</strong></p>
            <ul className={dashList}>
              <li>Reference Article 88a(3)(c) exemption</li>
              <li>Document your legal basis</li>
              <li>Be transparent about data use</li>
            </ul>
            <p><strong>5. Plan for browser signals</strong></p>
            <ul className={dashList}>
              <li>Monitor standardization efforts</li>
              <li>Prepare infrastructure for Article 88b (24 months)</li>
            </ul>
            <h3 className={h3}>For Analytics Providers</h3>
            <p><strong>If you&apos;re first-party focused:</strong></p>
            <ul className={dashList}>
              <li>Explain how your product fits Article 88a(3)(c), and where it does not</li>
              <li>Be precise about the scope of any no-consent claim</li>
              <li>Help customers drop the banner for their own analytics where the exemption applies</li>
            </ul>
            <p><strong>If you&apos;re third-party/ad-tech:</strong></p>
            <ul className={dashList}>
              <li>Prepare for browser signals impact</li>
              <li>Consider restructuring to first-party models</li>
              <li>Optimize consent UX (single-click refuse, 6-month cooldown)</li>
            </ul>
            <h2 className={h2}>The Bigger Picture</h2>
            <p>The Digital Omnibus does more than change cookie consent. It:</p>
            <ul className={dashList}>
              <li><strong>Consolidates 5 data laws into 2</strong> (GDPR + Data Act)</li>
              <li><strong>Clarifies GDPR ambiguities</strong> (personal data definition, AI processing, research)</li>
              <li><strong>Raises breach notification threshold</strong> to &quot;high risk&quot; (fewer trivial reports)</li>
            </ul>
            <p>But the cookie consent reform is the most visible change—and for good reason. It directly affects every website, every user, every day.</p>
            <h2 className={h2}>Conclusion: A Privacy-First Future</h2>
            <p>The EU Digital Omnibus recognizes a fundamental truth: not all data processing is equally invasive.</p>
            <p><strong>First-party audience measurement</strong> for your own use is benign. It helps you understand your visitors, improve your content, and optimize your service. It doesn&apos;t track users across the web or build invasive profiles.</p>
            <p><strong>Third-party tracking and cross-site profiling</strong> is different. It follows users everywhere, builds detailed dossiers, and powers surveillance advertising. That deserves consent.</p>
            <p>By distinguishing between the two, Article 88a(3)(c) promises to eliminate consent fatigue while preserving meaningful privacy protections.</p>
            <p><strong>For Sealmetrics users</strong>, the proposal describes the model they already use: aggregated, first-party measurement for their own use. If it becomes law as proposed, that model gets an explicit legal basis instead of national readings.</p>
            <p><strong>For the industry</strong>, this is a turning point. The future belongs to consentless, first-party, privacy-respecting analytics.</p>
            <p>The cookie banner era isn&apos;t ending overnight. But it&apos;s beginning to end.</p>
            <p>The documentation covers the proposal in more depth: the <Link href="/docs/compliance/omnibus/cookies-eprivacy" className={link}>cookie consent reform</Link>, the <Link href="/docs/compliance/omnibus/gdpr-changes" className={link}>GDPR amendments</Link> and the <Link href="/docs/compliance/omnibus/impact-analytics" className={link}>impact on web analytics</Link>.</p>
          </div>

          <CommercialModule hook="Already measuring the way the Omnibus proposal describes, aggregated and for your own use? See the traffic your banner hides today, on your own site." />

          <RelatedReading currentSlug={SLUG} />
        </div>
      </article>
    </V5Page>
  );
}
