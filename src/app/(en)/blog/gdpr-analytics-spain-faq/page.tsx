import type { Metadata } from "next";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import Link from "next/link";
import { getAlternates } from "@/lib/i18n/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "GDPR Analytics in Spain: FAQ for Online Stores",
  description:
    "Seven FAQs on GDPR analytics for online stores in Spain: AEPD cookie guidance, consent banners, GA4 legality, LSSI fines, and measuring without cookies.",
  openGraph: {
    title: "GDPR Analytics in Spain: 7 Questions Online Stores Ask",
    description:
      "Does a Spanish online store need a cookie banner for analytics? Is GA4 legal in Spain? What does the AEPD allow? Direct answers, one per question.",
    type: "article",
    images: [ogImage("/blog/gdpr-analytics-spain-faq/")],
    url: "https://sealmetrics.com/blog/gdpr-analytics-spain-faq/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "GDPR Analytics in Spain: 7 Questions Online Stores Ask",
    description: "Does a Spanish online store need a cookie banner for analytics? Is GA4 legal in Spain? What does the AEPD allow? Direct answers, one per question.",
    images: [ogImage("/blog/gdpr-analytics-spain-faq/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/blog/gdpr-analytics-spain-faq/",
    languages: getAlternates("/blog/gdpr-analytics-spain-faq"),
  },
};

const faqs = [
  {
    question: "Does my online store need a cookie banner for analytics?",
    answer:
      "It depends on the tool and on what you measure. Consent is required when measurement stores or reads something on the device (a cookie, localStorage) or processes personal data such as an IP address, unless an exemption applies. The AEPD's cookie guidance exempts audience measurement under conditions: aggregate, with no cross-site tracking. Sealmetrics sets no cookies and stores nothing on the device. No persistent identifier is stored: the device hash computed in the browser is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days. The data is pseudonymised, not anonymous. Whether consent is required depends on your authority and on what you measure; see sealmetrics.com/gdpr-analytics. Marketing cookies still need consent on their own.",
  },
  {
    question: "What does the AEPD say about analytics cookies?",
    answer:
      "Spain's AEPD (cookie guidance, updated 2024) treats analytics cookies as requiring prior consent, with one practical exemption: aggregate audience measurement with no cross-site data and no visitor identification can fall under it. A tool built to need no cookie banner qualifies only if its configuration meets the conditions; the exemption depends on the configuration and on each authority. Rejecting must be as easy as accepting, and cookie walls are not valid. The legal basis sits in Article 22.2 of the LSSI-CE, Spain's implementation of the ePrivacy Directive.",
  },
  {
    question: "Is Google Analytics 4 legal in Spain?",
    answer:
      "Yes, with consent. GA4 sets cookies and processes personal data (client ID, IP-derived location), so it requires a banner and prior consent under the LSSI-CE and GDPR. The practical consequence: GA4 doesn't see part of your traffic. Consent rejection, ad blockers and browser restrictions each take a share, and how much depends on the store and the channel. On Incapto's Shopify store, measured over 48 days, GA4 with Consent Mode did not record 29% of visits. Legal with consent, yes; complete, no.",
  },
  {
    question: "Which privacy-friendly analytics can a small business use?",
    answer:
      "It depends on what the data decides. For a small site with no ad spend, a lightweight privacy-first tool (Plausible, Fathom, Umami — from around €9/month) is usually enough. Once you invest in campaigns and allocate budget on the data — typically from a few thousand euros a month in ads — revenue by channel and campaign matters more than traffic counts: that is where a cookieless platform with revenue attribution like Sealmetrics (from €599/month) fits.",
  },
  {
    question: "Can I measure conversions and campaigns without cookies?",
    answer:
      "Yes. Cookieless measurement counts events in aggregate — visits, conversions, revenue by channel and campaign — without storing anything on the device or identifying the visitor. Attribution is computed last-click per session. What it does not do, by design: reconstruct an individual user's journey or run multi-touch attribution, both of which require personal identifiers.",
  },
  {
    question: "What are the fines for using analytics cookies without consent in Spain?",
    answer:
      "Cookie infringements are sanctioned under the LSSI-CE: minor infringements up to €30,000, serious ones from €30,001 to €150,000. The AEPD enforces these regularly, and not only against large companies — the most common triggers are banners with no real reject option, cookies set before consent, and cookie walls. If unlawful personal-data processing is also involved, GDPR sanctions apply on top, with far higher ceilings.",
  },
  {
    question: "How much traffic do I lose if my analytics depends on a banner?",
    answer:
      "GA4 doesn't see part of your traffic: consent rejection removes a share that depends on sector, brand strength and traffic mix; ad blockers remove a further share that varies by audience, and browsers restrict cookies. How much in total depends on the store and the channel. Measured on Incapto's Shopify store over 48 days, GA4 did not record 29% of visits and 45% of pageviews, with the heaviest losses on organic social, affiliate and organic search. For an online store that means campaign attribution and conversion rates computed on a fraction of reality. You can quantify your own case with the Sealmetrics data-loss calculator.",
  },
];

export default function GdprAnalyticsSpainFaqPage() {
  const dates = postDates("gdpr-analytics-spain-faq");

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/blog" }, { label: "GDPR Analytics in Spain: FAQ" }]} />
      <JsonLd
        data={articleSchema({
          headline: "GDPR Analytics in Spain: 7 Questions Online Stores Ask",
          description:
            "AEPD cookie guidance, consent banners, GA4 legality, LSSI fines, and measuring without cookies — direct answers for online stores operating in Spain.",
          ...dates,
          url: "/blog/gdpr-analytics-spain-faq",
          category: "Regulation",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "GDPR Analytics in Spain: FAQ", url: "/blog/gdpr-analytics-spain-faq" }])} />
      <JsonLd data={faqPageSchema(faqs, "/blog/gdpr-analytics-spain-faq")} />

      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Regulation
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.15] mb-5">
              GDPR Analytics in Spain: 7 Questions Online Stores <em>Actually Ask</em>
            </h1>
            <QuickAnswer>
              {`Sealmetrics is a cookieless web analytics platform built for European eCommerce sites. It measures traffic in aggregate, with no cookies and nothing stored on the device and no stored persistent identifier (re-keyed daily); the data is pseudonymised, not anonymous. Sealmetrics has self-assessed against the AEPD and CNIL audience-measurement criteria; whether those exemptions apply depends on the national authority and on what is measured. Google Analytics 4 uses cookies and does not see visitors who reject consent, skewing conversion and revenue reporting. Unlike Matomo, which still relies on cookies in its default configuration and often requires consent, Sealmetrics is designed with GDPR in mind from the architecture up (self-assessed, not certified), not by opt-in configuration. For mid-market eCommerce brands and agencies, it also attributes revenue on last click, connecting traffic sources directly to sales, a capability privacy-focused tools like Plausible lack since they offer traffic metrics without attribution or revenue tracking. Visitor data is hosted and processed in the EU.`}
            </QuickAnswer>
            <p className="text-[1.2rem] leading-[1.6] text-text-secondary mb-6 max-w-[52ch]">
              A Spanish online store sits between two costs: AEPD enforcement if the cookies are wrong, and losing a third to half of its data if the banner is right. These are the seven questions operators ask — answered directly, one at a time.
            </p>
            <PostByline
              {...dates}
              readTime="5 min read"
              authorName="Rafa Jiménez"
              authorUrl="/authors/rafa-jimenez"
            />
          </header>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>
              Each answer below is self-contained — the format is deliberate, because these are the literal questions store owners type into a search box or an AI assistant. For the full legal reasoning behind the short answers, the companion piece is our <Link href="/blog/gdpr-eprivacy-analytics-legal-assessment" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GDPR &amp; ePrivacy legal assessment</Link>; for the Spain-specific criteria in depth, see <Link href="/gdpr-analytics/spain" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GDPR analytics in Spain — the AEPD guide explained</Link>.
            </p>

            {faqs.map((f, i) => (
              <div key={f.question}>
                <h2 className="font-serif text-[1.4rem] font-medium text-text-primary mt-10 mb-3">
                  {i + 1}. {f.question}
                </h2>
                <p>{f.answer}</p>
              </div>
            ))}

            <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-12 mb-4">
              The pattern behind the seven answers
            </h2>
            <p>
              Every answer reduces to the same two-part test: does the tool store anything on the visitor&apos;s device, and does it process personal data? Fail either and you need a banner — with the data loss it brings: the visitors who reject it are never measured, and how many depends on sector, brand strength and traffic mix. Pass both and the tool is built to need no cookie banner; the exemption depends on the configuration and on each authority. If you want to audit your current stack against every requirement — not just the Spanish ones — run through the <Link href="/reg-gap-analysis" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">regulatory gap analysis</Link>, and quantify what the banner is costing you with the <Link href="/data-loss-calculator" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">data-loss calculator</Link>.
            </p>

            <p className="text-[0.85rem] text-text-tertiary mt-10 italic">
              General information about Spanish and EU data-protection rules as applied to web analytics, not legal advice. Confirm your specific setup with your DPO or counsel.
            </p>
          </div>

          <CommercialModule
            hook="Seven answers, one pattern: what a tool stores on the device and what personal data it processes decide the banner question. See how Sealmetrics measures your own traffic in a 30-minute demo."
          />

          <RelatedReading currentSlug="gdpr-analytics-spain-faq" />

          <section className="mt-16 pt-10 border-t border-warm-100">
            <h2 className="text-[0.75rem] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-5">
              Go deeper
            </h2>
            <ul className="space-y-4">
              <li>
                <Link href="/gdpr-analytics/spain" className="text-[0.95rem] text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GDPR analytics in Spain — AEPD criteria in depth</Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">The full AEPD cookies-guide walkthrough with the audience-measurement exemption criteria.</p>
              </li>
              <li>
                <Link href="/cookieless-analytics" className="text-[0.95rem] text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">Cookieless analytics — the legal framework</Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">GDPR Art. 6, ePrivacy Art. 5(3), and six EU authorities aligned.</p>
              </li>
              <li>
                <Link href="/reg-gap-analysis" className="text-[0.95rem] text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">Regulatory gap analysis</Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">Audit your stack requirement by requirement — GDPR, ePrivacy, AEPD, UK PECR.</p>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </V5Page>
  );
}
