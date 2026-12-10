import type { Metadata } from "next";
import Link from "next/link";
import { START_LABEL, START_PATH } from "@/lib/start";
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
 * Brief 02 (SEO GEO, validated by Rafa 5 Dec 2026): about 270–310 impressions
 * and 0 clicks on "piwik pro alternatives" queries, landing on the home page,
 * /vs/piwik-pro and /alternatives/adobe-analytics because no alternatives page
 * existed. /vs/piwik-pro stays the head-to-head; this page is the list.
 *
 * Piwik PRO facts read on piwik.pro and help.piwik.pro on 5 Dec 2026 (the
 * privacy-modes article carries dateModified 2026-10-19 in its metadata). Other tools: see
 * src/lib/content/analytics-alternatives.ts. No Piwik PRO data-loss
 * percentage: no side-by-side measurement has been run.
 */

const URL = "/alternatives/piwik-pro";
const HEADLINE = "Piwik PRO alternatives: when to switch, and to what (2026)";
const DESCRIPTION =
  "Piwik PRO alternatives for EU teams: Matomo, Sealmetrics, Adobe, Piano, GA4, Plausible and Simple Analytics, compared with dated vendor facts.";
const SOCIAL =
  "Why teams look beyond Piwik PRO, what each alternative gives up, and when Piwik PRO is still the right choice. Vendor facts checked 5 December 2026.";

