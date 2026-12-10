import type { Metadata } from "next";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import Link from "next/link";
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
 * Brief 12 (GEO, 9 Dec 2026): why Sealmetrics moved from "cookieless
 * analytics" to "verified analytics for AI agents". Brand/entity piece, signed
 * by Sealmetrics (Organization author), no search demand in GSC.
 *
 * Gaps P1-P3 closed by Rafa on 9 Dec 2026: the change dates from 7 Dec 2026
 * (text says "December 2026"); P2 text follows his own words (focus change,
 * not new features); P3 EN quote is the proposed version, not corrected.
 *
 * Sources (checked 9 Dec 2026):
 * - Case study /case-studies/incapto (case-studies.tsx): Shopify, 48 days,
 *   96.53% of revenue and 95.71% of orders recorded; GA4 missed 29% of visits.
 * - Google Analytics Help 11161109, "Behavioral modeling for consent mode":
 *   machine learning models users who decline analytics cookies from similar
 *   users who accept; applied to users, sessions and new users, not to event
 *   counts.
 * - sealmetrics-kb producto-informes-ia-api.md §1, §3, §13, §14 (read-only
 *   hosted MCP, REST API, BigQuery export in every plan, 9 reports, Claude
 *   connectors directory Oct 2026); ficha-producto.md (approved description,
 *   consent sentence, pseudonymised data, EU hosting, no city);
 *   precios-y-facturacion.md (Agentic: 1M human events in total, no card).
 */

const SLUG = "from-cookieless-to-verified-analytics";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Why Sealmetrics went from cookieless analytics to verified analytics for AI agents";
const DESCRIPTION =
  "Teams now query their analytics through AI agents and need figures they can check against their sales. Why Sealmetrics changed its focus, and what stays.";
const SOCIAL =
  "Measured, not modelled: why the focus moves from cookieless analytics to verified analytics for AI agents, and why privacy is now the base of the product.";

export const metadata: Metadata = {
  title: "From Cookieless to Verified Analytics for AI Agents",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: SOCIAL,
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
    description: SOCIAL,
    images: [ogImage(`${URL}/`)],
  },
  alternates: {
    canonical: `https://sealmetrics.com${URL}/`,
    languages: getAlternates(URL),
  },
};

const FAQ = [
  {
    question: "What is verified analytics?",
    answer:
      "Analytics whose figures you can compare with what your own business records, such as the orders in your store backend or the bookings in your hotel system. At Sealmetrics, verified means comparable with your own records. It is not a certification and not a check by a third party.",
  },
  {
    question: "Why does Sealmetrics now lead with verified analytics for AI agents?",
    answer:
      "Cookieless describes how data is collected, not what you get from it. Sealmetrics still measures without cookies and without storing anything on the device. But the question teams now ask is whether they can trust the figure an AI agent reads from their analytics, so Sealmetrics now leads with verified data for AI agents, and cookieless still describes how it collects data.",
  },
  {
    question: "Is Sealmetrics still privacy-first?",
    answer:
      "Yes. Sealmetrics uses no cookies and stores nothing on the device. Visitor data is pseudonymised, not anonymous, and it is hosted and processed in the EU. It is designed with GDPR in mind, as a self-assessment and not a certification. What changes is the role of privacy: it is the base of the product, not the sales pitch.",
  },
  {
    question: "What is the difference between measured and modelled analytics data?",
    answer:
      "Measured data comes from events that were recorded. Modelled data is estimated: for example, GA4 behavioural modelling for Consent Mode uses machine learning to estimate users who decline analytics cookies from similar users who accept them. Sealmetrics does not sample and does not model its figures.",
  },
  {
    question: "How do AI agents query Sealmetrics data?",
    answer:
      "Through a hosted, read-only MCP server that works with Claude, ChatGPT, Cursor, Codex and VS Code, and through the REST API. The hosted server cannot write data. Sealmetrics is also in the Claude connectors directory.",
  },
  {
    question: "Who is Sealmetrics for?",
    answer:
      "Sealmetrics is a cookieless web analytics platform for eCommerce and hotel teams that need to attribute revenue and query their data with AI assistants.",
  },
];

