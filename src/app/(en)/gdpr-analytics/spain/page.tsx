import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import {
  articleSchema,
  breadcrumbSchema,
  speakableWebPageSchema,
} from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const DATE_PUBLISHED = "2026-05-29";
const DATE_MODIFIED = "2026-05-29";

export const metadata: Metadata = {
  title: "GDPR analytics in Spain — AEPD cookies guide explained",
  description:
    "How the AEPD 2024 cookies guide and LSSI-CE Art. 22.2 apply to analytics in Spain, the conditions for audience measurement, and the Digital Omnibus.",
  openGraph: {
    title: "GDPR analytics in Spain — AEPD cookies guide explained",
    description:
      "AEPD 2024 cookies guide, LSSI-CE Art. 22.2, and the conditions under which audience measurement can be exempt from consent.",
    type: "article",
    images: [ogImage("/gdpr-analytics/spain/")],
    url: "https://sealmetrics.com/gdpr-analytics/spain/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "GDPR analytics in Spain — AEPD cookies guide explained",
    description: "AEPD 2024 cookies guide, LSSI-CE Art. 22.2, and the conditions under which audience measurement can be exempt from consent.",
    images: [ogImage("/gdpr-analytics/spain/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/gdpr-analytics/spain/",
    languages: getAlternates("/gdpr-analytics/spain"),
  },
};

const criteria = [
  {
    n: "01",
    title: "Aggregate, cookieless measurement",
    requirement: "AEPD 2024 cookies guide: tools used only for anonymous audience measurement, with no cross-site tracking, do not require consent.",
    us: "Aggregate channel and conversion counts only. No persistent identifier per visitor, no profile, no cross-site behaviour tracked.",
  },
  {
    n: "02",
    title: "Nothing that identifies a person directly",
    requirement: "AEPD aligns with the EDPB Opinion 5/2019: if the processing does not relate to an identified or identifiable person, GDPR material scope does not apply.",
    us: "No IP address stored: to filter bots we check it in flight against a public list of automated-traffic IPs, and don't keep it. No User-Agent fingerprint stored. No persistent identifier: the session identifier is re-keyed daily, so no persistent identifier is stored. The events are channel-level aggregates from the moment they hit the server. The session identifier is a pseudonym processed under legitimate interest.",
  },
  {
    n: "03",
    title: "First-party context only",
    requirement: "LSSI-CE Art. 22.2 governs cookie use. Anonymous measurement that stays first-party and does not enable cross-site tracking falls outside the consent requirement.",
    us: "Pixel runs on a CNAME under the customer's own domain. First-party server-side. No third-party identifier, no cross-site data path.",
  },
  {
    n: "04",
    title: "EU residency",
    requirement: "Spanish authorities emphasise EU-only processing to keep Schrems II transfer concerns out of the analysis.",
    us: "Visitor data is hosted and processed in the EU. No third-country transfer of visitor data occurs.",
  },
];

const faqs = [
  {
    q: "Does the AEPD exemption mean no cookie banner at all?",
    a: "When its conditions are met, the exemption covers the audience-measurement layer only. The conditions: aggregate, anonymous, no cross-site tracking, no personal data. Other tools on your site (Google Ads pixels, Meta pixels, A/B testing platforms that set cookies) still require consent. Many Spanish eCommerce teams reduce the banner scope to those specific tools instead of running a catch-all banner.",
  },
  {
    q: "What does the LSSI-CE say about cookies?",
    a: "Article 22.2 of the Ley de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE, 2002 with later amendments) is the Spanish implementation of ePrivacy Art. 5(3). It requires informed consent before storing or accessing information on the user's terminal device. The AEPD has issued guidance (most recently the 2024 cookies guide) describing when the exemption applies — and aggregate audience measurement is explicitly included.",
  },
  {
    q: "Would the proposed Digital Omnibus change the AEPD position?",
    a: "Nothing has changed yet: COM(2025) 837 is a Commission proposal of 19 November 2025, still in the ordinary legislative procedure, with adoption realistically 2027–2028. As drafted it would exempt first-party, aggregated audience measurement for the controller's own use across the EU under a new GDPR Article 88a, which sits alongside the AEPD position rather than displacing it. Until a text is adopted, LSSI-CE Art. 22.2 and the AEPD 2024 guide are what apply in Spain.",
  },
  {
    q: "Is Sealmetrics suitable for Spanish public-sector sites?",
    a: "It can be. Public-sector procurement in Spain typically requires processing with no US transfer, a signed DPA under GDPR Art. 28, and either explicit consent or an exemption. Sealmetrics provides visitor data hosted and processed in the EU and a pre-filled DPA. Whether the LSSI-CE 22.2 exemption applies depends on your deployment and on what you measure, and is for your DPO to assess.",
  },
  {
    q: "What does the privacy policy still need to say?",
    a: "The privacy policy must mention the analytics tool, its purpose, the data categories processed (channel-level aggregates), the retention period, and the lawful basis (Art. 6(1)(f) legitimate interest and, where it applies, the LSSI-CE 22.2 exemption). The transparency obligation under GDPR Art. 13/14 applies regardless of whether consent is collected. We publish a privacy policy template you can adapt.",
  },
  {
    q: "Does the AEPD position align with the CNIL?",
    a: "Yes, on the exemption itself. Both authorities accept anonymous aggregate audience measurement without consent provided the architecture meets specific conditions. The AEPD guide is less prescriptive than the CNIL's 14-point self-assessment but converges on the same outcome: no identifier on the device, no cross-site tracking, no personal data, EU residency.",
  },
];

export default function GdprAnalyticsSpainPage() {
  return (
    <V5Page>
      <Breadcrumbs width={1100} items={[{ label: "GDPR analytics", href: "/gdpr-analytics" }, { label: "Spain" }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "GDPR analytics", url: "/gdpr-analytics" },
          { name: "Spain", url: "/gdpr-analytics/spain" },
        ])}
      />
      <JsonLd
        data={speakableWebPageSchema({
          url: "/gdpr-analytics/spain",
          name: "GDPR analytics in Spain — AEPD cookies guide explained",
        })}
      />
      <JsonLd
        data={articleSchema({
          headline:
            "GDPR analytics in Spain — the AEPD 2024 cookies guide and the LSSI-CE Art. 22.2 exemption",
          description:
            "How the AEPD 2024 guide and LSSI-CE Art. 22.2 apply to analytics in Spain. The conditions for audience measurement, public-sector posture, and the Digital Omnibus proposal.",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          url: "/gdpr-analytics/spain",
          category: "Compliance",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />

      <section className="relative overflow-hidden bg-paper pt-28 md:pt-32 pb-12">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>
            Country — Spain · AEPD
          </span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            Analytics in Spain.{" "}
            <em className="italic-accent">
              The AEPD guide, explained.
            </em>
          </h1>
          <p className="text-muted-light mt-8 mx-auto max-w-[64ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            The AEPD 2024 cookies guide carves out anonymous audience
            measurement from the consent obligation. This is what the
            carve-out requires, how it aligns with the CNIL and DSK
            positions, and what the Digital Omnibus proposal would change.
          </p>
        </div>
      </section>

      <TldrBlock
        answer={
          <>
            Spanish cookie law sits on top of LSSI-CE Art. 22.2 (the
            domestic implementation of ePrivacy Art. 5(3)) and is
            interpreted by the AEPD&rsquo;s 2024 cookies guide. The
            AEPD explicitly excludes anonymous aggregate audience
            measurement from the consent requirement provided four
            conditions hold: aggregate-only reporting, no personal
            data, first-party context with no cross-site tracking,
            and EU residency. Sealmetrics is designed around these
            conditions — the same architectural pattern we assess
            against the CNIL criteria in France. According to our self-assessment, Sealmetrics&apos; audience measurement meets the CNIL criteria and is designed to need no cookie banner when correctly configured; the exemption depends on the configuration and on each authority. Attribution features are assessed separately. Not a certification. In Germany the DSK does not
            extend the exemption to audience measurement.
          </>
        }
        bullets={[
          <><strong>AEPD 2024 cookies guide</strong> — explicit carve-out for anonymous aggregate measurement.</>,
          <><strong>LSSI-CE Art. 22.2</strong> — the Spanish ePrivacy implementation, in force since 2009.</>,
          <><strong>Public-sector procurement</strong> — visitor data hosted and processed in the EU, signed DPA.</>,
          <><strong>~50% rejection rate</strong> on standard banners — average for Spanish B2C eCommerce.</>,
        ]}
      />

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <h2 className="h-section">The 4 conditions of the AEPD exemption</h2>
          <p className="mt-6 text-body leading-[1.75] text-muted-light">
            The AEPD guide is less prescriptive than the CNIL&rsquo;s
            14-point self-assessment, but the substantive conditions
            converge. Four architectural requirements:
          </p>

          <div className="mt-10 space-y-7">
            {criteria.map((c) => (
              <div key={c.n} className="border border-line-light rounded-card p-6 bg-paper-white">
                <div className="flex items-baseline gap-4 mb-3">
                  <span className="font-mono text-small font-semibold text-brand">{c.n}</span>
                  <h3 className="text-body font-semibold text-ink">{c.title}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  <div>
                    <span className="font-mono text-label uppercase tracking-[0.12em] text-muted-light font-semibold">Spanish requirement</span>
                    <p className="mt-2 text-small leading-[1.65] text-muted-light">{c.requirement}</p>
                  </div>
                  <div>
                    <span className="font-mono text-label uppercase tracking-[0.12em] text-brand font-semibold">Sealmetrics</span>
                    <p className="mt-2 text-small leading-[1.65] text-ink">{c.us}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <h2 className="h-section">Public-sector and regulated industries</h2>
          <p className="mt-6 text-body leading-[1.75] text-muted-light">
            Spanish public-sector procurement (administraciones
            públicas, universities, hospitals, regional governments)
            applies stricter rules than commercial eCommerce. What
            Sealmetrics brings to that review:
          </p>

          <ul className="mt-8 space-y-3 text-body leading-[1.7] text-muted-light list-none pl-0">
            {[
              "Analytics data hosted and processed only in the EU; the only US sub-processor, Resend, sends account emails under SCCs + DPF.",
              "Signed DPA under GDPR Art. 28, available pre-filled for counter-signature.",
              "DPA and Security Overview published; further documentation on request.",
              "ENS / ISO posture documented (we are not currently ISO 27001 or SOC 2 certified — the roadmap and controls operated today are documented in full).",
              "Lawful basis under Art. 6(1)(f) legitimate interest for the pseudonymised session identifier; whether the LSSI-CE 22.2 exemption applies is assessed for each deployment.",
            ].map((s) => (
              <li key={s} className="flex gap-3">
                <span className="text-brand" aria-hidden>—</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <h2 className="h-section">Spanish primary sources</h2>
          <ul className="mt-8 space-y-3 text-small leading-[1.7] text-muted-light list-none pl-0">
            <li className="flex gap-3">
              <span className="text-brand" aria-hidden>—</span>
              <a href="https://www.aepd.es/guias/guia-cookies.pdf" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-1 underline-offset-2">
                AEPD — Guía sobre el uso de cookies (2024, PDF, Spanish)
              </a>
            </li>
            <li className="flex gap-3">
              <span className="text-brand" aria-hidden>—</span>
              <a href="https://www.boe.es/eli/es/l/2002/07/11/34/con" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-1 underline-offset-2">
                LSSI-CE — Ley 34/2002 (BOE, official Spanish text)
              </a>
            </li>
            <li className="flex gap-3">
              <span className="text-brand" aria-hidden>—</span>
              <a href="https://www.aepd.es/en" target="_blank" rel="noopener noreferrer" className="text-brand underline decoration-1 underline-offset-2">
                AEPD — Spanish Data Protection Agency (English)
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <h2 className="h-section text-center">Common DPO questions</h2>
          <dl className="mt-12 divide-y divide-line-light border-y border-line-light">
            {faqs.map((f) => (
              <div key={f.q} className="py-7">
                <dt className="text-body font-semibold text-ink mb-3">{f.q}</dt>
                <dd data-speakable className="faq-answer text-small leading-[1.7] text-muted-light max-w-[68ch]">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <h2 className="h-section text-center">Related reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            <Link href="/cookieless-analytics" className="group block border border-line-light rounded-card p-7 bg-paper-white no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
              <span className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-brand">Pillar</span>
              <h3 className="mt-3 text-body font-semibold tracking-[-0.01em] text-ink leading-[1.3] group-hover:text-acid-ink transition-colors">Cookieless analytics</h3>
              <p className="mt-3 text-small leading-[1.6] text-muted-light">
                The full legal framework — GDPR + ePrivacy + 6 EU authorities aligned.
              </p>
            </Link>
            <Link href="/gdpr-analytics/france" className="group block border border-line-light rounded-card p-7 bg-paper-white no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
              <span className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-brand">Country</span>
              <h3 className="mt-3 text-body font-semibold tracking-[-0.01em] text-ink leading-[1.3] group-hover:text-acid-ink transition-colors">France — CNIL exemption</h3>
              <p className="mt-3 text-small leading-[1.6] text-muted-light">
                The 5 CNIL criteria and the 14-point self-assessment.
              </p>
            </Link>
            <Link href="/gdpr-analytics/germany" className="group block border border-line-light rounded-card p-7 bg-paper-white no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
              <span className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-brand">Country</span>
              <h3 className="mt-3 text-body font-semibold tracking-[-0.01em] text-ink leading-[1.3] group-hover:text-acid-ink transition-colors">Germany — §25 TDDDG</h3>
              <p className="mt-3 text-small leading-[1.6] text-muted-light">
                The DSK orientation paper and why the question is not settled.
              </p>
            </Link>
            <Link href="/reg-gap-analysis" className="group block border border-line-light rounded-card p-7 bg-paper-white no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
              <span className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-brand">Tool</span>
              <h3 className="mt-3 text-body font-semibold tracking-[-0.01em] text-ink leading-[1.3] group-hover:text-acid-ink transition-colors">Regulatory gap analysis</h3>
              <p className="mt-3 text-small leading-[1.6] text-muted-light">
                Audit your stack requirement by requirement — and see where it falls out of compliance.
              </p>
            </Link>
            <Link href="/blog/gdpr-analytics-spain-faq" className="group block border border-line-light rounded-card p-7 bg-paper-white no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
              <span className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-brand">Blog</span>
              <h3 className="mt-3 text-body font-semibold tracking-[-0.01em] text-ink leading-[1.3] group-hover:text-acid-ink transition-colors">Spain FAQ — 7 direct answers</h3>
              <p className="mt-3 text-small leading-[1.6] text-muted-light">
                Banner necessity, GA4 legality, LSSI fines — the questions online stores ask, also in Spanish.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="en"
        titleEn={<>One <em className="italic-accent">AEPD review</em>. Resuelta.</>}
        titleEs={<>Una <em className="italic-accent">revisión AEPD</em>. Resuelta.</>}
        ledeEn="Your DPO can check the AEPD conditions before anything is installed. The DPA is included and analytics data is hosted and processed in the EU. Create the account from your assistant when the review passes."
        ledeEs="Tu DPO puede revisar las condiciones de la AEPD antes de instalar nada. El DPA va incluido y los datos de analítica se alojan y tratan en la UE. Cuando la revisión salga bien, crea la cuenta desde tu asistente."
      />
    </V5Page>
  );
}
