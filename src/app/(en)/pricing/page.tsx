import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { pricingSchema, breadcrumbSchema, softwareApplicationSchema, faqPageSchema, speakableWebPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { PricingSignal } from "@/components/v4/PricingSignal";
import { pricingSignalFaqItems, PRICING_DATE_MODIFIED } from "@/lib/content/pricing-signal";
import "@/components/v4/pricing-signal.css";
import "@/components/v4/signal-answer.css";
import { ogImage } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Sealmetrics pricing — cookieless web analytics from €0",
  description:
    "First 1M events free, in total and with no card. Paid plans from €499/mo billed annually. BigQuery, API and MCP on every plan.",
  openGraph: {
    title: "Sealmetrics pricing — cookieless web analytics from €0",
    description:
      "Verified analytics from €499/mo billed annually. Every feature and the MCP server on every plan. Bots not billed. First 1M events free.",
    type: "website",
    images: [ogImage("/pricing/")],
    url: "https://sealmetrics.com/pricing/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics pricing — cookieless web analytics from €0",
    description: "Verified analytics from €499/mo billed annually. Every feature and the MCP server on every plan. Bots not billed. First 1M events free.",
    images: [ogImage("/pricing/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/pricing/",
    languages: getAlternates("/pricing"),
  },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={pricingSchema([
        { name: "Agentic", price: "0", description: "1M human events in total · free · no card · from the web or your AI assistant" },
        { name: "Growth", price: "499", description: "5M human events/mo · annual billing" },
        { name: "Scale", price: "899", description: "15M human events/mo · annual billing" },
      ])} />
      <JsonLd data={softwareApplicationSchema()} />
      <JsonLd data={breadcrumbSchema([{ name: "Pricing", url: "/pricing" }])} />
      <JsonLd data={faqPageSchema(pricingSignalFaqItems.en, "/pricing")} />
      <JsonLd data={speakableWebPageSchema({ url: "/pricing", name: "Sealmetrics pricing", selectors: [".sig-pricing-hero-body", "h1"], dateModified: PRICING_DATE_MODIFIED })} />
      <PricingSignal locale="en" />
    </>
  );
}