const link =
  "text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary";
const h2 = "font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4";

export default function FromCookielessToVerifiedAnalyticsPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/blog" }, { label: "Verified analytics" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Product",
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Verified analytics", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".key-takeaways", ".tldr"] })} />

      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Product
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">{HEADLINE}</h1>
            <PostByline {...dates} readTime="7 min read" authorName="Sealmetrics" authorUrl="/about" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            <Link href="/" className={link}>Sealmetrics, verified analytics for AI agents</Link>, changed its focus
            in December 2026. We are betting that the next reader of your analytics is an agent that decides on it
            every hour, and that an agent is only as good as the data it trusts. So we build for that: measured, not
            modelled, and checkable against your own sales. Privacy does not go away. It becomes the core of the product.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-paper-white border border-warm-100 rounded-box">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Key Takeaways</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li>Our bet: the next reader of your analytics is an agent that decides on it, hour after hour.</li>
              <li>An agent that acts on wrong data drifts further with every decision. It needs data it can trust: measured, not modelled.</li>
              <li>Verified means you can compare the figures with your own records. It is not a certification.</li>
              <li>Sealmetrics is still privacy-first: no cookies, nothing stored on the device, analytics data hosted and processed in the EU.</li>
              <li>You can test it today: connect your assistant for free and check its answer against your own orders.</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <h2 className={h2}>The next reader of your analytics is an agent</h2>
            <p>
              A team no longer has to open a dashboard to find an answer. It can ask an AI assistant which campaign
              brought the most revenue last week, where the funnel loses people, or what changed since Monday. And the
              step after asking is acting: agents that adjust, report and trigger work on their own. We are betting that
              this is where analytics is going, and we want Sealmetrics to be the data those agents stand on.
              The data side is already here: Sealmetrics has a hosted, <Link href="/docs/integrations/mcp-server" className={link}>read-only MCP server</Link>{" "}
              that works with Claude, ChatGPT, Cursor, Codex and VS Code, and it has been in the Claude connectors
              directory since October 2026. The hosted server cannot write anything.
            </p>

            <h2 className={h2}>An agent that decides every hour multiplies every error</h2>
            <p>
              A person who reads a wrong number once makes one wrong decision. An agent that makes a decision every hour
              on wrong data drifts a long way by the end of the week (an illustration, not a measured figure). The
              question stops being how nice the dashboard is and becomes whether the agent can trust what it reads.
              Your agents will be only as good as the data you feed them.
            </p>

            <h2 className={h2}>Cookieless was the right answer to the last problem</h2>
            <p>
              We described Sealmetrics as <Link href="/cookieless-analytics" className={link}>cookieless analytics</Link>,
              and it still is: no cookies and nothing stored on the visitor&apos;s device. But the label describes how
              data is collected, not what you can trust. Tools that call themselves cookieless can behave very
              differently when a visitor declines tracking: some stop counting that visitor, some estimate them. The
              label does not tell you which, and an agent cannot tell either.
            </p>

            <h2 className={h2}>Verified data vs modelled data</h2>
            <p>
              <strong>What verified means.</strong> The figures can be compared with what your store or hotel backend
              recorded. Verified is not an audit by a third party and it is not a certification. The comparison is
              yours to run, and that is the point: you can check its figures against what your store records.
            </p>
            <p>
              <strong>One case, with its limits.</strong> At Incapto, a Shopify store, Sealmetrics and GA4 ran side by
              side for 48 days (14 June to 31 July 2026). Sealmetrics recorded 96.53% of the revenue and 95.71% of the
              orders in Shopify&apos;s Online Store channel, and over the same 48 days GA4 did not record 29% of the
              visits Sealmetrics measured. This is one store and one period, not a market average. The full figures are
              in the <Link href="/case-studies/incapto" className={link}>Incapto case</Link>.
            </p>
            <p>
              <strong>What modelled means.</strong> Take GA4 with Consent Mode. According to Google&apos;s own help
              page (checked 9 December 2026), behavioural modelling uses machine learning to model the behaviour of users
              who decline analytics cookies, based on similar users who accept them, and it is applied to users,
              sessions and new users. That is a legitimate method. It is also an estimate, and we are not saying every
              tool works like this. Sealmetrics uses no sampling and no modelling: the figures are measured, not
              modelled. For the comparison, see{" "}
              <Link href="/vs-ga4" className={link}>how Sealmetrics compares with GA4</Link> and the{" "}
              <Link href="/alternatives/google-analytics" className={link}>Google Analytics alternatives</Link>.
            </p>

            <h2 className={h2}>What changed, and why</h2>
            <p>
              The change is one of focus, not of features: the API and the MCP server already existed, and what is new is
              that we put agents at the centre. Some of our customers use the API and the MCP server heavily, not only
              for their own use but also to build automations with their marketing agents. Agents need data they can
              trust. We want to lead in verified analytics for AI agents. Today that means a REST API, a read-only MCP
              server, BigQuery export in every plan (you pay Google for storage and queries) and 9 reports.
            </p>

            <h2 className={h2}>Privacy is no longer our engine. It&apos;s our core.</h2>
            <blockquote className="border-l-2 border-warm-200 pl-5 font-serif italic text-text-secondary">
              &ldquo;We will never stop being privacy-first. We always will be. But privacy is no longer our engine.
              It&apos;s our core.&rdquo;
              <footer className="mt-2 text-[0.9rem] not-italic text-text-tertiary">Rafa Jiménez, founder</footer>
            </blockquote>
            <p>
              We are not leaving privacy behind. We are moving it from the sales pitch to the base of the product.
              Sealmetrics sets no cookies and stores nothing on the device. Where audience measurement does not require
              consent, visits that reject the banner are counted too; whether that applies to you depends on your
              authority and on what you measure, and the page on{" "}
              <Link href="/gdpr-analytics" className={link}>how we approach the GDPR</Link> explains it. Analytics data is
              pseudonymised, not anonymous, and it is hosted and processed in the EU. Sealmetrics is designed with GDPR
              in mind. That is a self-assessment, not a certification, and this is not legal advice.
            </p>

            <h2 className={h2}>Test it against your own orders</h2>
            <p>Do not take our word for it. Run the check yourself, with your own store:</p>
            <ol className="space-y-2 list-decimal pl-6">
              <li>
                <a href="https://my.sealmetrics.com/register" className={link}>Open a free account</a>. The first million
                human events are free, in total, with no card.
              </li>
              <li>Connect Claude, ChatGPT or your own agent through the read-only MCP server.</li>
              <li>Ask it for last week&apos;s revenue by campaign, then compare the answer with what your store recorded.</li>
            </ol>
            <p>
              If the numbers hold, your agents have data they can stand on, and you can repeat the check whenever you
              want. If they do not, you will know before an agent has decided anything with them.
            </p>

            <h2 className={h2}>What does not change</h2>
            <ul className={dashList}>
              <li>Attribution is last-click by session.</li>
              <li>
                Sealmetrics has no ROAS of its own and does not import costs. If you want ROAS, you divide the revenue
                Sealmetrics reports by the spend in your ad platform.
              </li>
              <li>There is no user-level data.</li>
              <li>
                Same <Link href="/pricing" className={link}>pricing</Link> and the same free Agentic plan: 1 million
                human events in total, with no card.
              </li>
              <li>Sealmetrics is still cookieless web analytics for eCommerce and hotels.</li>
              <li>The audience is still eCommerce and hotels.</li>
            </ul>
          </div>

          <CommercialModule
            hook="Before an agent decides anything on your data, check the data. Open a free account, connect your assistant and check its answers against your own orders. The first million human events are free, in total, with no card."
            primaryHref="https://my.sealmetrics.com/register"
            primaryLabel="Open my free account"
          />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Questions about verified analytics" />
        </div>
      </article>
    </V5Page>
  );
}
