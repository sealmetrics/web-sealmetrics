import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";

const faqs = [
  {
    question: "When was Sealmetrics founded?",
    answer: "Sealmetrics was founded in 2024 by Rafa Jiménez, after two decades working in European eCommerce analytics. The goal: give European teams a single, defensible source of truth for revenue decisions, designed for GDPR from the architecture up (self-assessed).",
  },
  {
    question: "Where is Sealmetrics based?",
    answer: "Sealmetrics is headquartered in Spain (EU). Analytics data is hosted and processed in the EU. The team is distributed across Spain and the broader EU.",
  },
  {
    question: "Who are Sealmetrics customers?",
    answer: "Sealmetrics serves European teams, mainly in eCommerce and hotels. Typical customers are revenue-driven teams with 10M€+ in online revenue who need measured data on the visits that consent banners hide from GA4: in our experience with clients, between 40% and 60% of traffic doesn't accept cookies. Where audience measurement needs no consent, Sealmetrics counts those visits too.",
  },
  {
    question: "Is Sealmetrics funded or bootstrapped?",
    answer: "Sealmetrics is an independent, founder-led European company.",
  },
];
import { getAlternates } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { LogosStrip } from "@/components/sections/v3/HomeV3";
import { WhatIsV3 } from "@/components/sections/v3/WhatIsV3";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "About Sealmetrics — Founder-led analytics for Europe",
  description: "Founded after 20+ years watching European eCommerce teams make decisions with data they couldn't trust. EU-founded, EU-hosted, founder-led.",
  openGraph: {
    title: "About Sealmetrics — Founder-led analytics for Europe",
    description: "Founded after 20+ years watching European eCommerce teams make decisions with data they couldn't trust. EU-founded, EU-hosted, founder-led.",
    type: "website",
    images: [ogImage("/about/")],
    url: "https://sealmetrics.com/about/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "About Sealmetrics — Founder-led analytics for Europe",
    description: "Founded after 20+ years watching European eCommerce teams make decisions with data they couldn't trust. EU-founded, EU-hosted, founder-led.",
    images: [ogImage("/about/")],
  },
  alternates: { canonical: "https://sealmetrics.com/about/", languages: getAlternates("/about") },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={1100} items={[{ label: "About" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "About", url: "/about" }])} />

      <section className="relative overflow-hidden bg-paper pt-28 md:pt-32 pb-16">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>About Sealmetrics</span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            Built so European teams <em>could trust their own data again.</em>
          </h1>
          <p className="text-muted-light mt-8 mx-auto max-w-[62ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            Sealmetrics is an EU-founded, EU-hosted analytics platform for eCommerce and hotel teams.
          </p>
        </div>
      </section>

      <LogosStrip />
      <WhatIsV3 locale="en" muted />

      <section className="bg-paper border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]">
          <span className="eyebrow mb-5" style={{ display: "inline-flex" }}>The founder</span>
          <h2 className="h-section mt-5" style={{ maxWidth: "22ch" }}>
            20 years watching teams decide with <em>data they didn't trust.</em>
          </h2>
          <div className="mt-10 space-y-6 text-body leading-[1.7] text-ink">
            <p>
              Rafa Jiménez spent two decades in European eCommerce — first as a digital marketer, then as an agency founder, then advising retail groups. Every meeting followed the same pattern: the GA4 number, the pixel number, the CRM number. All different. All defended. None trusted.
            </p>
            <p>
              The problem was never the analysts. It was the architecture. Every tool optimised for its own reporting. Consent rejection hid a large share of traffic: in our experience with clients, between 40% and 60% of it doesn&apos;t accept cookies. Sub-processor chains stretched across three continents. Teams spent more time reconciling numbers than acting on them.
            </p>
            <p>
              Sealmetrics was built for the boardroom. A neutral layer brand, finance and agencies can all sign against. Hosted in the EU. Zero cookies. Nothing that identifies a person directly. Measured, not modeled. Built by a team that had lived through the problem for two decades — and decided to stop patching it.
            </p>
          </div>

          <div className="mt-10 p-8 bg-paper-white border border-line-light rounded-card flex gap-5 items-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-ink text-h3 shrink-0"
              style={{ background: "var(--color-acid)", letterSpacing: "-0.02em" }}
            >
              RJ
            </div>
            <div>
              <div className="text-body font-semibold text-ink">Rafa Jiménez</div>
              <div className="text-small text-muted-light">Founder & CEO · Sealmetrics</div>
              <div className="mt-2 flex gap-4 text-small">
                <a href="https://www.linkedin.com/in/rafajimenez/" className="text-brand hover:underline">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-12">
            <div>
              <span className="eyebrow mb-5">The numbers</span>
              <h2 className="h-section mt-5">What we've <em>proved so far.</em></h2>
            </div>
            <p className="text-body leading-[1.55] text-muted-light max-w-[54ch]">
              Not projections, not aspirations.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { n: "2024", l: "Founded" },
              { n: "EU", l: "Analytics hosted only in the EU" },
              { n: "99.9%", l: "Uptime SLA on paid plans" },
            ].map((s) => (
              <div key={s.l} className="bg-paper-white border border-line-light rounded-card p-6">
                <div className="font-semibold text-ink tracking-[-0.025em] leading-none tabular-nums" style={{ fontSize: "var(--text-h1)" }}>
                  {s.n}
                </div>
                <div className="font-mono text-label font-semibold uppercase tracking-[0.1em] text-muted-light mt-3">{s.l}</div>
              </div>
            ))}
          </div>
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
