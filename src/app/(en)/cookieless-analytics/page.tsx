import type { Metadata } from "next";
import Link from "next/link";
import { ComparisonByline } from "@/components/sections/v3/ComparisonByline";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { FaqSection } from "@/components/ui/FaqSection";
import { categoryPageSchemas } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import {
  V5Page,
  Section,
  Container,
  Eyebrow,
  H1,
  H2,
  H3,
  Lede,
  Button,
  Actions,
  Card,
} from "@/components/v5";

const PILLAR_DATE_PUBLISHED = "2026-05-28";
// Full rewrite as a commercial category page (brief 04, 7 Dec 2026): a real
// content revision, so the visible "Updated" date and the schema move with it.
const PILLAR_DATE_MODIFIED = "2026-12-07";

const TITLE = "Cookieless analytics platform for eCommerce and hotels";
const DESCRIPTION =
  "Cookieless web analytics for eCommerce and hotel teams: last-click revenue by channel, nothing stored on the device, EU-hosted. Free to start.";
const H1_TEXT = "Cookieless web analytics that attributes revenue";

export const metadata: Metadata = {
  // String literal on purpose: scripts/generate-og-images.mjs reads the page's
  // title from source with a regex, and a constant here hides it from the card.
  title: "Cookieless analytics platform for eCommerce and hotels",
  description: DESCRIPTION,
  openGraph: {
    title: H1_TEXT,
    description: DESCRIPTION,
    type: "website",
    images: [ogImage("/cookieless-analytics/")],
    url: "https://sealmetrics.com/cookieless-analytics/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: H1_TEXT,
    description: DESCRIPTION,
    images: [ogImage("/cookieless-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/cookieless-analytics/",
    languages: getAlternates("/cookieless-analytics"),
  },
};

const FAQ = [
  {
    question: "Is cookieless analytics GDPR compliant?",
    answer:
      "Not automatically. Removing cookies deals with storage on the device, but the GDPR still applies to pseudonymised data, and session data in Sealmetrics is pseudonymised, not anonymous. Sealmetrics is designed with GDPR in mind (self-assessed, not certified): no persistent identifier is stored, visitor data is hosted and processed in the EU, and a DPA is included in every plan. Compliance is a property of your deployment: its configuration, its purposes and the rules of your national authority.",
  },
  {
    question: "How does cookieless tracking work?",
    answer:
      "A small script sends each pageview and conversion to the analytics server without writing anything to the browser. To group pageviews into sessions, the 2.2 KB Sealmetrics tracker reads a few standard browser properties (screen, languages, time zone, device capabilities) and computes a hash. No persistent identifier is stored: the device hash computed in the browser is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days. In Shopify stores, the session value is also attached to the cart to attribute the order.",
  },
  {
    question: "Can GA4 work without cookies?",
    answer:
      "Partly. With Consent Mode v2 in advanced mode, Google tags send cookieless pings when consent is denied, and GA4 models users and sessions for those visitors once the property meets Google's thresholds. In basic mode, a refusal sends nothing at all. Either way, the gap is filled with an estimate rather than a measurement. GA4 remains the better tool for Google Ads bidding and for user-level analysis, which is why many teams run both.",
  },
  {
    question: "Is cookieless analytics accurate?",
    answer:
      "It is measured, not modelled: Sealmetrics counts the sessions and conversions it receives, without sampling. It is not total coverage: ad blockers, disabled JavaScript and bot filtering all remove traffic, and the result depends on the implementation. The way to judge accuracy is to compare it with your own orders or bookings. On Incapto's Shopify store, measured side by side for 48 days, GA4 missed 29% of the visits.",
  },
  {
    question: "Does cookieless analytics need a consent banner?",
    answer:
      "It depends. Whether consent is required depends on your authority and on what you measure: audience measurement and revenue attribution are assessed separately, national authorities set different conditions, and in Germany the question is not settled. Any other tags on the page, such as GA4, ad pixels or a third-party chat, still need consent of their own. Our self-assessment and the reasoning behind it are set out on our page on consent.",
  },
  {
    question: "How much does a cookieless analytics platform cost?",
    answer:
      "It depends on what the tool attributes and what you can take out of it. Sealmetrics attributes revenue by channel and campaign, with item-level eCommerce data, and starts free up to 1 million human events in total, with no card. Growth is €499 a month billed annually or €599 monthly, Scale is €899 or €1,079, and Enterprise is priced on request. Prices exclude VAT, and every plan includes unlimited users and sites, the API, the MCP server, BigQuery export and the DPA.",
  },
];

const link = "text-acid-ink underline decoration-1 underline-offset-2";
const linkDark = "text-acid underline decoration-1 underline-offset-2";
const body = "mt-5 text-[17px] leading-[1.7] text-muted-light max-w-[72ch]";
const bodyDark = "mt-4 text-[16px] leading-[1.7] text-muted-dark max-w-[72ch]";

const MEASURE_ROWS: [string, string, string][] = [
  [
    "Traffic",
    "Entrances (sessions), pageviews, bounce and engagement rate, pages per session",
    "Unique users, returning visitors, session duration",
  ],
  [
    "Sources",
    "Channel, source, medium, campaign, term, content and referrer, each with its revenue",
    "Cross-device journeys",
  ],
  [
    "Revenue",
    "Conversions with their value, revenue, average order value and revenue per entrance, credited by last click within the session",
    "Multi-touch or data-driven attribution across sessions",
  ],
  [
    "Funnels",
    "A fixed five-step eCommerce funnel in the dashboard; custom funnels of 2 to 10 steps through the API",
    "Individual paths through the site, session replay, cohorts",
  ],
  [
    "Freshness",
    "Data is real-time, within minutes of the hit. The Overview's Last hit stamp shows the time of the last hit received and updates around one minute after a visit is recorded",
    "Counts of active visitors",
  ],
  [
    "Ad spend",
    "Revenue per campaign and creative, ready to divide by the spend your ad platforms report",
    "Cost import or a ROAS report of its own",
  ],
];

const GA4_ROWS: [string, string, string][] = [
  [
    "A visitor declines cookies",
    "Basic mode: nothing is sent. Advanced mode: cookieless pings, modelled into users and sessions above Google's thresholds",
    "No cookie is involved; the sessions it receives are recorded, not modelled",
  ],
  [
    "Stored on the device",
    "First-party cookies once consent is granted",
    "Nothing: no cookies, localStorage, sessionStorage or IndexedDB",
  ],
  [
    "Attribution",
    "Data-driven or last click, on observed plus modelled data",
    "Last click within the session, on measured data only",
  ],
  [
    "Retention of detailed data",
    "Event-level data for explorations and funnels: 2 or 14 months on standard properties",
    "Daily aggregates and conversions: 24 months on every plan",
  ],
];

export default function CookielessAnalyticsCategory() {
  const schemas = categoryPageSchemas({
    url: "/cookieless-analytics",
    name: TITLE,
    description: DESCRIPTION,
    datePublished: PILLAR_DATE_PUBLISHED,
    dateModified: PILLAR_DATE_MODIFIED,
    breadcrumbName: "Cookieless analytics",
    author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
    software: {
      description:
        "Sealmetrics is a cookieless web analytics platform for eCommerce and hotel teams that need to attribute revenue and query their data with AI assistants.",
      featureList: [
        "Cookieless measurement: no cookies and nothing stored on the device",
        "No stored persistent identifier (re-keyed daily)",
        "Last-click revenue attribution by channel, campaign and creative",
        "Designed with GDPR in mind (self-assessed, not certified)",
        "Visitor data hosted and processed in the EU",
        "REST API, BigQuery export and a read-only MCP server",
      ],
    },
    faq: FAQ,
  });

  return (
    <V5Page>
      {schemas.map((s) => (
        <JsonLd key={String(s["@id"])} data={s} />
      ))}

      {/* HERO */}
      <Section ground="paper" className="pt-0 sm:pt-0 pb-4 sm:pb-6">
        <Breadcrumbs items={[{ label: "Cookieless analytics" }]} />
        <Container className="pt-10 text-center">
          <Eyebrow>Cookieless analytics platform</Eyebrow>
          <H1 className="mx-auto max-w-[18ch]">{H1_TEXT}</H1>
          <ComparisonByline dateModified={PILLAR_DATE_MODIFIED} locale="en" />
          <Lede className="mx-auto">
            Your consent banner decides what a cookie-based tool can see, and
            Safari decides how long it can remember it. Sealmetrics measures
            traffic, conversions and revenue without cookies and without storing
            anything on the visitor&apos;s device, then credits each sale to the
            channel and campaign that brought it. It is built for eCommerce and
            hotel teams in Europe.
          </Lede>
        </Container>
        <div className="mt-14">
          <TldrBlock
            label="Quick answer"
            answer={
              <>
                Cookieless analytics is web analytics that measures visits,
                conversions and revenue without setting cookies or storing
                anything on the visitor&apos;s device. Sealmetrics is a
                cookieless web analytics platform for eCommerce and hotel teams
                that need to attribute revenue and query their data with AI
                assistants. Reports are aggregate, and attribution is last click
                within the session.
              </>
            }
            bullets={[
              <>
                <strong>No cookies, nothing stored on the device</strong> and no
                stored persistent identifier (re-keyed daily).
              </>,
              <>
                <strong>Revenue by channel, campaign and creative</strong>, last
                click within the session, unsampled, kept for 24 months.
              </>,
              <>
                <strong>Designed with GDPR in mind</strong> (self-assessed, not
                certified). Pseudonymised, not anonymous. Hosted and processed
                in the EU.
              </>,
              <>
                <strong>Not built for</strong> returning visitors, multi-touch,
                cross-device journeys.
              </>,
            ]}
          />
        </div>
      </Section>

      {/* WHAT IT MEASURES */}
      <Section ground="paper-white" labelledBy="measures">
        <Container>
          <Eyebrow>The trade-off</Eyebrow>
          <H2 id="measures" className="max-w-[22ch]">
            What cookieless analytics measures, and what it can&apos;t
          </H2>
          <p className={body}>
            A cookie lets a tool recognise the same browser next week. Take it
            away and measurement no longer depends on a cookie being accepted,
            kept by Safari or left to expire. What you give up is everything
            that depends on recognising a person over time. That is the
            definition of{" "}
            <Link href="/glossary/cookieless-analytics" className={link}>
              cookieless analytics
            </Link>{" "}
            in practice, and here is how the trade looks in Sealmetrics.
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line-light-2">
                  <th scope="col" className="py-3 pr-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-muted-light">
                    Area
                  </th>
                  <th scope="col" className="py-3 px-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-acid-ink">
                    Sealmetrics measures
                  </th>
                  <th scope="col" className="py-3 pl-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-negative-light">
                    It does not measure
                  </th>
                </tr>
              </thead>
              <tbody className="text-ink">
                {MEASURE_ROWS.map(([area, yes, no]) => (
                  <tr key={area} className="border-b border-line-light align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold">{area}</th>
                    <td className="py-4 px-4 leading-[1.6]">{yes}</td>
                    <td className="py-4 pl-4 leading-[1.6] text-muted-light">{no}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className={body}>
            If you need user-level analysis, such as logged-in product
            analytics, cohort retention or CRM triggers based on one
            person&apos;s browsing, a cookieless platform is the wrong tool:
            pair it with a product analytics tool or a CDP. For return on ad
            spend, divide Sealmetrics revenue by the spend that Google Ads or
            Meta report. Sealmetrics imports no costs, so ROAS is a calculation
            you make with its revenue, not a report it produces.
          </p>
        </Container>
      </Section>

      {/* HOW IT MEASURES */}
      <Section ground="night" labelledBy="how">
        <Container>
          <Eyebrow onDark>How it works</Eyebrow>
          <H2 id="how" className="max-w-[20ch]">
            How Sealmetrics measures without cookies
          </H2>
          <p className={bodyDark}>
            Collection is a small script in the browser and, on Shopify, an
            order webhook. Five facts describe it.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card ground="night">
              <H3 className="text-[19px] text-white">A 2.2 KB JavaScript tracker</H3>
              <p className={bodyDark}>
                The tag weighs 2.2 KB uncompressed (measured on 3 December
                2026) and installs in 5 to 30 minutes on Shopify, WooCommerce,
                PrestaShop, Magento 2, OpenCart, WordPress or Google Tag
                Manager. Like any script, an ad blocker or disabled JavaScript
                can stop it, so coverage depends on the implementation.
              </p>
            </Card>
            <Card ground="night">
              <H3 className="text-[19px] text-white">Nothing stored on the device</H3>
              <p className={bodyDark}>
                No cookies, localStorage, sessionStorage or IndexedDB. To tell
                sessions apart, the tracker reads a few standard browser
                properties (screen, languages, time zone, device capabilities)
                and computes a hash. Reading is still access under ePrivacy,
                which is why the consent question below gets a real answer.
              </p>
            </Card>
            <Card ground="night">
              <H3 className="text-[19px] text-white">A daily key that is destroyed</H3>
              <p className={bodyDark}>
                No persistent identifier is stored: the device hash computed in
                the browser is re-keyed on our servers with a daily key that is
                then destroyed, so visits cannot be linked across days. A
                session closes after two hours of inactivity.
              </p>
            </Card>
            <Card ground="night">
              <H3 className="text-[19px] text-white">Shopify orders by webhook</H3>
              <p className={bodyDark}>
                In Shopify stores, the session value is also attached to the
                cart to attribute the order, and the purchase reaches
                Sealmetrics through Shopify&apos;s order webhook, from server to
                server. On other platforms, the tracker sends the conversion
                and its value from the confirmation page.
              </p>
            </Card>
            <Card ground="night" className="md:col-span-2">
              <H3 className="text-[19px] text-white">Pseudonymised data, hosted in the EU</H3>
              <p className={bodyDark}>
                What Sealmetrics processes is pseudonymised, not anonymous,
                personal data, and the DPA included in every plan says so.
                Visitor data is hosted and processed in the EU. Reports are
                aggregate and unsampled, and daily aggregates and conversions
                are kept for 24 months.
              </p>
            </Card>
          </div>

          <p className={`${bodyDark} mt-10`}>
            For a step-by-step explanation without the sales pitch, read{" "}
            <Link href="/blog/what-is-cookieless-tracking" className={linkDark}>
              what cookieless tracking is and how it works
            </Link>{" "}
            and{" "}
            <Link href="/blog/cookieless-analytics-explained" className={linkDark}>
              cookieless analytics explained
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* VS GA4 CONSENT MODE */}
      <Section ground="paper" labelledBy="ga4">
        <Container>
          <Eyebrow>GA4 cookieless?</Eyebrow>
          <H2 id="ga4" className="max-w-[22ch]">
            Cookieless analytics vs GA4 with Consent Mode
          </H2>
          <p className={body}>
            GA4 can run partly without cookies. With Consent Mode v2 in advanced
            mode, Google tags load with consent denied and send cookieless
            pings; GA4 then estimates users and sessions for the visitors who
            declined, but only once the property collects at least 1,000 events
            a day with analytics storage denied for at least 7 days, and at
            least 1,000 daily users with it granted on 7 of the previous 28
            days (
            <a
              href="https://support.google.com/analytics/answer/11161109"
              className={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Analytics Help
            </a>
            ). In basic mode, a refusal sends nothing. In both cases, the part
            of the report that covers people who said no is modelled, not
            measured.
          </p>
          <p className={body}>
            Sealmetrics answers a different question. It records the sessions
            and conversions it receives and models nothing, so what you see is
            what was measured. How far the two numbers drift apart has to be
            measured site by site: on Incapto&apos;s Shopify store, run side by
            side for 48 days, GA4 missed 29% of the visits that Sealmetrics
            recorded. That is one case, not a benchmark. The full difference
            between the two approaches is in{" "}
            <Link href="/blog/consent-mode-measured-vs-modelled" className={link}>
              Consent Mode: measured vs modelled data
            </Link>
            .
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line-light-2">
                  <th scope="col" className="py-3 pr-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-muted-light">
                    Question
                  </th>
                  <th scope="col" className="py-3 px-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-muted-light">
                    GA4 with Consent Mode v2
                  </th>
                  <th scope="col" className="py-3 pl-4 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-acid-ink">
                    Sealmetrics
                  </th>
                </tr>
              </thead>
              <tbody className="text-ink">
                {GA4_ROWS.map(([q, ga4, sm]) => (
                  <tr key={q} className="border-b border-line-light align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold">{q}</th>
                    <td className="py-4 px-4 leading-[1.6] text-muted-light">{ga4}</td>
                    <td className="py-4 pl-4 leading-[1.6]">{sm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[14px] leading-[1.6] text-muted-light">
            GA4 retention:{" "}
            <a
              href="https://support.google.com/analytics/answer/7667196"
              className={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Analytics Help, data retention
            </a>
            . Checked on 7 December 2026.
          </p>
          <p className={body}>
            GA4 is still the better tool for Google Ads bidding and for
            user-level analysis. The practical route is to run both for 30 days
            and compare each one with your orders or bookings.
          </p>
        </Container>
      </Section>

      {/* CHOOSING */}
      <Section ground="paper-white" labelledBy="choosing">
        <Container>
          <Eyebrow>Buying guide</Eyebrow>
          <H2 id="choosing" className="max-w-[22ch]">
            Choosing a cookieless analytics platform
          </H2>
          <p className={body}>
            &ldquo;Cookieless&rdquo; describes how the data is collected, not
            what you can do with it. Four questions separate the options.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card>
              <H3 className="text-[19px]">1. Does it attribute revenue?</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Pageviews will not settle a budget meeting. Check that
                conversions carry a value, that revenue splits by channel,
                campaign and creative, and how the order reaches the tool.
                Sealmetrics credits revenue by last click within the session,
                receives Shopify orders by webhook and has integrations for
                WooCommerce, PrestaShop, Magento 2 and OpenCart.
              </p>
            </Card>
            <Card>
              <H3 className="text-[19px]">2. Where is the data processed?</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Ask where processing happens, which sub-processors are involved
                and whether a DPA is included. Sealmetrics hosts and processes
                visitor data in the EU and includes the DPA in every plan. One
                sub-processor outside the EU, Resend in the US, sends account
                emails; it never receives visitor data.
              </p>
            </Card>
            <Card>
              <H3 className="text-[19px]">3. Can you get the data out?</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                A tool you cannot query is a dashboard you rent. Sealmetrics
                includes a REST API, BigQuery export and a read-only MCP server
                that Claude, ChatGPT or Cursor can query, on every plan,
                including the free start. Other tools now offer an MCP server
                too, so ask what it returns: here it is revenue by channel and
                campaign, and eCommerce data down to the product.
              </p>
            </Card>
            <Card>
              <H3 className="text-[19px]">4. What does it cost at your volume?</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                If you only need pageviews, referrers and simple goals, a
                lightweight privacy tool will cost less and may be the better
                choice. Sealmetrics is priced for teams that defend revenue
                decisions: free up to 1 million human events in total, then
                Growth from €499 a month billed annually. See{" "}
                <Link href="/pricing" className={link}>
                  pricing
                </Link>
                .
              </p>
            </Card>
          </div>

          <p className={body}>
            If you are moving off Google Analytics, compare the options side by
            side in{" "}
            <Link href="/alternatives/google-analytics" className={link}>
              Google Analytics alternatives
            </Link>
            . To plan the rollout, follow the{" "}
            <Link href="/docs/guides/complete-guide-cookieless-analytics/" className={link}>
              complete guide to cookieless analytics
            </Link>{" "}
            in our documentation.
          </p>

          <Actions>
            <Button href="/free-account" variant="acid">
              Open my free account
            </Button>
            <Button href="/demo" variant="ghost-light">
              Book a demo
            </Button>
            <Button href="https://my.sealmetrics.com/register" variant="ghost-light">
              Or sign up directly on the web
            </Button>
          </Actions>
        </Container>
      </Section>

      {/* BY SECTOR */}
      <Section ground="paper" labelledBy="sector">
        <Container>
          <Eyebrow>By sector</Eyebrow>
          <H2 id="sector" className="max-w-[22ch]">
            Cookieless analytics for eCommerce and hotels
          </H2>
          <p className={body}>
            The measurement is the same. What changes is where the revenue is
            recorded and what it has to be reconciled against.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Card>
              <p className="m-0 font-mono text-[12px] uppercase tracking-[0.06em] text-acid-ink">eCommerce</p>
              <H3 className="mt-3 text-[19px]">Revenue by channel, checked against your orders</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                Sealmetrics records each purchase with its value and credits it
                to the source of the session. Incapto ran GA4 and Sealmetrics
                side by side on its Shopify store for 48 days, and GA4 missed
                29% of the visits.{" "}
                <Link href="/case-studies/incapto" className={link}>
                  Read the Incapto case
                </Link>{" "}
                or see{" "}
                <Link href="/for/ecommerce" className={link}>
                  cookieless analytics for eCommerce
                </Link>
                .
              </p>
            </Card>
            <Card>
              <p className="m-0 font-mono text-[12px] uppercase tracking-[0.06em] text-acid-ink">Hotels</p>
              <H3 className="mt-3 text-[19px]">Direct bookings that keep their channel</H3>
              <p className="mt-3 text-[16px] leading-[1.7] text-muted-light">
                A booking can lose its origin on the way from the website to the
                booking engine and the payment gateway. Palladium Hotel Group
                found that 35% of the bookings GA4 recorded had no channel.{" "}
                <Link href="/case-studies/palladium-hotel-group" className={link}>
                  Read the Palladium case
                </Link>{" "}
                or see{" "}
                <Link href="/for/hotels" className={link}>
                  cookieless analytics for hotels
                </Link>
                .
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* CONSENT */}
      <Section ground="paper-white" labelledBy="consent">
        <Container>
          <Eyebrow>Consent</Eyebrow>
          <H2 id="consent" className="max-w-[22ch]">
            Consent: what we can and can&apos;t claim
          </H2>
          <p className={body}>
            Cookieless does not mean consent-free by definition. The ePrivacy
            rule covers reading information from a device, not only storing
            cookies, and the Sealmetrics tracker reads browser properties. So
            the honest answer comes in four parts.
          </p>
          <div className="mt-8 space-y-6 max-w-[72ch]">
            <div>
              <H3 className="text-[19px]">The general rule</H3>
              <p className="mt-2 text-[17px] leading-[1.7] text-muted-light">
                Whether consent is required{" "}
                <Link href="/gdpr-analytics" className={link}>
                  depends on your authority and on what you measure
                </Link>
                . Audience measurement and revenue attribution are separate
                purposes, and each is assessed on its own.
              </p>
            </div>
            <div>
              <H3 className="text-[19px]">Our self-assessment</H3>
              <p className="mt-2 text-[17px] leading-[1.7] text-muted-light">
                In France: according to our self-assessment, Sealmetrics&apos; audience
                measurement meets the{" "}
                <a
                  href="https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-les-outils-de-mesure-daudience"
                  className={link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CNIL criteria
                </a>{" "}
                and is designed to need no cookie banner when correctly configured; the exemption depends on the configuration and on each authority.
                Attribution features are assessed separately. Not a
                certification.
                Elsewhere, whether consent is required depends on your authority
                and on what you measure.
              </p>
            </div>
            <div>
              <H3 className="text-[19px]">Country by country</H3>
              <p className="mt-2 text-[17px] leading-[1.7] text-muted-light">
                Spain, France, Italy and the UK provide for an exemption for
                audience measurement, each with its own conditions. Germany is
                not settled: the guidance of the German data protection
                authorities (DSK) treats reading device properties to compute a
                hash as access to the device, so check with your DPO before you
                decide.
              </p>
            </div>
            <div>
              <H3 className="text-[19px]">The rest of your tags</H3>
              <p className="mt-2 text-[17px] leading-[1.7] text-muted-light">
                If your site also loads GA4, a Meta pixel, remarketing tags or a
                third-party chat, those still need consent of their own,
                whatever you decide about Sealmetrics.
              </p>
            </div>
          </div>
          <p className={body}>
            The reasoning in full, with a by-country table and text you can
            hand to your DPO, is in{" "}
            <Link href="/when-is-consent-required" className={link}>
              how Sealmetrics approaches consent
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* FAQ */}
      <Section ground="paper" className="pt-0 sm:pt-0">
        <Container narrow>
          <FaqSection items={FAQ} locale="en" />
        </Container>
      </Section>

      <FinalCtaSharedV3
        locale="en"
        titleEn="Measure revenue without cookies."
        titleEs="Mide tus ingresos sin cookies."
        ledeEn="Open a free account and install the 2.2 KB tracker in 5 to 30 minutes, or book a demo and we will set it up next to GA4 on your own store or hotel site."
        ledeEs="Abre una cuenta gratis e instala el tracker de 2,2 KB en 5 a 30 minutos, o reserva una demo y lo montamos junto a GA4 en tu tienda o en la web de tu hotel."
        primaryHref="/free-account"
        primaryTextEn="Open my free account"
        primaryTextEs="Abrir mi cuenta gratis"
        secondaryHref="/demo"
        secondaryTextEn="Book a demo"
        secondaryTextEs="Reserva una demo"
      />
    </V5Page>
  );
}
