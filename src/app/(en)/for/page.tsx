import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Sealmetrics for every team — Roles, industries, verticals",
  description: "Dedicated pages for CMOs, CTOs, DPOs and 9 industry verticals. Honest about who this fits, with concrete outcomes for each.",
  openGraph: {
    title: "Sealmetrics for every team",
    description: "Dedicated pages for each role and industry.",
    type: "website",
    images: [ogImage("/for/")],
    url: "https://sealmetrics.com/for/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics for every team",
    description: "Dedicated pages for each role and industry.",
    images: [ogImage("/for/")],
  },
  alternates: { canonical: "https://sealmetrics.com/for/", languages: getAlternates("/for") },
};

const roles = [
  { slug: "cmo", name: "CMOs", tagline: "Agree the total with finance, then argue the channel split." },
  { slug: "cto", name: "CTOs & engineering", tagline: "A 2.2 KB script, no device storage, and the data behind an API." },
  { slug: "dpo", name: "DPOs & legal", tagline: "The vendor review against the DPA: data, retention, sub-processors." },
];

const industries = [
  { slug: "ecommerce", name: "eCommerce", tagline: "Your store knows what sold. See which channels and products sold it." },
  { slug: "hotels", name: "Hotels & travel", tagline: "Palladium found 35% of GA4 bookings with no channel. See yours." },
  { slug: "saas", name: "SaaS", tagline: "Sign-ups and trials by channel, measured without cookies." },
  { slug: "multi-brand-retailers", name: "Multi-brand retailers", tagline: "Every brand measured on one method, so the group can compare them." },
  { slug: "agencies", name: "Agencies", tagline: "One measured layer the client owns and your whole team can work in." },
  { slug: "media", name: "Media & publishers", tagline: "Readers counted without cookies, from a subdomain of your own." },
  { slug: "finance", name: "Finance & banking", tagline: "Applications by channel, with the documents a vendor review asks for." },
  { slug: "healthcare", name: "Healthcare", tagline: "Appointment requests by channel, in aggregate, without cookies." },
  { slug: "education", name: "Education", tagline: "Enquiries and applications by channel, without persistent identifiers." },
];

export default function Page() {
  const allItems = [...roles, ...industries].map((i) => ({ name: i.name, url: `/for/${i.slug}` }));
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "For" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "For", url: "/for" }])} />
      <JsonLd data={itemListSchema({
        name: "Sealmetrics by role and industry",
        description: "Sealmetrics dedicated pages for CMOs, CTOs, DPOs and 9 industry verticals.",
        url: "/for",
        items: allItems,
      })} />

      <section className="relative overflow-hidden bg-paper pt-28 md:pt-32 pb-16">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>For every team</span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            Sealmetrics for <em>your team.</em>
          </h1>
          <p className="text-muted-light mt-8 mx-auto max-w-[62ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            Specific pages for each role and industry. Concrete pains, measurable outcomes, honest about when we're not the fit.
          </p>
        </div>
      </section>

      <section className="bg-paper border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className="font-mono text-label font-bold uppercase tracking-[0.12em] text-muted-light mb-6">By role</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {roles.map((r) => (
              <Link key={r.slug} href={`/for/${r.slug}`} className="group block bg-paper-white border border-line-light rounded-card p-6 no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
                <h3 className="text-lede font-semibold tracking-[-0.015em] text-ink mb-2 group-hover:text-acid-ink transition-colors">
                  For {r.name}
                </h3>
                <p className="text-small leading-[1.55] text-muted-light">{r.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className="font-mono text-label font-bold uppercase tracking-[0.12em] text-muted-light mb-6">By industry</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {industries.map((i) => (
              <Link key={i.slug} href={`/for/${i.slug}`} className="group block bg-paper-white border border-line-light rounded-card p-6 no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
                <h3 className="text-body font-semibold tracking-[-0.015em] text-ink mb-2 group-hover:text-acid-ink transition-colors">
                  For {i.name}
                </h3>
                <p className="text-small leading-[1.55] text-muted-light">{i.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="en"
        titleEn={<>Not sure which fits? <em className="italic-accent">Let&apos;s talk.</em></>}
        titleEs={<>¿No sabes cuál encaja? <em className="italic-accent">Hablemos.</em></>}
        ledeEn="Connect Sealmetrics to your assistant, create the account there and see the gap on your own site. No card; the first million human events are free, in total."
        ledeEs="Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y mira la brecha en tu propia web. Sin tarjeta; el primer millón de eventos humanos es gratis, en total."
      />
    </V5Page>
  );
}
