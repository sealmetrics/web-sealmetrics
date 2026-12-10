import type { Metadata } from "next";
import Link from "next/link";
import { START_LABEL, START_PATH } from "@/lib/start";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { breadcrumbSchema, speakableWebPageSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Searchmetrics vs Sealmetrics: What Happened & Pricing",
  description:
    "Searchmetrics was acquired by Conductor in 2023; searchmetrics.com now redirects there. Sealmetrics is unrelated: cookieless eCommerce analytics.",
  openGraph: {
    title: "Searchmetrics vs Sealmetrics — Different Companies",
    description:
      "Two similar names, two different categories. What happened to Searchmetrics, where its product went, and what Sealmetrics actually measures.",
    type: "article",
    url: "https://sealmetrics.com/searchmetrics-vs-sealmetrics/",
    siteName: "Sealmetrics",
    locale: "en_US",
    images: [ogImage("/searchmetrics-vs-sealmetrics")],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Searchmetrics vs Sealmetrics — Different Companies",
    description: "Two similar names, two different categories. What happened to Searchmetrics, where its product went, and what Sealmetrics actually measures.",
    images: [ogImage("/searchmetrics-vs-sealmetrics")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/searchmetrics-vs-sealmetrics",
  },
};

export default function SearchmetricsVsSealmetricsPage() {
  return (
    <V5Page>
      <Breadcrumbs width={720} items={[{ label: "Searchmetrics vs Sealmetrics" }]} />
      <JsonLd
        data={speakableWebPageSchema({
          url: "/searchmetrics-vs-sealmetrics",
          name: "Searchmetrics vs Sealmetrics — Different Companies",
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Searchmetrics vs Sealmetrics", url: "/searchmetrics-vs-sealmetrics" },
        ])}
      />

      <article className="pt-12 pb-20 bg-paper">
        <div className="mx-auto w-[min(var(--container-text),calc(100%_-_32px))]">
          <header className="mb-12">
            <span className="inline-block font-mono text-label font-medium tracking-[0.06em] uppercase text-acid-ink mb-4">
              Disambiguation
            </span>
            <h1 className="text-[length:var(--text-h1)] font-semibold tracking-[-0.055em] text-ink leading-[0.98] mb-6">
              Searchmetrics vs Sealmetrics
            </h1>
            <p className="text-lede leading-[1.7] text-muted-light">
              Two companies with similar names in adjacent industries. One of them
              no longer exists under that name. Here is what happened to each.
            </p>
          </header>

          <div className="space-y-6 text-body leading-[1.8] text-ink mt-12">
            <h2 className="text-h3 font-semibold tracking-[-0.03em] text-ink mt-10 mb-4">
              What happened to Searchmetrics
            </h2>
            <p>
              Searchmetrics was a Berlin-based enterprise SEO platform, and for
              years one of the names European marketing teams shortlisted
              alongside Conductor and BrightEdge. It sold search visibility data:
              keyword rankings, share of voice, content optimisation scoring,
              competitor tracking.
            </p>
            <p>
              On 7 February 2023, Conductor announced it had acquired the company.
              The announcement said Searchmetrics customers would keep their current
              support teams in the short term, and that the long-term aim was to bring
              the Searchmetrics product and support onto Conductor's platform, according
              to{" "}
              <a
                href="https://www.conductor.com/blog/conductor-acquires-searchmetrics/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors"
              >
                Conductor's acquisition announcement
              </a>{" "}
              (checked 4 December 2026). The redirect shows the brand has been
              retired —{" "}
              <a
                href="https://www.conductor.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors"
              >
                searchmetrics.com now returns a 301 permanent redirect to
                conductor.com
              </a>
              . The transition page above confirms the brand is being retired in
              favour of Conductor's name.
            </p>
            <p>
              This matters for anyone still searching for the product. Conductor's
              own transition page says that Searchmetrics features have been
              integrated into Conductor, and that customers with an active
              Searchmetrics subscription get their updated Conductor credentials
              through their account manager. The Searchmetrics subscription now runs
              on Conductor's access.{" "}
              <a
                href="https://www.conductor.com/lp/searchmetrics-conductor/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors"
              >
                Conductor's Searchmetrics transition page
              </a>{" "}
              (checked 4 December 2026) offers Conductor's free trial, and the
              product releases it lists are Conductor's.
              searchmetrics.com has no pricing or product page of its own: pricing
              and product paths all redirect to conductor.com. If you were evaluating
              it or looking for what it used to cost, Conductor is where that question
              resolves. We have no commercial relationship with either company and
              no interest in your answer.
            </p>

            <h2 className="text-h3 font-semibold tracking-[-0.03em] text-ink mt-10 mb-4">
              Two names, two categories
            </h2>
            <p>
              The confusion is phonetic rather than commercial. The products never
              competed — they answer different questions and are typically bought
              by different people on different budgets.
            </p>

            <div className="overflow-x-auto my-8">
              <table className="w-full border-collapse text-small">
                <thead>
                  <tr className="border-b border-line-light-2">
                    <th className="text-left py-3 pr-4 font-medium text-ink"></th>
                    <th className="text-left py-3 pr-4 font-medium text-ink">
                      Searchmetrics
                    </th>
                    <th className="text-left py-3 font-medium text-ink">
                      Sealmetrics
                    </th>
                  </tr>
                </thead>
                <tbody className="text-ink">
                  <tr className="border-b border-line-light">
                    <td className="py-3 pr-4 text-muted-light">Category</td>
                    <td className="py-3 pr-4">SEO and search visibility</td>
                    <td className="py-3">Web analytics</td>
                  </tr>
                  <tr className="border-b border-line-light">
                    <td className="py-3 pr-4 text-muted-light">Question it answers</td>
                    <td className="py-3 pr-4">Where do I rank, and against whom?</td>
                    <td className="py-3">What did visitors do, and what did it earn?</td>
                  </tr>
                  <tr className="border-b border-line-light">
                    <td className="py-3 pr-4 text-muted-light">Data source</td>
                    <td className="py-3 pr-4">Search engine result pages</td>
                    <td className="py-3">A pixel on your own site</td>
                  </tr>
                  <tr className="border-b border-line-light">
                    <td className="py-3 pr-4 text-muted-light">Typical buyer</td>
                    <td className="py-3 pr-4">SEO and content teams</td>
                    <td className="py-3">CMOs and eCommerce managers</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-muted-light">Status</td>
                    <td className="py-3 pr-4">Acquired 2023, merged into Conductor</td>
                    <td className="py-3">Independent, founded 2024</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              A team can reasonably use both categories at once, and many do: one
              tells you which pages earn visibility in search, the other tells you
              what happens after the click. Neither replaces the other.
            </p>

            <h2 className="text-h3 font-semibold tracking-[-0.03em] text-ink mt-10 mb-4">
              What Sealmetrics measures
            </h2>
            <p>
              Sealmetrics is{" "}
              <Link
                href="/glossary/cookieless-analytics"
                className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors"
              >
                cookieless analytics
              </Link>{" "}
              built for eCommerce. It sets no cookies and stores nothing on the
              device. No persistent identifier is stored: the device hash
              computed in the browser is re-keyed on our servers with a daily
              key that is then destroyed, so visits cannot be linked across
              days.
            </p>
            <p>
              A cookie-based tool reports only the share of traffic that accepted
              the banner; in our experience with clients, between 40% and 60% of
              European eCommerce traffic does not accept cookies. Sealmetrics
              records traffic and revenue events without cookies, then attributes
              revenue with{" "}
              <Link
                href="/glossary/last-click-attribution"
                className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors"
              >
                last-click attribution
              </Link>
              . It measures in aggregate — no individual profiles, no session
              reconstruction — and visitor data is hosted and processed in the
              EU, in the EU.
            </p>
            <p>
              The tools it genuinely competes with are the enterprise analytics
              platforms: Google Analytics 360, Adobe Analytics and Piwik PRO. If
              that is the comparison you came for, the{" "}
              <Link
                href="/vs/adobe-analytics"
                className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors"
              >
                Adobe Analytics comparison
              </Link>{" "}
              and the{" "}
              <Link
                href="/product"
                className="text-ink no-underline border-b border-line-light-2 pb-0.5 hover:border-ink transition-colors"
              >
                product overview
              </Link>{" "}
              are the places to start.
            </p>
          </div>

          <QuickAnswer>
            Sealmetrics and Searchmetrics are two unrelated companies with similar
            names. Searchmetrics was an enterprise SEO and search-visibility
            platform based in Berlin. Conductor announced its acquisition in
            February 2023; searchmetrics.com now returns a permanent redirect to
            conductor.com. Sealmetrics is a cookieless web analytics
            platform for eCommerce, founded in 2024 and hosted in the EU.
            It measures what visitors do on a site and attributes revenue using
            last-click, in aggregate. It does not measure keyword rankings,
            search visibility, or competitor SEO. If you are looking for
            Searchmetrics pricing or a replacement for its SEO tooling, Conductor
            is where that product went. If you arrived here because the two names
            read alike, the rest of this page explains what Sealmetrics measures.
          </QuickAnswer>
        </div>
      </article>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-text),calc(100%_-_32px))]">
          <h2 className="text-title font-semibold tracking-[-0.03em] text-ink leading-[1.25] mb-4">
            If it was analytics you were looking for
          </h2>
          <p className="text-body leading-[1.8] text-ink mb-8">
            Most people who land on this page wanted an SEO platform, and
            Conductor is the honest answer for them. If you came looking for
            cookieless analytics that measures in aggregate and stores nothing
            on the device, that is the thing we built.
          </p>
          <div data-md="skip" className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href={START_PATH.en}
              className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
            >
              {START_LABEL.en}
            </Link>
            <Link
              href="/pricing"
              className="text-small text-ink no-underline border-b border-line-light-2 pb-0.5 hover:text-ink transition-colors w-fit"
            >
              See pricing — from €499/mo billed annually
            </Link>
          </div>
          <p className="text-small leading-[1.7] text-muted-light mt-6">
            Not sure yet? Start with{" "}
            <Link href="/complete-data" className="underline">
              what measured, not modelled, means
            </Link>{" "}
            or the{" "}
            <Link href="/vs-ga4" className="underline">
              side-by-side against GA4
            </Link>
            .
          </p>
        </div>
      </section>
    </V5Page>
  );
}
