import type { Metadata, Viewport } from "next";
import { SharedLayout } from "@/components/layout/SharedLayout";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E0C" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sealmetrics.com"),
  title: "Sealmetrics — Cookieless Analytics for eCommerce",
  description:
    "Cookieless web analytics for eCommerce. No cookies, nothing stored on the device, no persistent identifier, visitor data in the EU. From €499/mo billed annually.",
  openGraph: {
    title: "Sealmetrics — Cookieless Analytics for eCommerce",
    description:
      "On a measured Shopify store, Sealmetrics recorded 41% more visits than GA4. It measures without cookies or sampling. From €499/mo billed annually.",
    url: "https://sealmetrics.com",
    siteName: "Sealmetrics",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: ogImage("/"),
        width: 1200,
        height: 630,
        alt: "Sealmetrics — Cookieless Analytics for eCommerce",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics — Cookieless Analytics for eCommerce",
    description:
      "On a measured Shopify store, Sealmetrics recorded 41% more visits than GA4. It measures without cookies or sampling.",
    images: [ogImage("/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/",
    languages: getAlternates("/"),
  },
  other: {
    "llms-txt": "https://sealmetrics.com/llms.txt",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.avif", type: "image/avif" },
      { url: "/favicon.webp", type: "image/webp" },
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
    ],
    apple: [
      { url: "/favicon.webp", sizes: "180x180", type: "image/webp" },
    ],
    shortcut: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SharedLayout locale="en">
      {children}
    </SharedLayout>
  );
}
