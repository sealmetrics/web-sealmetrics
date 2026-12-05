import type { Metadata } from "next";
import Link from "next/link";
import { competitor } from "@/lib/content/competitors";
import { ALTERNATIVES, CHECKED_ON, type AlternativeKey } from "@/lib/content/analytics-alternatives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { FaqSection } from "@/components/ui/FaqSection";
import { AlternativesTable } from "@/components/ui/AlternativesTable";
import {
  breadcrumbSchema,
  comparisonPageSchema,
  faqPageSchema,
  itemListSchema,
  speakableWebPageSchema,
} from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";
import { V5Page, Button, Actions } from "@/components/v5";

/**
 * Brief 01 (SEO GEO, validated by Rafa 5 Dec 2026): the page was a head-to-head
 * (VsComparisonV3) answering a list query — 1,297 impressions at position 13
 * and 7 clicks in GSC, 2 Sep – 2 Dec 2026. Rebuilt as a listicle with a table.
 * URL and canonical unchanged.
 *
 * Competitor facts: src/lib/content/analytics-alternatives.ts, each read on the
 * vendor's own site on 5 Dec 2026, with sources printed under the table.
 * Sealmetrics facts: sealmetrics.com/pricing, /why-no-consent, /docs (BigQuery,
 * FAQ GA4 vs Sealmetrics: 2.2 KB tracker vs ~437 KB gtag.js, measured 3 Dec
 * 2026), /vs-ga4 (Incapto case). No Shopify App Store claim (pending approval).
 */

const URL = "/alternatives/google-analytics";
const HEADLINE = "Google Analytics alternatives: 9 options compared for EU teams (2026)";
const DESCRIPTION =
  "Nine Google Analytics alternatives for European teams, compared on consent, EU data location, sampling, retention, revenue attribution, export and price.";
const SOCIAL =
  "Enterprise suites, lightweight cookieless tools and consentless analytics for revenue attribution: nine GA alternatives with dated vendor facts.";

