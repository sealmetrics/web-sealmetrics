import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";
import { Actions, Button, V5Page } from "@/components/v5";

const title = "Payment not completed — Sealmetrics";
const description =
  "The checkout was cancelled before payment. Nothing has been charged to your card.";
const url = "https://sealmetrics.com/checkout/cancel/";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [ogImage("/checkout/cancel/")],
    url,
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title,
    description,
    images: [ogImage("/checkout/cancel/")],
  },
  alternates: { canonical: url },
  // Quaderno checkout redirect. Not for search: noindex here, and /checkout/
  // is Disallowed for every user-agent in public/robots.txt.
  robots: { index: false, follow: false },
};

export default function CheckoutCancelPage() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Pricing", href: "/pricing" }, { label: "Payment not completed" }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Pricing", url: "/pricing" },
          { name: "Payment not completed", url: "/checkout/cancel" },
        ])}
      />
      <section className="bg-v5-paper-white border-b border-hairline min-h-[70vh]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 pt-16 pb-20 md:pt-20 md:pb-28">
          <div className="max-w-[920px]">
            <span className="eyebrow mb-6 block">Checkout · Cancelled</span>
            <h1 className="h-display mt-4">
              Payment not completed. <em>Nothing was charged.</em>
            </h1>
            <p className="mt-8 text-[19px] leading-[1.6] text-v5-muted-light max-w-[68ch]">
              The checkout was closed before the payment went through, so no charge has been made. You can go back to the payment link whenever you are ready.
            </p>
            <p className="mt-8 text-[19px] leading-[1.6] text-v5-muted-light max-w-[68ch]">
              If something in the checkout stopped you — the amount, the billing details, the payment method — contact us and we will help you finish it.
            </p>
            <Actions className="mt-12 gap-4">
              <Button href="/contact">Contact us</Button>
              <Button href="/pricing" variant="ghost-light">
                See pricing
              </Button>
            </Actions>
          </div>
        </div>
      </section>
    </V5Page>
  );
}
