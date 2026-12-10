// Source: brief enfoque 2026-12-10 (post Black Friday, CMO), decisiones-rafa.md 9 Dec 2026 (Black Friday/Cyber Monday publishable, no figures, no media or elections, no alerts, no "guaranteed"),
// Compliance review of #433 (year 2026, reports and API only, S3 wording) and content/docs/reports/date-range.mdx (typically under 2 minutes; Overview Last hit). Checked 10 Dec 2026.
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

const SLUG = "real-time-data-black-friday";
const URL = `/blog/${SLUG}`;
const HEADLINE = "The day you sell the most is the day your analytics can fail you the most";
const DESCRIPTION = "Real-time data held up through Black Friday and Cyber Monday 2026: reports and the API kept reading hits as they were processed. What that means for AI agents.";
const SOCIAL = "Black Friday is the week your analytics gets tested hardest. Real-time data held up through Black Friday and Cyber Monday 2026, and why that weighs more when an AI agent reads it.";

export const metadata: Metadata = {
  title: "Real-time data held up on Black Friday 2026",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: SOCIAL,
    type: "article",
    images: [ogImage(`/blog/${SLUG}/`)],
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: SOCIAL,
    images: [ogImage(`/blog/${SLUG}/`)],
  },
  alternates: {
    canonical: `https://sealmetrics.com${URL}/`,
    languages: getAlternates(`/blog/${SLUG}`),
  },
};

const FAQ = [
  { question: "Did Sealmetrics real-time data hold up on Black Friday?", answer: "Yes. Real-time data held up through Black Friday and Cyber Monday 2026: reports and the API kept reading hits as they were processed during the busiest days of the year for online retail. We do not publish figures about it." },
  { question: "How fast do new hits appear in the reports?", answer: "Normally within 2 minutes. That is a typical figure, not a guaranteed latency. The Last hit stamp in the Overview shows the time of the last hit received and updates around one minute after a visit is recorded." },
  { question: "Is there a live view of visitors?", answer: "No. There is no separate live view. Sealmetrics reports aggregated data, in the same reports, without waiting for a daily batch." },
  { question: "Why does real-time data matter for AI agents?", answer: "An agent decides with the data it reads each time it asks. If the data is a day old, it decides late. Sealmetrics does not measure agents: it gives your agents measured data." },
];

const link =
  "text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary";
const h2 = "font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4";

export default function RealTimeBlackFridayPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/blog" }, { label: "Black Friday, real-time data" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Product",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Black Friday, real-time data", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".key-takeaways", ".tldr"] })} />

      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Product
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">{HEADLINE}</h1>
            <PostByline {...dates} readTime="4 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Real-time data held up through Black Friday and Cyber Monday 2026: reports and the API kept reading hits as they were processed during the busiest days of the year for online retail. It matters more with AI agents, which decide on the data they read each time they ask. There is no separate live view: it is the same aggregated report, without waiting for a daily batch.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-paper-white border border-warm-100 rounded-box">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Key Takeaways</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li>Real-time data held up through Black Friday and Cyber Monday 2026, in the reports and the API.</li>
              <li>An AI agent decides with what it reads each time it asks, so yesterday&apos;s figure arrives late.</li>
              <li>New hits normally appear in reports within 2 minutes. That is a typical figure, not a guaranteed latency.</li>
              <li>No separate live view of individual visitors: the same aggregated report, updated as hits are processed.</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>
              It holds up on Black Friday. The week with the most traffic of the year is the week you most need to know what is happening on your site. It is also the week when a tool is most likely to struggle. This year, through Black Friday and Cyber Monday 2026, our real-time data held up.
            </p>
            <h2 className={h2}>What held up on Black Friday and Cyber Monday?</h2>
            <p>
              Reports and the API kept reading hits as they were processed during the busiest days of the year for online retail. I am not giving numbers here: I will only publish a figure when I can show where it comes from. What I can say is what happened: the data kept arriving, and the reports kept up.
            </p>
            <h2 className={h2}>Why does it matter more with an AI agent?</h2>
            <p>
              A person who sees a figure from yesterday waits, checks and decides on Monday. An agent that queries your analytics every hour does not wait: it acts on what it reads. If the figure is old, it decides late. That is why we treat real-time data as part of what makes data something an agent can act on. The full explanation is in <Link href="/ai-agents/real-time" className={link}>real-time data your agent can act on</Link>.
            </p>
            <p>
              The agents are yours. We don&apos;t measure agents. We give your agents measured data (<Link href="/verified-analytics" className={link}>verified analytics</Link>), aggregated and pseudonymised, collected with <Link href="/cookieless-analytics/" className={link}>no cookies and nothing stored in the browser</Link>.
            </p>
            <h2 className={h2}>What does real time mean here, and what does it not?</h2>
            <ul className={`space-y-2 ${dashList}`}>
              <li>New hits normally appear in reports within 2 minutes. It is a typical figure, not a guaranteed latency.</li>
              <li>You can check it yourself: the Last hit stamp in the Overview shows the time of the last hit received and updates around one minute after a visit is recorded.</li>
              <li>There is no separate live view. It is the same aggregated report, without waiting for a daily batch.</li>
              <li>It is not a journey of an individual visitor: Sealmetrics reports aggregated data.</li>
            </ul>
            <p>
              If you run an eCommerce store or a hotel, how did your Black Friday go with your data? Tell me what you saw.
            </p>
          </div>

          <CommercialModule
            hook="Check it with your own agent. Open a free account (1 million human events in total, no card), connect your assistant and look at the Last hit stamp after your next visit."
            primaryHref="https://my.sealmetrics.com/register"
            primaryLabel="Open my free account"
          />

          <RelatedReading currentSlug={SLUG} />

          <FaqSection items={FAQ} heading="Questions about real-time data on Black Friday" />
        </div>
      </article>
    </V5Page>
  );
}