export const metadata: Metadata = {
  title: "Google Analytics Alternatives: 9 Compared for the EU",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: SOCIAL,
    type: "article",
    images: [ogImage("/alternatives/google-analytics/")],
    url: "https://sealmetrics.com/alternatives/google-analytics/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: SOCIAL,
    images: [ogImage("/alternatives/google-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/alternatives/google-analytics/",
    languages: getAlternates(URL),
  },
};

const ORDER: AlternativeKey[] = [
  "sealmetrics",
  "piwik-pro",
  "adobe-analytics",
  "piano-analytics",
  "matomo",
  "etracker",
  "plausible",
  "fathom",
  "simple-analytics",
];

const FAQ = [
  {
    question: "What is the best alternative to Google Analytics for a European company?",
    answer:
      "It depends on why you are leaving. If you need a full suite with tag and consent management, look at Piwik PRO, Adobe Analytics or Piano Analytics. If you run a content site and want simple traffic numbers without cookies, Plausible, Fathom or Simple Analytics fit. If you sell online and need revenue by channel that includes visitors who reject the cookie banner, Sealmetrics is built for that.",
  },
  {
    question: "Is there a Google Analytics alternative that doesn't need a cookie banner?",
    answer:
      "Several tools are designed to work without consent: Sealmetrics, etracker in its default mode, Plausible, Fathom and Simple Analytics, and Matomo, Piwik PRO, Piano and Adobe in restricted configurations. Whether a banner is needed is decided by each national authority, not by the vendor: Spain, France, Italy and the UK accept audience measurement under conditions, while Germany has not settled it. If your site also loads GA4, the Meta pixel or other tags, you still need the banner for those.",
  },
  {
    question: "Which Google Analytics alternatives keep data in the EU?",
    answer:
      "As of 5 December 2026: Sealmetrics (Dublin), Piwik PRO Business (Sweden), Matomo Cloud (Frankfurt) or self-hosted Matomo, etracker (Hamburg), Plausible (Germany), Simple Analytics (the Netherlands) and Piano Analytics (EU by default). Adobe Analytics processes in the US, London or Singapore; Fathom processes EU traffic in the EU but stores the anonymised data in the US; GA4 has no EU-only storage option.",
  },
  {
    question: "What are Google Analytics' main competitors?",
    answer:
      "In the enterprise tier, Adobe Analytics, Piwik PRO and Piano Analytics. In open-source and self-hosted analytics, Matomo. Among lightweight privacy tools, Plausible, Fathom and Simple Analytics. And a newer group that measures without consent for revenue attribution, which is where Sealmetrics sits.",
  },
  {
    question: "Can I run an alternative alongside GA4 instead of replacing it?",
    answer:
      "Yes, and it is the safest way to decide. Run both for 30 days and compare each against the orders in your store or the leads in your CRM. Keep GA4 behind the consent banner; a tool designed to measure without consent goes outside the consent manager, in the base template.",
  },
  {
    question: "Which alternative attributes eCommerce revenue to channels?",
    answer:
      "Sealmetrics attributes revenue to channel, campaign and creative on last click per session, including visits from people who reject the banner. Piwik PRO, Adobe, Piano and Matomo offer several attribution models when cookies are allowed. Plausible attributes revenue to source and campaign on its Business plan and Fathom to the visit's first source; Simple Analytics has no revenue reports, though order value can be sent as event metadata.",
  },
  {
    question: "How much do Google Analytics alternatives cost?",
    answer:
      "Prices checked on 5 December 2026 on each vendor's site: Plausible from €9 a month, Fathom from $15, Simple Analytics from €20, etracker from €10.80 plus VAT, Matomo Cloud from €22, Piwik PRO Business from €36 and Enterprise from €366 billed annually, Sealmetrics free for the first million events and from €499 a month on Growth billed annually. Adobe Analytics, Piano Analytics and Analytics 360 publish no price.",
  },
  {
    question: "When should I stay on GA4?",
    answer:
      "When Google Ads bidding is the centre of your marketing, because GA4 key events feed conversions and bidding directly, and when you need user-level analysis such as user explorations. GA4 is also free. If those matter more than the visitors who reject consent, stay, and consider a second tool only for revenue by channel.",
  },
];

const link = "text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors";
const h2 = "text-[1.5rem] font-semibold tracking-[-0.03em] text-ink mt-14 mb-4";
const h3 = "text-[1.2rem] font-semibold tracking-[-0.03em] text-ink mt-10 mb-3";
const label = "font-mono text-[11px] uppercase tracking-[0.06em] text-muted-light";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-muted-light";

function Tool({
  n,
  id,
  bestFor,
  watchOut,
  children,
}: {
  n: number;
  id: AlternativeKey;
  bestFor: React.ReactNode;
  watchOut: React.ReactNode;
  children?: React.ReactNode;
}) {
  const t = ALTERNATIVES[id];
  return (
    <section aria-labelledby={`alt-${id}`}>
      <h3 id={`alt-${id}`} className={h3}>
        {n}. {t.name}
      </h3>
      {children}
      <dl className="mt-4 space-y-3">
        <div>
          <dt className={label}>Best for</dt>
          <dd className="mt-1">{bestFor}</dd>
        </div>
        <div>
          <dt className={label}>Watch out for</dt>
          <dd className="mt-1">{watchOut}</dd>
        </div>
        <div>
          <dt className={label}>Price (checked 5 Dec 2026)</dt>
          <dd className="mt-1">{t.price.en}</dd>
        </div>
      </dl>
    </section>
  );
}

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Google Analytics alternatives" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Google Analytics alternatives", url: URL }])} />
      <JsonLd
        data={comparisonPageSchema({
          name: HEADLINE,
          description: DESCRIPTION,
          url: URL,
          competitor: competitor("google-analytics"),
          datePublished: "2026-04-15",
          dateModified: CHECKED_ON,
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez" },
          criteria: [
            "Behaviour when a visitor rejects the cookie banner",
            "Where the data is stored and processed",
            "Data sampling",
            "Data retention",
            "Revenue and channel attribution",
            "Export: BigQuery, warehouse and API",
            "Published price",
          ],
        })}
      />
      <JsonLd
        data={itemListSchema({
          name: "Google Analytics alternatives for EU teams",
          description:
            "Nine alternatives to Google Analytics, ordered by fit for European teams that attribute revenue to channels.",
          url: URL,
          items: ORDER.map((k) => {
            const c = ALTERNATIVES[k].competitor;
            return { name: ALTERNATIVES[k].name, url: c ? competitor(c).url : "https://sealmetrics.com/" };
          }),
        })}
      />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: ["[data-speakable]", "h1"] })} />

      <article className="pt-12 pb-16 bg-paper">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <header className="mb-10">
            <span className="inline-block font-mono text-[12px] font-medium tracking-[0.06em] uppercase text-acid-ink mb-4">
              Comparison
            </span>
            <h1 className="text-[length:var(--text-h1)] font-semibold tracking-[-0.055em] text-ink leading-[0.98] mb-6">
              {HEADLINE}
            </h1>
            <p className="text-[1.15rem] leading-[1.7] text-muted-light">
              The Google Analytics alternatives European marketing and analytics teams
              actually shortlist, compared on the criteria that decide the switch. By{" "}
              <Link href="/authors/rafa-jimenez" className={link}>Rafa Jiménez</Link>, founder of
              Sealmetrics. Vendor facts checked on <time dateTime={CHECKED_ON}>5 December 2026</time>.
            </p>
          </header>

          <QuickAnswer>
            <p>
              Google Analytics alternatives fall into three groups. Enterprise suites (Adobe
              Analytics, Piwik PRO, Piano Analytics) replace GA with more control and
              support. Lightweight cookieless tools (Plausible, Fathom, Simple Analytics)
              give simple traffic numbers without a banner. Consentless analytics for
              revenue attribution (Sealmetrics) measures visitors who reject cookies and
              ties revenue to channels. Three questions decide which fits: the cookie
              banner, revenue attribution, and where the data lives.
            </p>
          </QuickAnswer>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink">
            <p>
              This page is published by Sealmetrics, which is one of the nine. It is
              written to be useful even if you choose another tool: every fact about a
              competitor comes from that vendor&apos;s own site, with the link under the
              table and the date we read it.
            </p>

            <h2 className={h2}>Why teams look for a Google Analytics alternative</h2>
            <p>
              Most teams do not leave Google Analytics for lack of features. They leave
              because the numbers stop matching the business. GA4 sets cookies, so in the
              EU it only sees the visitors who accept the banner. In our experience with
              clients, between 40% and 60% of traffic doesn&apos;t accept cookies, and of
              those who do, 40% don&apos;t accept on the first pageview. At Incapto, a
              Shopify store, GA4 did not record 29% of visits and 45% of pageviews over 48
              days compared with Sealmetrics; that is one case, not a benchmark. Consent
              Mode fills part of the gap with modelled data, as we explain in{" "}
              <Link href="/blog/consent-mode-measured-vs-modelled" className={link}>what GA4 measures and what it models</Link>.
            </p>
            <p>
              The other reasons are legal and practical: a DPO who wants analytics data
              kept in the EU, explorations that hit sampling limits, user-level data
              deleted after 2 or 14 months, and a 437 KB tag (measured on 3 December 2026)
              on every page. Each alternative below solves some of these and not others.
              For a store-by-store view, see{" "}
              <Link href="/blog/ga4-alternatives-enterprise" className={link}>GA4 alternatives for eCommerce teams</Link>.
            </p>

            <h2 className={h2}>How we compared them</h2>
            <p>Seven criteria, the same ones a vendor review asks about:</p>
            <ul className={dashList}>
              <li><strong>The visitor who rejects the banner:</strong> is that visit measured, modelled, reduced or lost.</li>
              <li>
                <strong>Where the data lives:</strong> the country where it is stored and processed, which
                decides whether there is an international transfer. See{" "}
                <Link href="/glossary/analytics-data-residency" className={link}>data residency</Link>.
              </li>
              <li>
                <strong>Sampling:</strong> whether reports are{" "}
                <Link href="/glossary/data-sampling" className={link}>estimated from a sample</Link> at volume.
              </li>
              <li><strong>Retention:</strong> how long the data stays available for comparison.</li>
              <li><strong>Revenue attribution:</strong> whether revenue can be tied to channel and campaign, and by which model.</li>
              <li><strong>Export:</strong> BigQuery or warehouse export and an API, and on which plan.</li>
              <li><strong>Price:</strong> the published entry price, or quote only.</li>
            </ul>
            <p>
              The list is ordered by fit for EU teams that attribute revenue to channels,
              not as a ranking. A content site with no checkout would order it
              differently.
            </p>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <h2 className={`${h2} max-w-[760px] mx-auto`}>Comparison table</h2>
          <AlternativesTable
            locale="en"
            caption="Google Analytics alternatives compared on seven criteria."
            tools={ORDER}
            columns={["consent", "location", "sampling", "retention", "attribution", "export", "price"]}
          />
        </div>

        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-ink">
            <h2 className={h2}>The 9 alternatives</h2>
            <p>
              Google Analytics&apos; main competitors, grouped by what they are built for.
              Each entry says who it suits, what to check before you sign, and the
              published price.
            </p>

            <Tool
              n={1}
              id="sealmetrics"
              bestFor={
                <>
                  eCommerce and lead-generation teams in Europe that pay for media and need
                  revenue by channel, campaign and creative, including the visits of people
                  who reject the banner.
                </>
              }
              watchOut={
                <>
                  It is not a user-level tool: no profiles, no returning visitors, no
                  cross-device, no multi-touch. It does not import ad costs, so there is no
                  ROAS report. The session identifier is a hash of browser characteristics
                  that our own docs call technically a device fingerprint: it is never
                  written to the device and is re-keyed daily, and whether that is exempt
                  from consent is for your authority to judge. For a personal blog, a
                  lightweight tool fits better.
                </>
              }
            >
              <p>
                Ours, so weigh it accordingly. Sealmetrics is{" "}
                <Link href="/glossary/cookieless-analytics" className={link}>cookieless analytics</Link>{" "}
                designed not to need consent: it stores nothing on the device, so a visitor
                who rejects the banner is measured the same way as one who accepts. The data
                is pseudonymised, not anonymous, and whether the consent exemption applies
                depends on each authority; the{" "}
                <Link href="/why-no-consent" className={link}>country-by-country table</Link>{" "}
                shows Spain, France, Italy and the UK with conditions and Germany not settled.
                Visitor data is hosted and processed only in Dublin, reports are not sampled,
                retention is 24 months on every plan, and attribution is{" "}
                <Link href="/glossary/last-click-attribution" className={link}>last click</Link>{" "}
                per session. BigQuery export is included on every plan, alongside a REST API
                and a read-only MCP server for AI assistants. The tracker weighs 2.2 KB. There
                are modules for WooCommerce, PrestaShop, Magento 2 and OpenCart, and a
                Shopify integration.
              </p>
            </Tool>

            <Tool
              n={2}
              id="piwik-pro"
              bestFor={
                <>
                  Teams that want a full suite in one contract (analytics, tag manager,
                  consent manager and data activation) with EU hosting and several
                  attribution models.
                </>
              }
              watchOut={
                <>
                  Privacy is a configuration. With cookies on, it needs consent. Its
                  anonymous modes for visitors who decline lose new versus returning
                  visitors; with both identifiers off, every event becomes a new session and
                  channel attribution is not available. Business is hosted in Sweden; the
                  other data centres, including the US, are Enterprise options.
                </>
              }
            >
              <p>
                The usual pick when EU hosting is the driver and the team uses the whole
                suite. The detail is in{" "}
                <Link href="/vs/piwik-pro" className={link}>Sealmetrics vs Piwik PRO</Link>{" "}
                and in{" "}
                <Link href="/blog/ga4-vs-piwik-pro-vs-sealmetrics" className={link}>GA4 vs Piwik PRO vs Sealmetrics</Link>.
                If you already run Piwik PRO, see{" "}
                <Link href="/alternatives/piwik-pro" className={link}>Piwik PRO alternatives</Link>.
              </p>
            </Tool>

            <Tool
              n={3}
              id="adobe-analytics"
              bestFor={
                <>
                  Large organisations with analysts on staff who need deep segmentation, 11
                  attribution models and the wider Adobe Experience Cloud.
                </>
              }
              watchOut={
                <>
                  Price is quote only. The visitor ID lives in a cookie, and Adobe documents
                  processing in the US, London or Singapore; collection can stay in Europe,
                  but the data is forwarded to a core site.
                </>
              }
            >
              <p>
                Its strength is analyst depth on top of the wider Adobe stack. If cost is
                why you are looking, see{" "}
                <Link href="/alternatives/adobe-analytics" className={link}>Adobe Analytics alternatives</Link>.
              </p>
            </Tool>

            <Tool
              n={4}
              id="piano-analytics"
              bestFor={
                <>
                  Media and content groups that need unsampled data, EU hosting by default
                  and a documented exempt mode.
                </>
              }
              watchOut={
                <>
                  No published price. The exempt mode needs a DPA appendix and hides the
                  visitor ID, and Piano itself says a banner is generally still necessary.
                </>
              }
            >
              <p>An enterprise suite with seven attribution models, including the data-driven Shapley value.</p>
            </Tool>

            <Tool
              n={5}
              id="matomo"
              bestFor={
                <>
                  Teams that want open source and full control of hosting, or an affordable
                  cloud with unsampled reports, a tag manager and six attribution models.
                </>
              }
              watchOut={
                <>
                  Cookies are on by default. Without them, returning visitors become
                  inaccurate and multi-channel attribution is empty; the CNIL-exempt setup
                  strips campaign parameters and restricts eCommerce. Self-hosting means you
                  run the server.
                </>
              }
            >
              <p>
                The open-source reference. The trade-offs of its consent modes are in{" "}
                <Link href="/vs/matomo" className={link}>Sealmetrics vs Matomo</Link>.
              </p>
            </Tool>

            <Tool
              n={6}
              id="etracker"
              bestFor={
                <>
                  Teams that want an analytics suite hosted in Hamburg, Germany,
                  cookie-less by default, with a consent manager included.
                </>
              }
              watchOut={
                <>
                  Without consent there is no permanent recognition and sessions last at
                  most 24 hours. eCommerce and campaign reports start at Pro, contracts run
                  12 months minimum, and raw data access is extra.
                </>
              }
            />

            <Tool
              n={7}
              id="plausible"
              bestFor={
                <>
                  Content sites, SaaS marketing sites and small teams that want a clean
                  traffic dashboard without cookies, hosted in the EU.
                </>
              }
              watchOut={
                <>
                  A different category, by its own description: not for tracking individual
                  users and no new versus returning segment. Revenue attribution is on the
                  Business plan; there is no native BigQuery export.
                </>
              }
            />

            <Tool
              n={8}
              id="fathom"
              bestFor={<>Site owners who want simple, cookieless numbers with revenue events on every plan.</>}
              watchOut={
                <>
                  A Canadian company: EU traffic is processed in the EU, but the anonymised
                  analytics are stored on US infrastructure. No warehouse export, and the
                  trial needs a card.
                </>
              }
            />

            <Tool
              n={9}
              id="simple-analytics"
              bestFor={<>Teams that want EU-only, cookieless traffic counts with the lightest data footprint.</>}
              watchOut={
                <>
                  No revenue reports (order value can only be sent as event metadata) and no
                  attribution across visits.
                  The free plan keeps 30 days of history.
                </>
              }
            />

            <h2 className={h2}>When GA4 is still the right choice</h2>
            <p>
              Stay on GA4 when Google Ads bidding is the centre of your marketing: key
              events in GA4 feed Google Ads conversions and bidding directly, and no
              alternative here replaces that loop. Stay too if you need user-level
              analysis, such as following individual users in explorations, which
              Sealmetrics does not do by design. GA4 is free, and Analytics 360 adds
              unsampled explorations and longer retention under a quote. The honest
              trade-off is in{" "}
              <Link href="/vs-ga4" className={link}>Sealmetrics vs GA4</Link>.
            </p>

            <h2 className={h2}>Running an alternative next to GA4</h2>
            <p>
              You do not have to choose on faith. Install the alternative next to GA4 and
              run both for 30 days. Then compare each one against the orders in your store
              or the leads in your CRM, by channel. GA4 stays behind your consent banner; a
              tool designed to measure without consent goes outside the consent manager, in
              the base template. Keep the banner for any tag that needs it, such as GA4 or
              the Meta pixel. Before you install, read{" "}
              <Link href="/gdpr-analytics" className={link}>how a DPO review works</Link>, and
              for online stores,{" "}
              <Link href="/for/ecommerce" className={link}>analytics for eCommerce</Link>.
            </p>
          </div>

          <FaqSection items={FAQ} heading="Questions about Google Analytics alternatives" />
        </div>
      </article>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <h2 className="text-[1.75rem] font-semibold tracking-[-0.03em] text-ink leading-[1.25] mb-4">
            Measure the visits your banner hides
          </h2>
          <p className="text-[1.05rem] leading-[1.8] text-ink">
            Run Sealmetrics next to GA4 for 30 days and compare both with your orders. The
            first million events are on us, no card. Plans and limits are on{" "}
            <Link href="/pricing" className={link}>pricing</Link>.
          </p>
          <Actions>
            <Button href="https://my.sealmetrics.com/register">Open my free account</Button>
            <Button href="/demo" variant="ghost-light">Book a demo</Button>
          </Actions>
        </div>
      </section>
    </V5Page>
  );
}
