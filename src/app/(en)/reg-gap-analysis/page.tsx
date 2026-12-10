import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStrip } from "@/components/sections/v3/HomeV3";
import { FaqAccordionV3 } from "@/components/sections/v3/FaqAccordionV3";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Regulatory Gap Analysis for Web Analytics | GDPR",
  description:
    "A requirement-by-requirement gap analysis of web analytics under GDPR, ePrivacy, AEPD and UK PECR — where stacks fall out of compliance and how to fix it.",
  openGraph: {
    title: "Regulatory Gap Analysis for Web Analytics — GDPR, ePrivacy, AEPD",
    description:
      "Map your analytics stack against every requirement it has to meet, find the gaps, and see how a cookieless architecture addresses them.",
    type: "website",
    images: [ogImage("/reg-gap-analysis/")],
    url: "https://sealmetrics.com/reg-gap-analysis/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Regulatory Gap Analysis for Web Analytics",
    description: "Where your analytics stack falls out of compliance — requirement by requirement.",
    images: [ogImage("/reg-gap-analysis/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/reg-gap-analysis/",
    languages: getAlternates("/reg-gap-analysis"),
  },
  keywords: [
    "regulatory gap analysis analytics",
    "analytics compliance audit",
    "gdpr gap analysis",
    "eprivacy compliance analytics",
    "aepd analytics",
    "pecr analytics exemption",
    "gdpr compliant analytics",
    "analytics data protection assessment",
  ],
};

const requirements = [
  {
    reg: "ePrivacy · Art 5(3)",
    title: "Consent for device storage",
    demand: "Any non-essential cookie, localStorage entry or fingerprint needs prior consent before it is set.",
    gap: "GA4 and Adobe set cookies, so a consent banner is mandatory — and roughly a third of EU visitors decline it.",
    close: "No cookies, no localStorage — nothing is stored on the device. The session identifier is ephemeral and re-keyed daily, with no stored persistent identifier. The tracker still reads browser properties, so whether consent is required depends on your authority and on what you measure.",
  },
  {
    reg: "GDPR · Art 6",
    title: "Lawful basis for personal data",
    demand: "Processing an IP address or online identifier needs a valid lawful basis — consent or a defensible legitimate interest.",
    gap: "Cookie-based tools lean on consent that is often withheld, or a legitimate interest that regulators increasingly contest.",
    close: "Legitimate interest (Art. 6(1)(f)) for a session identifier that is re-keyed daily; it is pseudonymised, not anonymous.",
  },
  {
    reg: "GDPR · Art 5(1)(c)",
    title: "Data minimisation",
    demand: "Collect only the data necessary for the purpose — no more.",
    gap: "Client IDs, device graphs and behavioural profiles collect far more than measurement requires.",
    close: "Aggregate events only — the minimum needed to count what happened, with no persistent identifier.",
  },
  {
    reg: "GDPR · Chapter V",
    title: "International data transfers (Schrems II)",
    demand: "Personal data may not be transferred to a third country without adequate protection.",
    gap: "GA4 and Adobe are US processors; specific deployments were ruled unlawful by EU regulators over US transfers.",
    close: "Visitor data hosted and processed in the EU. No transfer of visitor data to the US.",
  },
  {
    reg: "GDPR · Art 15 & 17",
    title: "Data subject rights (access, erasure)",
    demand: "Individuals can request access to, and erasure of, their personal data.",
    gap: "Per-user analytics data creates a standing obligation to locate, disclose and delete it on request.",
    close: "No persistent identifier is stored and the daily key is destroyed, so after that day the stored data cannot normally be matched to a person's request (in Shopify stores the session value is also attached to the cart to attribute the order).",
  },
  {
    reg: "AEPD · cookie guidance",
    title: "Valid consent UX (Spain)",
    demand: "Rejecting must be as easy as accepting, with no cookie walls and granular, unbundled choices.",
    gap: "Dark-pattern banners that nudge acceptance are a frequent source of AEPD complaints and fines.",
    close: "Sealmetrics sets no cookies, so it adds no cookie category to your banner. Whether you need a banner at all depends on your other tools and on your authority.",
  },
  {
    reg: "GDPR · Art 28",
    title: "Processor terms & DPA",
    demand: "A data processing agreement must be in place with every processor handling personal data.",
    gap: "Analytics, tag managers and CMPs form a patchwork of processors, each needing its own signed DPA.",
    close: "One EU processor, one DPA included as standard — a materially smaller processor surface to govern.",
  },
  {
    reg: "UK · PECR / DUAA 2025",
    title: "Analytics consent exemption",
    demand: "Analytics can run without consent in the UK only if it meets the DUAA 2025 / PECR exemption criteria.",
    gap: "Cookie-based, cross-site or personal-data analytics does not qualify for the exemption.",
    close: "Cookieless, first-party, aggregate, no persistent identifier. Our PECR self-assessment sets out how it reads against the criteria (not a certification).",
  },
];

const scoreQuestions = [
  "Does your analytics set any cookie, or store anything on the visitor's device?",
  "Does your analytics reuse identifiers across sites or for advertising?",
  "Does your tool process IP addresses or persistent identifiers?",
  "Is your analytics data processed in the US, or by a US-headquartered company?",
  "Would fulfilling an erasure request for analytics data be difficult?",
  "Would your DPO struggle to name every processor that touches your analytics data?",
];

const faqs = [
  {
    q: "What is a regulatory gap analysis for web analytics?",
    a: "A regulatory gap analysis is a structured audit that maps your current analytics setup against every legal requirement it has to meet — under GDPR, the ePrivacy Directive, national guidance such as Spain's AEPD, and the UK's PECR/DUAA regime — and identifies each point where the setup falls short. For analytics specifically, the recurring gaps are: cookies that trigger consent under ePrivacy, personal data (IP, identifiers) that needs a lawful basis under GDPR, US data transfers that raise Schrems II problems, and consent-banner UX that regulators penalise. The output is a list of gaps and the change that closes each one.",
  },
  {
    q: "Which regulations should an analytics compliance audit cover?",
    a: "At minimum: the ePrivacy Directive (Article 5(3), the consent trigger for device storage); the GDPR (lawful basis, data minimisation, international transfers, and data-subject rights); national supervisory-authority guidance where you operate — for Spain, the AEPD's cookie guidance; and, for UK traffic, PECR as amended by the Data (Use and Access) Act 2025. Cookie-based analytics typically has to clear all of these; cookieless, first-party analytics with no persistent identifier has fewer of them to clear, though whether it needs consent still depends on the authority and on what it measures.",
  },
  {
    q: "Does GA4 pass a GDPR and ePrivacy gap analysis?",
    a: "Not without a consent banner. GA4 sets cookies (triggering ePrivacy Article 5(3)) and processes personal data such as IP-derived location and a client ID (engaging GDPR), and Google is a US company, which raised Schrems II transfer questions that led several EU regulators to rule specific GA deployments unlawful in 2022. Google has since added EU data options and Consent Mode, but the architecture remains cookie-based and consent-dependent — so in an EU gap analysis it shows open gaps on device storage, lawful basis, and transfers.",
  },
  {
    q: "How does Sealmetrics address the common analytics compliance gaps?",
    a: "Through how it is built. Sealmetrics is cookieless and stores nothing on the device, keeps no stored persistent identifier (the device hash is re-keyed daily on our servers with a key that is then destroyed; pseudonymised, not anonymous), reports only aggregate events, and hosts and processes visitor data in the EU. A DPA is included, and attribution is last-click. Whether consent is required depends on your authority and on what you measure; see /gdpr-analytics. Sealmetrics does not claim ISO 27001 or SOC 2 certification, and its GDPR position is a self-assessment, not a certification.",
  },
  {
    q: "Can analytics run without a consent banner after a gap analysis?",
    a: "Sometimes, and it depends on the authority. Several regulators exempt audience measurement under conditions: nothing stored on the visitor's device, what is read serves only the site's own audience statistics, no persistent identifier, aggregate output, and a lawful basis such as legitimate interest for any pseudonymised identifier. France's CNIL maintains such an exemption and the UK's DUAA 2025 introduced one under PECR, while Germany's DSK does not extend it to audience measurement. A gap analysis shows whether a tool meets those conditions; whether your deployment can drop the banner is for your DPO to conclude.",
  },
];

export default function RegGapAnalysisPage() {
  return (
    <V5Page>
      <Breadcrumbs width={1280} items={[{ label: "Regulatory Gap Analysis" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Regulatory Gap Analysis", url: "/reg-gap-analysis" }])} />
      <JsonLd data={faqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })), "/reg-gap-analysis")} />

      {/* HERO */}
      <section className="bg-paper border-b border-line-light">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] pt-20 pb-20 md:pt-28 pb-20">
          <div className="max-w-mid">
            <span className="eyebrow mb-6 block">Regulatory gap analysis</span>
            <h1
              className="font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              style={{ fontSize: "var(--text-close)" }}
            >
              Find where your analytics{" "}
              <em className="italic-accent">
                falls out of compliance.
              </em>
            </h1>
            <p className="mt-8 text-lede leading-[1.6] text-muted-light max-w-[68ch]">
              &ldquo;GDPR-compliant&rdquo; is a claim, not an audit. A gap analysis maps your analytics stack
              against every requirement it actually has to meet — ePrivacy, GDPR, the Spanish AEPD, UK PECR —
              and shows exactly where it falls short. Below is the framework, requirement by requirement, and
              how a cookieless architecture addresses each gap.
            </p>
            <div data-md="skip" className="mt-10 flex flex-col sm:flex-row gap-3 flex-wrap">
              <Link
                href="/audit"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
              >
                Get a free measurement audit →
              </Link>
              <Link
                href="/demo"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper-white"
              >
                Book a Demo
              </Link>
            </div>
            <p className="font-mono text-label text-muted-light uppercase tracking-[0.12em] mt-8">
              GDPR · ePrivacy · AEPD · UK PECR
            </p>
          </div>
        </div>
      </section>

      <TldrBlock
        answer={
          <>
            A regulatory gap analysis maps analytics against <strong>ePrivacy</strong>,{" "}
            <strong>GDPR</strong>, <strong>AEPD</strong> and <strong>UK PECR</strong> to find where it
            falls short. Cookie-based tools open gaps on device storage, lawful basis, transfers and
            data-subject rights. A <strong>cookieless architecture with no persistent identifier and visitor data hosted in the EU</strong>{" "}
            narrows them, and your DPO judges what remains.
          </>
        }
        bullets={[
          <>The recurring gaps: cookies (ePrivacy), personal data (GDPR), US transfers (Schrems II), banner UX (AEPD).</>,
          <>Cookieless + no persistent identifier + visitor data hosted in the EU narrows most of them; whether consent is still required depends on your authority.</>,
          <>Read the legal reasoning in our <Link href="/blog/gdpr-eprivacy-analytics-legal-assessment" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">GDPR &amp; ePrivacy legal assessment</Link>.</>,
        ]}
      />

      <LogosStrip />

      {/* REQUIREMENTS MATRIX */}
      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-16">
            <span className="eyebrow mb-5 block">The framework</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Eight requirements,{" "}
              <em className="italic-accent">
                one honest audit.
              </em>
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              For each requirement: what the law demands, where a typical GA4 or Adobe stack opens a gap,
              and how Sealmetrics addresses it. This is the compliance layer behind{" "}
              <Link href="/glossary/gdpr-analytics-compliance" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                GDPR compliance in analytics
              </Link>
              .
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {requirements.map((r) => (
              <div key={r.title} className="rounded-card border border-line-light bg-paper p-7">
                <span className="font-mono text-label uppercase tracking-[0.14em] font-semibold text-brand">
                  {r.reg}
                </span>
                <h3 className="mt-3 text-lede font-semibold text-ink leading-[1.2]">{r.title}</h3>
                <p className="mt-3 text-small leading-[1.6] text-muted-light">{r.demand}</p>
                <div className="mt-5 pt-5 border-t border-line-light space-y-3">
                  <div className="flex gap-3 text-small leading-[1.5]">
                    <span className="font-mono text-label uppercase tracking-[0.1em] font-semibold text-negative-light pt-0.5 w-[52px] shrink-0">
                      Gap
                    </span>
                    <span className="text-muted-light">{r.gap}</span>
                  </div>
                  <div className="flex gap-3 text-small leading-[1.5]">
                    <span className="font-mono text-label uppercase tracking-[0.1em] font-semibold text-brand pt-0.5 w-[52px] shrink-0">
                      Sealmetrics
                    </span>
                    <span className="text-ink font-medium">{r.close}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELF-ASSESSMENT */}
      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] grid md:grid-cols-[1fr_1.1fr] gap-16 items-start">
          <div>
            <span className="eyebrow mb-5 block">Score your stack</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              A two-minute self-assessment.
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Answer these six questions about your current analytics. Every <strong>&ldquo;yes&rdquo;</strong>{" "}
              is an open gap against one of the requirements above.
            </p>
            <div className="mt-8 rounded-card border border-line-light-2 bg-paper-white p-6">
              <p className="text-small leading-[1.6] text-muted-light">
                <strong className="text-ink">0 gaps</strong> — none of these six common gaps is open in your measurement.{" "}
                <br />
                <strong className="text-ink">1–2 gaps</strong> — configuration risk; worth a formal review.{" "}
                <br />
                <strong className="text-ink">3+ gaps</strong> — your analytics depends on cookies and on
                processors you do not fully control. Review it with your DPO before the next audit.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/audit"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
              >
                Get a free measurement audit →
              </Link>
            </div>
          </div>
          <ol className="space-y-4">
            {scoreQuestions.map((q, i) => (
              <li key={q} className="flex gap-4 rounded-card border border-line-light bg-paper-white p-5">
                <span className="font-mono text-small font-semibold text-brand pt-0.5 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-small leading-[1.5] text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONTEXT / LINKS */}
      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text">
            <span className="eyebrow mb-5 block">From analysis to evidence</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              A gap analysis is only useful if you can prove the close.
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Closing a gap on paper is one thing; producing the documentation a DPO or regulator will accept
              is another. We publish the evidence: the{" "}
              <Link href="/blog/cnil-self-assessment-published" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                CNIL self-assessment
              </Link>{" "}
              setting out how the architecture reads against France&apos;s technical criteria (not a certification), the{" "}
              <Link href="/security" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                security &amp; compliance
              </Link>{" "}
              posture (EU hosting in the EU, Schrems II, the published Security Overview), the DPA included as standard, and
              the underlying{" "}
              <Link href="/cookieless-analytics" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                cookieless architecture
              </Link>{" "}
              behind it.
            </p>
          </div>
        </div>
      </section>

      <FaqAccordionV3
        locale="en"
        items={faqs}
        titleEn={
          <>
            The <em>questions</em> a compliance review raises.
          </>
        }
        ledeEn="Honest answers about analytics gap analysis, which regulations to cover, and when analytics may run without a consent banner."
      />

      <FinalCtaSharedV3
        locale="en"
        titleEn={
          <>
            Stop assuming compliance.{" "}
            <em className="italic-accent">
              Analyse the gaps.
            </em>
          </>
        }
        titleEs={
          <>
            Deja de asumir que cumples.{" "}
            <em className="italic-accent">
              Analiza las brechas.
            </em>
          </>
        }
        ledeEn="Run Sealmetrics alongside your current analytics for 30 days. Compare the two side by side and see what each one records. If the gap isn't real, you owe us nothing."
        ledeEs="Corre Sealmetrics junto a tu analítica actual durante 30 días. Compáralas en paralelo y mira qué registra cada una. Si la brecha no es real, no nos debes nada."
        primaryTextEn="Get a free audit →"
        primaryTextEs="Consigue una auditoría gratis →"
      />
    </V5Page>
  );
}
