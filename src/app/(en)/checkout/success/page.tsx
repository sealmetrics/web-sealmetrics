import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";
import { Actions, Button, V5Page } from "@/components/v5";

const title = "Payment received — Sealmetrics";
const description =
  "Your payment has been received. The invoice is sent to the email address you used at checkout.";
const url = "https://sealmetrics.com/checkout/success/";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [ogImage("/checkout/success/")],
    url,
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title,
    description,
    images: [ogImage("/checkout/success/")],
  },
  alternates: { canonical: url },
  // Quaderno checkout redirect. Not for search: noindex here, and /checkout/
  // is Disallowed for every user-agent in public/robots.txt.
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Pricing", href: "/pricing" }, { label: "Payment received" }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Pricing", url: "/pricing" },
          { name: "Payment received", url: "/checkout/success" },
        ])}
      />
      <section className="bg-v5-paper-white border-b border-hairline min-h-[70vh]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 pt-16 pb-20 md:pt-20 md:pb-28">
          <div className="max-w-[920px]">
            <span className="eyebrow mb-6 block">Checkout · Complete</span>
            <h1 className="h-display mt-4">
              Payment received. <em>Thank you.</em>
            </h1>
            <p className="mt-8 text-[19px] leading-[1.6] text-v5-muted-light max-w-[68ch]">
              Your payment has gone through. The invoice is sent to the email address you entered at checkout — if it has not arrived in a few minutes, check the spam folder.
            </p>
            <p className="mt-8 text-[19px] leading-[1.6] text-v5-muted-light max-w-[68ch]">
              If anything about the payment or the invoice looks wrong, contact us and we will sort it out.
            </p>
            <Actions className="mt-12 gap-4">
              <Button href="https://my.sealmetrics.com">Go to my dashboard</Button>
              <Button href="/contact" variant="ghost-light">
                Contact us
              </Button>
            </Actions>
          </div>
        </div>
      </section>
    </V5Page>
  );
}
