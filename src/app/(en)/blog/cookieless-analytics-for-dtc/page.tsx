import type { Metadata } from "next";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { FaqSection } from "@/components/ui/FaqSection";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Cookieless Analytics for DTC — 2026 Guide",
  description:
    "Cookieless analytics for DTC brands: aggregate, channel-level measurement with no cookies and nothing stored on the device. How it works and what to check.",
  openGraph: {
    title: "Cookieless Analytics for DTC — 2026 Guide",
    description:
      "No cookies. Nothing stored on the device. Aggregate channel totals for DTC teams.",
    type: "article",
    images: [ogImage("/blog/cookieless-analytics-for-dtc/")],
    url: "https://sealmetrics.com/blog/cookieless-analytics-for-dtc/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Cookieless Analytics for DTC — 2026 Guide",
    description: "No cookies. Nothing stored on the device. Aggregate channel totals for DTC teams.",
    images: [ogImage("/blog/cookieless-analytics-for-dtc/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/blog/cookieless-analytics-for-dtc/",
    languages: getAlternates("/blog/cookieless-analytics-for-dtc"),
  },
};

const faqs = [
  {
    question: "Does cookieless analytics mean no consent is needed?",
    answer:
      "Not automatically. Cookieless analytics is designed around the audience-measurement exemption in the ePrivacy rules: nothing stored on the visitor's device, no persistent identifier and use limited to the site's own audience statistics. Whether consent is required depends on your authority and on what you measure. Regulators such as the CNIL and the AEPD exempt audience measurement only under conditions, each authority applies them its own way, and the exemption does not automatically extend to revenue attribution.",
  },
  {
    question: "Is cookieless the same as not needing consent?",
    answer:
      "No. Cookieless is a technical fact: no cookies. Whether consent is needed is a legal conclusion that depends on the deployment: what is stored on or read from the device, whether an identifier persists and what the data is used for. Sealmetrics is cookieless: no cookies, no localStorage and nothing stored on the device. No persistent identifier is stored: the device hash computed in the browser is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days. Whether that settles the consent question for your site is for your DPO to assess against your authority's criteria.",
  },
  {
    question: "Does cookieless analytics track individual visitors?",
    answer:
      "Sealmetrics reports in aggregate — by channel, campaign, landing page, country. Within a visit, hits are grouped by a session identifier derived from browser properties. No persistent identifier is stored: that device hash is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days and there is no per-visitor profile and no returning-user recognition. While it exists, that identifier is pseudonymised data, not anonymous.",
  },
  {
    question: "Why does cookieless analytics matter for DTC brands in Europe?",
    answer:
      "DTC brands sell directly to consumers via paid media. Their budget decisions depend on attributing paid-channel spend to revenue. In the EU, the visitors who reject the cookie banner disappear from consent-gated analytics, so the numbers DTC teams optimise against are built on the ones who accepted. On Incapto's Shopify store, GA4 put paid campaigns at 50% of traffic; Sealmetrics measured 62%.",
  },
  {
    question: "Does cookieless analytics settle the GDPR question?",
    answer:
      "No. GDPR regulates processing of personal data, and a cookieless session identifier is still pseudonymised personal data while it exists; Sealmetrics processes it under legitimate interest. Compliance is a property of the deployment — its configuration, its purposes and your national authority's rules — and attribution with order values is a separate purpose to assess on its own. A DPO should review it against the specific implementation; Sealmetrics includes a DPA in every plan.",
  },
  {
    question: "Can I use cookieless analytics alongside advertising pixels?",
    answer:
      "Yes. Advertising pixels (Meta, TikTok, Google Ads remarketing) require consent because they use personal data for ad personalisation, and they stay gated by your CMP. Sealmetrics does not send conversions to ad platforms, so it sits beside them as a separate, aggregate measurement layer.",
  },
];

export default function Page() {
  const dates = postDates("cookieless-analytics-for-dtc");

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/blog" }, { label: "Cookieless Analytics for DTC" }]} />
      <JsonLd
        data={articleSchema({
          headline: "Cookieless Analytics for DTC — 2026 Guide",
          description: "Cookieless analytics measures DTC traffic in aggregate at channel level, with no cookies and nothing stored on the device.",
          ...dates,
          url: "/blog/cookieless-analytics-for-dtc",
          category: "eCommerce",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Cookieless Analytics for DTC", url: "/blog/cookieless-analytics-for-dtc" }])} />
      <JsonLd data={faqPageSchema(faqs, "/blog/cookieless-analytics-for-dtc")} />
      <JsonLd data={speakableWebPageSchema({ url: "/blog/cookieless-analytics-for-dtc", name: "How DTC Brands Measure Paid-Media Revenue Without Cookies", selectors: [".key-takeaways"] })} />

      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              DTC
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              How DTC Brands Measure Paid-Media Revenue Without Cookies
            </h1>
            <PostByline
              {...dates}
              readTime="7 min read"
              authorName="Rafa Jiménez"
              authorUrl="/authors/rafa-jimenez"
            />
          </header>

          <div className="key-takeaways mb-12 p-6 bg-paper-white border border-warm-100 rounded-box">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Key Takeaways</h2>
            <ul className="space-y-2 text-[0.9rem] leading-[1.7] text-text-secondary list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary">
              <li>Cookieless analytics = no cookies, no localStorage, nothing stored on the device, no persistent identifier, no cross-site tracking. Whether consent is required is a legal conclusion on top of that, and it depends on your authority and on what you measure.</li>
              <li>For DTC brands, consent-gated tools miss part of the channel picture in Europe — on Incapto&apos;s Shopify store, GA4 did not record 29% of visits.</li>
              <li>It works alongside advertising pixels (Meta, Google Ads), which stay consent-gated.</li>
              <li>Totals can be checked against the backend: in Incapto&apos;s 48-day parallel run on Shopify, Sealmetrics recorded 96% of real orders and 97% of revenue.</li>
              <li>Revenue attribution is a separate purpose from audience measurement; have your DPO assess the deployment with the DPA.</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>
              For European DTC brands, the measurement problem is specific: paid media is the growth engine, and paid-media ROAS is measured against conversions the system actually observes. Visitors who reject the cookie banner never become observable to consent-gated analytics, and the ones who accept are partly lost again to ad blockers and ITP. The loss is not even: on <Link href="/case-studies/incapto" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">Incapto&apos;s Shopify store</Link>, Sealmetrics recorded 37–52% more paid-campaign traffic than GA4, against 11% more direct traffic.
            </p>
            <p>
              The fix is often described as an exemption from consent. It is better read as a design goal than as a guarantee: an architecture where nothing is stored on the device, no persistent identifier exists and the data serves only the site&apos;s own audience statistics — the conditions regulators such as the CNIL and the AEPD set for exempting audience measurement. Whether a given deployment meets them depends on the authority and on what is measured; revenue attribution, for example, is a separate purpose. The country-by-country authority guidance lives on the <Link href="/cookieless-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">analytics and consent guide</Link>; the architecture sits on <Link href="/cookieless-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">cookieless analytics</Link>.
            </p>

            <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
              Aggregate, not anonymous
            </h2>
            <p>
              This is the part most marketers get wrong, in both directions. Sealmetrics does not build visitor profiles: there is no cookie, no localStorage key and no identifier that persists across days. Within a visit, hits are grouped by a session identifier computed from browser properties. No persistent identifier is stored: the device hash computed in the browser is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days. But while it exists, that identifier is pseudonymised data, not anonymous. Pageviews are counted. Conversions are counted. Channel metadata (referrer, UTM, landing page) is logged against each event. That is the entire data model.
            </p>
            <p>
              The implication matters: with this model, you will never see a report that says &ldquo;this customer visited three times before buying.&rdquo; The system does not know. It knows: &ldquo;Channel A drove X visits, Y conversions, €Z revenue this week.&rdquo; That is what rolls up to a CFO.
            </p>

            <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
              Cookieless is a fact; consent is a legal question
            </h2>
            <p>
              The terms are often used together but they are not the same kind of statement. Cookieless means no cookies are used. What regulators look at for the audience-measurement exemption from the <Link href="/glossary/eprivacy-directive" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">ePrivacy storage-and-access rule</Link> is broader: whether anything is stored on or read from the device, whether an identifier persists, and whether the data is used beyond the site&apos;s own audience statistics.
            </p>
            <p>
              Some &ldquo;cookieless&rdquo; analytics tools still use localStorage or a persistent device fingerprint that recognises visitors over time, and clearly need consent. Storing nothing on the device and keeping no persistent identifier narrows the question but does not close it: reading browser properties to compute even a short-lived identifier is an access to the device under ePrivacy, so the exemption has to cover it, and authorities read it differently — in Germany it is an open question. Whether consent is required depends on your authority and on what you measure; see <Link href="/gdpr-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GDPR analytics</Link>.
            </p>

            <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
              What cookieless analytics looks like in a DTC stack
            </h2>
            <p>
              A typical European DTC stack running cookieless analytics:
            </p>
            <ul className="space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary">
              <li><strong>Shopify (or WooCommerce/Magento) + cookieless analytics.</strong> Analytics counts events in aggregate, with no cookies and nothing stored on the device. Where it sits relative to the banner is a decision for your DPO.</li>
              <li><strong>Meta pixel + Google Ads pixel behind the banner.</strong> These still require consent because they use personal data for ad personalisation. Sealmetrics does not send conversions to ad platforms, so bidding keeps running on the pixels.</li>
              <li><strong>Email platform or CRM.</strong> Runs on explicit list opt-in; any onsite tracking it adds has its own consent requirement.</li>
              <li><strong>BigQuery for aggregate marketing-mix modelling.</strong> Fed with channel totals by the BigQuery connector, included on every plan, the free Agentic tier among them.</li>
            </ul>
            <p>
              The net effect at Incapto: paid campaigns were 50% of traffic in GA4 and 62% in Sealmetrics — the kind of difference that decides whether a paid-media budget is signed off or defended.
            </p>

            <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
              What the compliance review looks like
            </h2>
            <p>
              A typical DPO review of a cookieless analytics implementation checks:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Does the tool store anything on the device? (Must be no.)</li>
              <li>What does the tool read from the device, and why? (Sealmetrics reads standard browser properties to compute the session identifier. Under ePrivacy that read is an access to the device, so ask how the exemption covers it in your country.)</li>
              <li>Does the tool store IP addresses, device IDs or any identifier that links pageviews across sessions? (Must be no. A short-lived, in-memory session marker that expires after inactivity is a different thing — ask how it is derived and how long it lives.)</li>
              <li>What is the data used for? (Audience statistics and revenue attribution are separate purposes; assess each one.)</li>
              <li>Where is data processed and stored? (Should be EU for European DTC brands.)</li>
              <li>Is there a DPA signed with the vendor? (Should be yes — Sealmetrics ships one by default.)</li>
              <li>Is security documentation published (a DPA and a security overview), with more available on request? (Should be yes for enterprise procurement.)</li>
            </ol>

            <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
              What cookieless analytics does not fix
            </h2>
            <p>
              Cookieless analytics is a marketing-site measurement layer. It does not replace:
            </p>
            <ul className="space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary">
              <li><strong>Advertising pixels</strong> — still required for Meta, TikTok, Google Ads optimisation. Still consent-gated.</li>
              <li><strong>CRM and email tracking</strong> — separate consent surface (explicit list opt-in, authenticated).</li>
              <li><strong>Customer data platforms (CDPs)</strong> — for authenticated users, different compliance basis and a different data model.</li>
            </ul>
            <p>
              Think of cookieless analytics as replacing GA4 for aggregate top-of-funnel channel attribution, not as replacing the rest of the MarTech stack.
            </p>

          </div>

          <CommercialModule
            hook="See your DTC channels in aggregate, without cookies: run Sealmetrics in parallel with GA4 and compare paid-campaign totals."
          />

          <RelatedReading currentSlug="cookieless-analytics-for-dtc" />

          <section className="mt-16 pt-10 border-t border-warm-100">
            <h2 className="text-[0.75rem] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-5">
              Go deeper
            </h2>
            <ul className="space-y-4">
              <li>
                <Link href="/blog/cookieless-analytics-for-ecommerce" className="text-[0.95rem] text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">Cookieless Analytics for eCommerce</Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">The full eCommerce guide with Shopify integration detail.</p>
              </li>
              <li>
                <Link href="/glossary/gdpr-analytics-compliance" className="text-[0.95rem] text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GDPR analytics compliance — definition</Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">What GDPR actually requires of web analytics.</p>
              </li>
              <li>
                <Link href="/for/ecommerce" className="text-[0.95rem] text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">Sealmetrics for eCommerce</Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">Vertical page with DTC-specific pains and outcomes.</p>
              </li>
            </ul>
          </section>

          <FaqSection items={faqs} heading="Questions DTC teams ask" />
        </div>
      </article>
    </V5Page>
  );
}
