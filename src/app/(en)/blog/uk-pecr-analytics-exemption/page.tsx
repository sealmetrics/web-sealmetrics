import type { Metadata } from "next";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "UK Analytics Exemption — PECR Self-Assessment",
  description:
    "The DUAA 2025 exempts certain analytics from consent requirements in the UK. We published our self-assessment of Sealmetrics against its conditions.",
  openGraph: {
    title: "UK Analytics Exemption — PECR Self-Assessment",
    description:
      "The DUAA 2025 changes UK analytics consent requirements. Here is our self-assessment of Sealmetrics against it.",
    type: "article",
    url: "https://sealmetrics.com/blog/uk-pecr-analytics-exemption/",
    siteName: "Sealmetrics",
    locale: "en_US",
    images: ["https://sealmetrics.com/og/blog/uk-pecr-analytics-exemption.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "UK Analytics Exemption — PECR Self-Assessment",
    description: "The DUAA 2025 changes UK analytics consent requirements. Here is our self-assessment of Sealmetrics against it.",
    images: ["https://sealmetrics.com/og/blog/uk-pecr-analytics-exemption.png"],
  },
  alternates: {
    canonical: "https://sealmetrics.com/blog/uk-pecr-analytics-exemption/",
  },
};

export default function UkPecrPage() {
  const dates = postDates("uk-pecr-analytics-exemption");

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/blog" }, { label: "UK PECR Analytics Exemption" }]} />
      <JsonLd data={articleSchema({ headline: "UK Analytics Exemption — PECR Self-Assessment", description: "The DUAA 2025 exempts certain analytics from UK consent requirements.", ...dates, url: "/blog/uk-pecr-analytics-exemption", category: "Regulation", author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" } })} />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "UK PECR Analytics Exemption", url: "/blog/uk-pecr-analytics-exemption" }])} />
      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">

        <header className="mb-12">
          <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
            Regulation
          </span>
          <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
            UK Analytics Exemption — PECR Self-Assessment
          </h1>
          <PostByline
              {...dates}
              readTime="2 min read"
              authorName="Rafa Jiménez"
              authorUrl="/authors/rafa-jimenez"
            />
        </header>

        <div className="mb-12 p-6 bg-paper-white border border-warm-100 rounded-box">
          <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">
            Key Takeaways
          </h2>
          <ul className="space-y-2 text-[0.9rem] leading-[1.7] text-text-secondary list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary">
            <li>The UK Data Use and Access Act 2025 (effective February 5, 2026) creates a new analytics exemption under PECR — certain analytics no longer require consent.</li>
            <li>Four conditions must be met: sole purpose is aggregate statistics, users are informed, a free opt-out exists, and data is not used for advertising.</li>
            <li>We published a self-assessment of Sealmetrics against the four conditions. It is a self-assessment, not a certification: no supervisory authority certifies analytics tools.</li>
            <li>Penalties for non-compliance are up to 17.5 million pounds or 4% of worldwide turnover — documentation matters.</li>
          </ul>
        </div>

        <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
          <p>
            February 5, 2026 was a significant date for UK website operators.
            The <a href="https://www.legislation.gov.uk/ukpga/2025/25/contents" target="_blank" rel="noopener noreferrer">Data Use and Access Act 2025</a> came into effect, and with it, a
            new analytics exemption under <a href="https://www.legislation.gov.uk/uksi/2003/2426/contents" target="_blank" rel="noopener noreferrer">PECR</a> (Privacy and Electronic
            Communications Regulations).
          </p>

          <p>
            Previously, UK law required{" "}
            <Link href="/glossary/consent-management-platform" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">consent</Link>{" "}
            for virtually all cookies,
            with narrow exceptions for strictly necessary functionality.
            Analytics did not qualify. That meant every UK website needed a
            consent banner to run analytics — and every rejection meant lost
            data. The DUAA 2025 changes that; the broader framework, with the
            equivalent CNIL, DSK and AEPD guidance, sits on our{" "}
            <Link href="/cookieless-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">cookieless measurement</Link>{" "}
            pillar.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            What the DUAA 2025 changes
          </h2>

          <p>
            The new exemption allows analytics without consent, provided four
            conditions are met:
          </p>

          <div className="p-6 bg-paper-white border border-warm-100 rounded-box text-[0.9rem] my-6 space-y-3">
            <p>
              <span className="font-medium text-text-primary">1.</span> Sole
              purpose is generating aggregate statistics
            </p>
            <p>
              <span className="font-medium text-text-primary">2.</span> Users
              receive clear information about the analytics
            </p>
            <p>
              <span className="font-medium text-text-primary">3.</span> A
              simple, free opt-out mechanism exists
            </p>
            <p>
              <span className="font-medium text-text-primary">4.</span> Data
              is not used for advertising purposes
            </p>
          </div>

          <p>
            This aligns the UK approach with the French CNIL guidelines and
            the proposed EU-level regulations under the{" "}
            <Link
              href="/blog/eu-digital-omnibus-cookie-banners-analytics"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              Digital Omnibus
            </Link>
            .
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Our self-assessment
          </h2>

          <p>
            Rather than simply claiming compliance, we published a
            comprehensive self-assessment covering how Sealmetrics addresses
            each requirement:
          </p>

          <div className="p-6 bg-paper-white border border-warm-100 rounded-box text-[0.9rem] my-6 space-y-3">
            <p>
              — Architecture ensuring aggregate-only output
            </p>
            <p>
              — Privacy policy language templates for website operators
            </p>
            <p>
              — User opt-out mechanisms
            </p>
            <p>
              — Why advertising use is architecturally impossible
            </p>
          </div>

          <p>
            The penalties for getting this wrong are significant: up to
            &pound;17.5 million or 4% of worldwide turnover.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            What UK website operators should do
          </h2>

          <p>
            If you use Sealmetrics in the UK, the exemption depends on how you
            deploy it, not only on the tool. Four practical steps:
          </p>

          <div className="p-6 bg-paper-white border border-warm-100 rounded-box text-[0.9rem] my-6 space-y-3">
            <p>
              <span className="font-medium text-text-primary">1.</span>{" "}
              Check your own configuration and purposes against the four conditions
            </p>
            <p>
              <span className="font-medium text-text-primary">2.</span>{" "}
              Update your privacy policy to mention Sealmetrics
            </p>
            <p>
              <span className="font-medium text-text-primary">3.</span>{" "}
              Enable user blocking via browser settings or opt-out links
            </p>
            <p>
              <span className="font-medium text-text-primary">4.</span>{" "}
              Do not combine Sealmetrics data with advertising data
            </p>
          </div>

          <p>
            Cookie banners remain necessary if you use other tools that
            require consent (GA4, advertising pixels, etc.). For{" "}
            <Link href="/glossary/cookieless-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">cookieless analytics</Link>{" "}
            alone, whether consent is required depends on your authority and on
            what you measure; see{" "}
            <Link href="/gdpr-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GDPR analytics</Link>
            . Learn more about{" "}
            <Link
              href="/how-it-works"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              how it works
            </Link>
            .
          </p>
        </div>

        <CommercialModule
          hook="We published our self-assessment against the UK exemption above. Test it against your own PECR reading — with our team in the room."
        />

        {/* Related */}
        <div className="mt-16 pt-10 border-t border-warm-100">
          <h3 className="font-serif text-[1.1rem] font-medium text-text-primary mb-4">
            Related articles
          </h3>
          <div className="space-y-3">
            <Link
              href="/blog/cnil-self-assessment-published"
              className="block text-[0.9rem] text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              We Published Our CNIL Self-Assessment
            </Link>
            <Link
              href="/blog/eu-digital-omnibus-cookie-banners-analytics"
              className="block text-[0.9rem] text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              The EU Digital Omnibus: What It Means for Cookie Banners and Analytics
            </Link>
          </div>
        </div>
      </div>
        <RelatedReading currentSlug="uk-pecr-analytics-exemption" />
    </article>
    </V5Page>
  );
}
