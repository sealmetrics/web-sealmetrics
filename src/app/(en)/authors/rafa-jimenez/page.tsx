import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, personSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Rafa Jiménez — Founder & CEO of Sealmetrics",
  description:
    "20+ years in European eCommerce analytics. Founder of Sealmetrics, digital marketer, agency founder and analytics architect.",
  alternates: {
    canonical: "https://sealmetrics.com/authors/rafa-jimenez/",
    languages: getAlternates("/authors/rafa-jimenez"),
  },
  openGraph: {
    title: "Rafa Jiménez — Founder & CEO of Sealmetrics",
    description:
      "20+ years in European eCommerce analytics. Founder of Sealmetrics.",
    type: "profile",
    images: [ogImage("/authors/rafa-jimenez/")],
    url: "https://sealmetrics.com/authors/rafa-jimenez/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Rafa Jiménez — Founder & CEO of Sealmetrics",
    description: "20+ years in European eCommerce analytics. Founder of Sealmetrics.",
    images: [ogImage("/authors/rafa-jimenez/")],
  },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={1000} items={[{ label: "Authors" }, { label: "Rafa Jiménez" }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Rafa Jiménez", url: "/authors/rafa-jimenez" },
        ])}
      />
      <JsonLd
        data={personSchema({
          name: "Rafa Jiménez",
          jobTitle: "Founder & CEO, Sealmetrics",
          description:
            "20+ years in European eCommerce analytics. Founder of Sealmetrics, a cookieless, first-party analytics platform hosted in the EU. Former digital marketer, agency founder and advisor to European retail groups.",
          url: "/authors/rafa-jimenez",
          sameAs: [
            "https://www.linkedin.com/in/rafajimenez/",
            "https://sealmetrics.com/about",
          ],
          knowsAbout: [
            "Web Analytics",
            "Cookieless Tracking",
            "Revenue Attribution",
            "Cookieless Analytics",
            "eCommerce Analytics",
            "Privacy-First Analytics",
            "Digital Marketing",
            "European Data Protection Law",
            "MCP Protocol",
          ],
        })}
      />

      <section className="relative overflow-hidden bg-paper pt-28 md:pt-32 pb-16">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <span className="eyebrow mb-5" style={{ display: "inline-flex" }}>
            Author profile
          </span>
          <h1 className="h-display mt-5" style={{ maxWidth: "24ch" }}>
            Rafa Jiménez — <em>founder-led analytics for Europe.</em>
          </h1>
          <p className="text-muted-light mt-8 max-w-[68ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            Two decades in European eCommerce analytics. Founder &amp; CEO of Sealmetrics. Writes about privacy-first attribution, cookieless infrastructure and why reconciling three sets of numbers is not a job.
          </p>
        </div>
      </section>

      <TldrBlock
        answer={
          <>Rafa Jiménez is the founder and CEO of <strong>Sealmetrics</strong>, a European cookieless web analytics platform hosted in the EU. He spent 20+ years in European eCommerce — first as a digital marketer, then as an agency founder, then advising retail groups — before building Sealmetrics to solve the problem he kept seeing: teams making revenue decisions on data that GA4, the pixel and the CRM all reported differently.</>
        }
        bullets={[
          <>Founded Sealmetrics in 2024 to give European eCommerce teams a single, defensible source of truth.</>,
          <>Writes at the intersection of GDPR law, revenue attribution and analytics infrastructure.</>,
          <>Publishes educational content on the <Link href="/blog" className="text-brand hover:underline">Sealmetrics blog</Link> and <Link href="/glossary" className="text-brand hover:underline">glossary</Link>.</>,
        ]}
      />

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <span className="eyebrow mb-5" style={{ display: "inline-flex" }}>Background</span>
          <h2 className="h-section mt-5">20 years watching teams decide with <em>data they didn&apos;t trust.</em></h2>

          <div className="mt-10 space-y-6 text-body leading-[1.7] text-ink">
            <p>
              Rafa&apos;s first roles were in digital marketing for European DTC brands, running paid acquisition across Google, Meta and affiliates. Every month, the meetings followed the same pattern: the GA4 number, the pixel number, the CRM number — three sets of figures, all different, all defended, none reconciled.
            </p>
            <p>
              After founding an agency and advising retail groups, the pattern became impossible to ignore. The problem wasn&apos;t the analysts. It was the architecture. Every tool optimised for its own reporting. Consent rejection hid a large share of traffic: in our experience with clients, between 40% and 60% of it doesn&apos;t accept cookies. Sub-processor chains stretched across three continents. Teams spent more time reconciling numbers than acting on them.
            </p>
            <p>
              Sealmetrics was built to replace reconciliation with a single neutral layer — first-party, cookieless, EU-hosted. Privacy designed into the architecture, not bolted on afterwards.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <span className="eyebrow mb-5" style={{ display: "inline-flex" }}>Areas of expertise</span>
          <h2 className="h-section mt-5">What Rafa <em>writes and speaks about.</em></h2>
          <div className="grid md:grid-cols-2 gap-3 mt-10">
            {[
              { n: "Cookieless analytics", d: "First-party event counting on the server side — no cookies, no persistent identifiers, no per-user journeys." },
              { n: "Revenue attribution", d: "Cookieless last-click attribution — why modelled attribution breaks in Europe." },
              { n: "GDPR architecture", d: "How to design analytics that minimises personal data by architecture: no cookies, no persistent identifiers." },
              { n: "eCommerce analytics", d: "What European DTC and retail teams actually need from an analytics stack." },
              { n: "Schrems II & data residency", d: "Why EU-hosted matters and how sub-processor chains compromise compliance." },
              { n: "AI-native analytics", d: "MCP servers and LLM-ready data warehouses." },
            ].map((t) => (
              <article key={t.n} className="bg-paper-white border border-line-light rounded-card p-6">
                <h3 className="text-body font-semibold text-ink tracking-[-0.015em]">{t.n}</h3>
                <p className="text-small leading-[1.6] text-muted-light mt-2">{t.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <span className="eyebrow mb-5" style={{ display: "inline-flex" }}>Published on</span>
          <h2 className="h-section mt-5">Where to <em>read more.</em></h2>
          <ul className="mt-10 space-y-4 text-body text-ink">
            <li>
              — <Link href="/blog" className="text-brand hover:underline">Sealmetrics blog</Link> — essays on attribution, compliance and European analytics
            </li>
            <li>
              — <Link href="/glossary" className="text-brand hover:underline">Sealmetrics glossary</Link> — technical definitions curated for EU eCommerce teams
            </li>
            <li>
              — <Link href="/case-studies" className="text-brand hover:underline">Customer case studies</Link> — how teams replaced or complemented GA4 with measured, unmodelled data
            </li>
            <li>
              — <a href="https://www.linkedin.com/in/rafajimenez/" className="text-brand hover:underline">LinkedIn</a> — 20+ years of eCommerce analytics discussion
            </li>
          </ul>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="en"
        titleEn={<>Start on <em className="italic-accent">your own site.</em></>}
        titleEs={<>Empieza en <em className="italic-accent">tu propia web.</em></>}
        ledeEn="Connect Sealmetrics to your assistant and create the account there. No card; the first million human events are free, in total."
        ledeEs="Conecta Sealmetrics a tu asistente y crea la cuenta ahí mismo. Sin tarjeta; el primer millón de eventos humanos es gratis, en total."
      />
    </V5Page>
  );
}
