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
  title: "We Published Our CNIL Self-Assessment",
  description:
    "The French CNIL exempts some audience measurement from cookie banners. Our self-assessment sets Sealmetrics against its 14 technical criteria.",
  openGraph: {
    title: "We Published Our CNIL Self-Assessment",
    description:
      "Our self-assessment of Sealmetrics against the 14 CNIL criteria for audience measurement in France.",
    type: "article",
    url: "https://sealmetrics.com/blog/cnil-self-assessment-published/",
    siteName: "Sealmetrics",
    locale: "en_US",
    images: ["https://sealmetrics.com/og/blog/cnil-self-assessment-published.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "We Published Our CNIL Self-Assessment",
    description: "Our self-assessment of Sealmetrics against the 14 CNIL criteria for audience measurement in France.",
    images: ["https://sealmetrics.com/og/blog/cnil-self-assessment-published.png"],
  },
  alternates: {
    canonical: "https://sealmetrics.com/blog/cnil-self-assessment-published/",
  },
};

export default function CnilAssessmentPage() {
  const dates = postDates("cnil-self-assessment-published");

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/blog" }, { label: "CNIL Self-Assessment Published" }]} />
      <JsonLd data={articleSchema({ headline: "We Published Our CNIL Self-Assessment", description: "Our self-assessment of Sealmetrics against the 14 CNIL criteria for audience measurement.", ...dates, url: "/blog/cnil-self-assessment-published", category: "Regulation", author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" } })} />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "CNIL Self-Assessment Published", url: "/blog/cnil-self-assessment-published" }])} />
      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">

        <header className="mb-12">
          <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
            Regulation
          </span>
          <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
            We Published Our CNIL Self-Assessment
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
            <li>The French CNIL allows certain cookieless analytics tools to operate without consent banners if they meet 5 permitted objectives and 14 technical criteria.</li>
            <li>Our self-assessment sets Sealmetrics against each of the 14 criteria; on two it goes further than the guidance — it does not store IP addresses at all (CNIL only requires last-octet removal) and uses no cookies (CNIL permits up to 13 months).</li>
            <li>This is a self-assessment, not a CNIL certification — no supervisory authority certifies analytics tools — and it is publicly available.</li>
            <li>The regulatory trend across Europe (France, UK, EU Omnibus) is moving toward consent exemption for first-party, aggregated analytics.</li>
          </ul>
        </div>

        <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
          <p>
            If you operate a website in France, you know the challenge: the
            French data protection authority (<a href="https://www.cnil.fr/en/cookies-and-other-tracking-devices-cnil-publishes-new-guidelines" target="_blank" rel="noopener noreferrer">CNIL</a>) allows certain{" "}
            <Link href="/cookieless-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">cookieless</Link>{" "}
            audience
            measurement tools to operate without cookie banners — but only if
            they meet strict technical and operational criteria. Rather than
            simply claiming compliance, we published a comprehensive
            self-assessment. The broader legal framework for{" "}
            <Link href="/cookieless-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">audience measurement</Link>{" "}
            (with the equivalent guidance from DSK, AEPD, Garante, ICO and AP) lives on the pillar.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            What we did
          </h2>

          <p>
            The CNIL released an <a href="https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience" target="_blank" rel="noopener noreferrer">auto-evaluation tool</a> in July 2025 covering 5
            permitted objectives and 14 technical criteria. We documented how
            Sealmetrics addresses each requirement — covering data retention
            limits, cross-site tracking prevention, and every other criterion
            — without marketing language. Just technical documentation against
            regulatory requirements.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            The short version
          </h2>

          <p>
            We assessed Sealmetrics against all 14 technical criteria. On two
            of them it goes further than the guidance requires:
          </p>

          <div className="p-6 bg-paper-white border border-warm-100 rounded-box text-[0.9rem] my-6 space-y-3">
            <p>
              — CNIL requires last-octet IP removal.{" "}
              <span className="font-medium text-text-primary">
                We don&apos;t store IPs. To filter bots we check the IP in flight
                against a public list of automated-traffic IPs, and don&apos;t keep it.
              </span>
            </p>
            <p>
              — CNIL permits cookies with a 13-month maximum.{" "}
              <span className="font-medium text-text-primary">
                We use no cookies at all, and nothing is stored on the device.
              </span>
            </p>
          </div>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            What this means for you
          </h2>

          <p>
            If you operate a website targeting French users, read our
            self-assessment against your own deployment: whether consent is
            required depends on your authority and on what you measure; see{" "}
            <Link href="/gdpr-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GDPR analytics</Link>
            . Your privacy policy must still mention the analytics tool
            (transparency is required), and other tools on your site, such as
            GA4 or advertising pixels, still need consent.
          </p>

          <p>
            To be clear: this is a self-assessment, not a &ldquo;CNIL
            certification.&rdquo; No supervisory authority certifies analytics
            tools. What we have done is document, criterion by criterion, how
            Sealmetrics sets itself against the criteria of the exemption, so
            you and your DPO can check our reading.
          </p>

          <p>
            The approach mirrors what we did for{" "}
            <Link href="/glossary/gdpr-analytics-compliance" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GDPR</Link>{" "}
            documentation and the{" "}
            <Link
              href="/blog/uk-pecr-analytics-exemption"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              UK PECR exemption
            </Link>{" "}
            and aligns with the direction of the{" "}
            <Link
              href="/blog/eu-digital-omnibus-cookie-banners-analytics"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              EU Digital Omnibus
            </Link>
            . The regulatory trend is clear: first-party, aggregated
            analytics is moving toward consent exemption across Europe.{" "}
            <Link
              href="/how-it-works"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              Learn how cookieless analytics works
            </Link>
            .
          </p>
        </div>

        <CommercialModule
          hook="We published the CNIL self-assessment so you do not have to take the badge on faith. Walk through it criterion by criterion in a demo."
        />

        {/* Related */}
        <div className="mt-16 pt-10 border-t border-warm-100">
          <h3 className="font-serif text-[1.1rem] font-medium text-text-primary mb-4">
            Related articles
          </h3>
          <div className="space-y-3">
            <Link
              href="/blog/uk-pecr-analytics-exemption"
              className="block text-[0.9rem] text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              UK Analytics Exemption Is Now Live: Our PECR Self-Assessment
            </Link>
            <Link
              href="/blog/eu-digital-omnibus-marketer-guide-2026"
              className="block text-[0.9rem] text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              The EU Digital Omnibus Explained: What Every Marketer Needs to Know in 2026
            </Link>
          </div>
        </div>
      </div>
        <RelatedReading currentSlug="cnil-self-assessment-published" />
    </article>
    </V5Page>
  );
}
