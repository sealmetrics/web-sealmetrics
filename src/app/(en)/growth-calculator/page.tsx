import type { Metadata } from "next";
import { Calculator } from "./Calculator";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Growth Calculator — Sealmetrics",
  description: "How much revenue could you scale with measured data? Enter your numbers and see the growth potential your current analytics cannot show you.",
  openGraph: {
    title: "Growth Calculator — Sealmetrics",
    description: "How much revenue could you scale with measured data? Enter your numbers and see the growth potential your current analytics cannot show you.",
    type: "website",
    images: [ogImage("/growth-calculator/")],
    url: "https://sealmetrics.com/growth-calculator/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Growth Calculator — Sealmetrics",
    description: "How much revenue could you scale with measured data? Enter your numbers and see the growth potential your current analytics cannot show you.",
    images: [ogImage("/growth-calculator/")],
  },
  alternates: { canonical: "https://sealmetrics.com/growth-calculator/", languages: getAlternates("/growth-calculator") },
};

export default function Page() {
  return (
    <V5Page>
      <Breadcrumbs width={900} items={[{ label: "Growth Calculator" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Growth Calculator", url: "/growth-calculator" }])} />
      <JsonLd data={webApplicationSchema({ name: "Growth Calculator", description: "Estimate the revenue growth potential of switching to measured, unmodelled analytics.", url: "/growth-calculator" })} />

      <section className="relative overflow-hidden bg-paper-white pt-28 md:pt-32 pb-10">
        <div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))] text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>
            Growth calculator
          </span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            How much growth is <em>hiding</em> in your unmeasured traffic?
          </h1>
          <p className="text-ink-soft mt-8 mx-auto max-w-[58ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            Your analytics capture a fraction of real traffic. Enter your numbers and see where measured data tells you to scale.
          </p>
        </div>
      </section>

      <section className="pb-20 bg-paper-white">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <Calculator />
        </div>
      </section>

      <FinalCtaSharedV3
        locale="en"
        titleEn={<>See where <em className="not-italic font-medium text-acid">to scale next.</em></>}
        titleEs={<>Ve dónde <em className="not-italic font-medium text-acid">escalar ahora.</em></>}
        ledeEn="The projection is an estimate. Run Sealmetrics on your own traffic, next to your current analytics, to check it. No card; the first million human events are free, in total."
        ledeEs="La proyección es una estimación. Pon Sealmetrics sobre tu propio tráfico, junto a tu analítica actual, para comprobarla. Sin tarjeta; el primer millón de eventos humanos es gratis, en total."
      />
    </V5Page>
  );
}