export const metadata: Metadata = {
  title: "Piwik PRO Alternatives: When to Switch, and to What",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: SOCIAL,
    type: "article",
    images: [ogImage("/alternatives/piwik-pro/")],
    url: "https://sealmetrics.com/alternatives/piwik-pro/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: SOCIAL,
    images: [ogImage("/alternatives/piwik-pro/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/alternatives/piwik-pro/",
    languages: getAlternates(URL),
  },
};

const TABLE: AlternativeKey[] = [
  "piwik-pro",
  "matomo",
  "sealmetrics",
  "adobe-analytics",
  "piano-analytics",
  "google-analytics-4",
  "plausible",
  "simple-analytics",
];
const LIST: AlternativeKey[] = TABLE.filter((k) => k !== "piwik-pro");

const FAQ = [
  {
    question: "What are the best alternatives to Piwik PRO?",
    answer:
      "It depends on why you are leaving. To stay on a suite you can self-host, Matomo. To move to another enterprise suite, Adobe Analytics or Piano Analytics. To attribute revenue by channel with a tool that sets no cookies, Sealmetrics. For simple traffic numbers, Plausible or Simple Analytics. GA4 with Consent Mode is the free option, with data stored outside the EU.",
  },
  {
    question: "Is there a Piwik PRO alternative that sets no cookies?",
    answer:
      "Sealmetrics, Plausible and Simple Analytics set no cookies; Sealmetrics also stores nothing else on the device and re-keys its session identifier daily. Whether consent is required depends on your authority and on what you measure. Piwik PRO itself can collect anonymous data from visitors who decline, with less detail.",
  },
  {
    question: "What does Piwik PRO lose when visitors don't consent?",
    answer:
      "According to Piwik PRO's help centre (read on 5 December 2026), anonymous data from visitors who decline keeps location only at country and continent level and loses new versus returning visitors. With only the 30-minute session hash, channel attribution is last click. With visitor cookies and the session hash both off, each event becomes a new session and channel attribution is not available.",
  },
  {
    question: "Is Matomo a good alternative to Piwik PRO?",
    answer:
      "For teams that want open source or full control of hosting, yes: Matomo has unsampled reports, a tag manager and six attribution models, and Matomo Cloud is hosted in Frankfurt. It sets cookies by default, has no consent manager of its own, and its CNIL-exempt configuration strips campaign parameters and restricts eCommerce reporting, so the consent trade-off is similar to Piwik PRO's.",
  },
  {
    question: "Which Piwik PRO alternatives host data only in the EU?",
    answer:
      "As of 5 December 2026: Sealmetrics (EU), Matomo Cloud (Frankfurt) or self-hosted Matomo, Plausible (Germany), Simple Analytics (the Netherlands) and Piano Analytics (EU by default, with US or APAC options). Adobe Analytics processes in the US, London or Singapore, and GA4 offers no EU-only storage option. Piwik PRO Business itself is hosted in Sweden.",
  },
  {
    question: "How does Piwik PRO pricing compare with its alternatives?",
    answer:
      "Prices checked on 5 December 2026 on each vendor's site: Piwik PRO Business from €36 a month for up to 2M actions and Enterprise from €366 a month billed annually; Matomo Cloud from €22; Plausible from €9; Simple Analytics from €20; Sealmetrics free for the first million events and from €499 a month on Growth billed annually; GA4 free. Adobe Analytics, Piano Analytics and Analytics 360 publish no price.",
  },
  {
    question: "Can I keep Piwik PRO's tag manager or consent manager and use another tool for analytics?",
    answer:
      "Yes. Piwik PRO's Tag Manager and consent manager come with its plans, so keeping them means keeping a Piwik PRO subscription next to the new analytics tool. Sealmetrics has no tag manager or consent manager of its own, so it sits alongside them; where it goes in your consent setup is a question for your DPO.",
  },
  {
    question: "When is Piwik PRO still the right choice?",
    answer:
      "When you need visitor-level analysis, use the whole suite including data activation, need a private cloud or a specific data centre, or want several attribution models for visitors who give consent. Piwik PRO does these things and the cookieless alternatives, Sealmetrics included, deliberately do not.",
  },
];

const link = "text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors";
const h2 = "text-h3 font-semibold tracking-[-0.03em] text-ink mt-14 mb-4";
const h3 = "text-lede font-semibold tracking-[-0.03em] text-ink mt-10 mb-3";
const label = "font-mono text-label uppercase tracking-[0.06em] text-muted-light";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-muted-light";

function Tool({
  n,
  id,
  bestFor,
  giveUp,
  children,
}: {
  n: number;
  id: AlternativeKey;
  bestFor: React.ReactNode;
  giveUp: React.ReactNode;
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
          <dt className={label}>What you give up versus Piwik PRO</dt>
          <dd className="mt-1">{giveUp}</dd>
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
      <Breadcrumbs width={760} items={[{ label: "Piwik PRO alternatives" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Piwik PRO alternatives", url: URL }])} />
      <JsonLd
        data={comparisonPageSchema({
          name: HEADLINE,
          description: DESCRIPTION,
          url: URL,
          competitor: competitor("piwik-pro"),
          datePublished: CHECKED_ON,
          dateModified: CHECKED_ON,
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez" },
          criteria: [
            "Cookies, device storage and consent",
            "Where the data is stored and processed",
            "Product scope: analytics, tag manager, consent manager, CDP",
            "Attribution models",
            "Data retention",
            "Export: BigQuery, warehouse and API",
            "Published price",
          ],
        })}
      />
      <JsonLd
        data={itemListSchema({
          name: "Piwik PRO alternatives",
          description: "Seven alternatives to Piwik PRO, grouped by the reason a team leaves it.",
          url: URL,
          items: LIST.map((k) => {
            const c = ALTERNATIVES[k].competitor;
            return { name: ALTERNATIVES[k].name, url: c ? competitor(c).url : "https://sealmetrics.com/" };
          }),
        })}
      />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: ["[data-speakable]", "h1"] })} />

      <article className="pt-12 pb-16 bg-paper">
        <div className="mx-auto w-[min(var(--container-text),calc(100%_-_32px))]">
          <header className="mb-10">
            <span className="inline-block font-mono text-label font-medium tracking-[0.06em] uppercase text-acid-ink mb-4">
              Comparison
            </span>
            <h1 className="text-[length:var(--text-h1)] font-semibold tracking-[-0.055em] text-ink leading-[0.98] mb-6">
              {HEADLINE}
            </h1>
            <p className="text-lede leading-[1.7] text-muted-light">
              For teams that run Piwik PRO, or have it on a shortlist, and want to know
              what else fits and what each option gives up. By{" "}
              <Link href="/authors/rafa-jimenez" className={link}>Rafa Jiménez</Link>, founder of
              Sealmetrics. Vendor facts checked on <time dateTime={CHECKED_ON}>5 December 2026</time>.
            </p>
          </header>

          <div className="space-y-6 text-body leading-[1.8] text-ink">
            <p>
              Sealmetrics publishes this page and is one of the alternatives, so read our
              entry with that in mind. It is written to be useful even if you choose
              another tool: each fact about Piwik PRO and the others comes from the
              vendor&apos;s own site, linked under the table, with the date we read it.
            </p>

            <h2 className={h2}>Why teams look beyond Piwik PRO</h2>
            <p>
              Piwik PRO is a capable suite, and most teams that leave it are not unhappy
              with the analytics. Three reasons come up.
            </p>
            <ul className={dashList}>
              <li>
                <strong>Price at renewal.</strong> Business starts at €36 a month for up to
                2M actions; Enterprise starts at €366 a month billed annually, in three
                tiers. At renewal, teams weigh that against what they actually use.
              </li>
              <li>
                <strong>Suite scope.</strong> Every plan bundles analytics, Tag Manager,
                Data Activation and a{" "}
                <Link href="/glossary/consent-management-platform" className={link}>consent manager</Link>.
                A team that only uses the reports pays for, and maintains, the rest.
              </li>
              <li>
                <strong>The visitors who do not consent.</strong> Piwik PRO sets visitor
                cookies by default, so it needs consent. Its help centre (read on 5
                December 2026) documents what the privacy modes keep:
                anonymous data from visitors who decline has country-level location and no
                new versus returning visitors; with only the 30-minute session hash, channel
                attribution is last click; and with visitor cookies and the session hash
                both off, each event counts as a new session and channel attribution is not
                available.
              </li>
            </ul>
            <p>
              None of this makes Piwik PRO non-compliant or worse: its compliance, like
              any tool&apos;s, depends on how it is configured. It does mean the choice of
              mode decides how much of your campaign reporting survives the banner. We do
              not publish a percentage for Piwik PRO, because we have not run it side by
              side with Sealmetrics on a client site.
            </p>
          </div>
        </div>

        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className={`${h2} max-w-text mx-auto`}>Comparison table</h2>
          <AlternativesTable
            locale="en"
            caption="Piwik PRO and seven alternatives compared."
            tools={TABLE}
            columns={["consent", "location", "scope", "attribution", "retention", "export", "price"]}
          />
        </div>

        <div className="mx-auto w-[min(var(--container-text),calc(100%_-_32px))]">
          <div className="space-y-6 text-body leading-[1.8] text-ink">
            <h2 className={h2}>The alternatives</h2>
            <p>
              Grouped by the reason a team leaves Piwik PRO, not ranked. Each entry says
              who it suits, what you give up compared with Piwik PRO, and the published
              price.
            </p>

            <Tool
              n={1}
              id="matomo"
              bestFor={
                <>
                  Teams that want to stay on a full analytics suite with open source and
                  the option to self-host, at a lower entry price.
                </>
              }
              giveUp={
                <>
                  A consent manager (Matomo integrates third-party ones) and a data
                  activation module. The consent trade-off is similar: cookies by default,
                  and the CNIL-exempt setup strips campaign parameters and restricts
                  eCommerce. Self-hosting means you run the server.
                </>
              }
            >
              <p>
                The closest like-for-like move: unsampled reports, Tag Manager, six
                attribution models, Matomo Cloud hosted in Frankfurt. The consent modes
                are compared in{" "}
                <Link href="/vs/matomo" className={link}>Sealmetrics vs Matomo</Link>.
              </p>
            </Tool>

            <Tool
              n={2}
              id="sealmetrics"
              bestFor={
                <>
                  eCommerce and lead-generation teams in Europe that mainly use Piwik PRO
                  for campaign and revenue reporting and want it from a tool that sets no
                  cookies.
                </>
              }
              giveUp={
                <>
                  Visitor-level analysis, returning visitors, cross-device, multi-touch
                  and data activation: Sealmetrics does not do them. There is no tag
                  manager or consent manager, and no ad cost import, so no ROAS. The
                  session identifier is a hash of browser characteristics that our own docs
                  call technically a device fingerprint; it is never written to the device
                  and is re-keyed daily. Whether consent is required depends on your
                  authority and on what you measure.
                  No ISO 27001 or SOC 2 certification today.
                </>
              }
            >
              <p>
                Ours, so weigh it accordingly. Sealmetrics is{" "}
                <Link href="/glossary/cookieless-analytics" className={link}>cookieless analytics</Link>{" "}
                with no cookies and nothing stored on the device. The data is pseudonymised,
                not anonymous, and whether consent is required depends on your authority and
                on what you measure; see{" "}
                <Link href="/gdpr-analytics" className={link}>our GDPR analytics guide</Link>. Visitor data is hosted and processed only in the EU
                (<Link href="/glossary/analytics-data-residency" className={link}>data residency</Link>),
                reports are not sampled, retention is fixed at 24 months, and revenue is
                attributed to channel and campaign on{" "}
                <Link href="/glossary/last-click-attribution" className={link}>last click</Link>{" "}
                per session. Every plan includes{" "}
                <Link href="/integrations/bigquery" className={link}>BigQuery export</Link>,
                a REST API, a read-only hosted MCP server, unlimited users and sites, and
                the DPA.
              </p>
            </Tool>

            <Tool
              n={3}
              id="adobe-analytics"
              bestFor={
                <>
                  Large organisations moving to a bigger suite, with analysts on staff and
                  other Adobe Experience Cloud products.
                </>
              }
              giveUp={
                <>
                  EU-only processing (Adobe processes in the US, London or Singapore), a
                  published price, and a bundled consent manager. Real-Time CDP is a
                  separate product.
                </>
              }
            >
              <p>
                Eleven attribution models and default retention of 25 months, extendable.
                More options in{" "}
                <Link href="/alternatives/adobe-analytics" className={link}>Adobe Analytics alternatives</Link>.
              </p>
            </Tool>

            <Tool
              n={4}
              id="piano-analytics"
              bestFor={
                <>
                  Media and content groups that want an enterprise suite with unsampled
                  data, EU hosting by default and a documented exempt mode.
                </>
              }
              giveUp={
                <>
                  A published price, and a bundled tag and consent manager. The exempt mode
                  needs a DPA appendix and hides the visitor ID, and Piano itself says a
                  banner is generally still necessary.
                </>
              }
            />

            <Tool
              n={5}
              id="google-analytics-4"
              bestFor={
                <>
                  Teams whose marketing runs on Google Ads bidding and who accept Consent
                  Mode modelling for visitors who decline.
                </>
              }
              giveUp={
                <>
                  Hosting and processing only in the EU, and observed data for visitors who decline: advanced
                  Consent Mode sends cookieless pings that Google uses to model the gap.
                  User-level data is kept 2 or 14 months on the free tier.
                </>
              }
            >
              <p>
                Free, with Google Tag Manager as a separate product. The broader picture is
                in{" "}
                <Link href="/alternatives/google-analytics" className={link}>Google Analytics alternatives</Link>.
              </p>
            </Tool>

            <Tool
              n={6}
              id="plausible"
              bestFor={<>Content and marketing sites that only need a simple, cookieless traffic dashboard hosted in the EU.</>}
              giveUp={
                <>
                  Almost all of the suite: no tag or consent manager, no visitor-level
                  data, no linking of visits across days, and no native BigQuery export. Revenue
                  attribution is on its Business plan.
                </>
              }
            />

            <Tool
              n={7}
              id="simple-analytics"
              bestFor={<>Teams that want EU-only, cookieless traffic counts and nothing more.</>}
              giveUp={
                <>
                  Revenue reports (order value can only be sent as event metadata), attribution
                  across visits,
                  and the suite modules.
                </>
              }
            />

            <h2 className={h2}>Keeping part of Piwik PRO</h2>
            <p>
              Switching analytics does not have to mean switching everything. If your
              team relies on Piwik PRO&apos;s Tag Manager or consent manager, you can keep
              them and measure with another tool; since those modules come with Piwik PRO
              plans, that means keeping a Piwik PRO subscription next to the new tool.
              Sealmetrics has no tag manager or consent manager of its own, so it sits
              alongside either; where it goes in your consent setup is a question for your
              DPO.
            </p>

            <h2 className={h2}>When to stay on Piwik PRO</h2>
            <p>
              Stay if you need visitor-level analysis, such as profiles and new versus
              returning visitors; if you use the whole suite, including data activation
              for audiences; if you need a private cloud or a specific data centre; or if
              several attribution models on consented traffic matter more to you than
              cookieless campaign reporting. Piwik PRO does these things,
              and Sealmetrics deliberately does not.
            </p>

            <h2 className={h2}>How to evaluate a switch</h2>
            <p>
              Run the candidate next to Piwik PRO for 30 days. Compare both with the orders
              in your store or the leads in your CRM, channel by channel, and look at how
              many sessions each one attributes to paid campaigns. Before you sign, ask
              your DPO to review the setup against{" "}
              <Link href="/gdpr-analytics" className={link}>the questions a DPO review asks</Link>.
              The detailed head-to-head is in{" "}
              <Link href="/vs/piwik-pro" className={link}>Sealmetrics vs Piwik PRO</Link>, and the
              three-way view with GA4 in{" "}
              <Link href="/blog/ga4-vs-piwik-pro-vs-sealmetrics" className={link}>GA4 vs Piwik PRO vs Sealmetrics</Link>.
            </p>
          </div>

          <QuickAnswer>
            <p>
              The right Piwik PRO alternative depends on why you are leaving. To stay on a
              suite you can self-host, Matomo. For another enterprise suite, Adobe
              Analytics or Piano Analytics. To attribute revenue by channel with a tool
              that sets no cookies, Sealmetrics. For simple traffic numbers,
              Plausible or Simple Analytics. Piwik PRO remains the stronger choice for
              visitor-level analysis and data activation.
            </p>
          </QuickAnswer>

          <FaqSection items={FAQ} heading="Questions about Piwik PRO alternatives" />
        </div>
      </article>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-text),calc(100%_-_32px))]">
          <h2 className="text-title font-semibold tracking-[-0.03em] text-ink leading-[1.25] mb-4">
            Compare it with Piwik PRO on your own traffic
          </h2>
          <p className="text-body leading-[1.8] text-ink">
            Run Sealmetrics next to Piwik PRO for 30 days and check both against your
            orders. The first million events are on us, no card. Plans and limits are on{" "}
            <Link href="/pricing" className={link}>pricing</Link>.
          </p>
          <Actions>
            <Button href={START_PATH.en}>{START_LABEL.en}</Button>
            <Button href="/pricing/" variant="ghost-light">See pricing</Button>
          </Actions>
        </div>
      </section>
    </V5Page>
  );
}
