import type { Metadata, Viewport } from "next";
import { SharedLayout } from "@/components/layout/SharedLayout";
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
  title: "Sealmetrics — Analítica sin cookies para eCommerce",
  description:
    "Analítica web sin cookies para eCommerce. Nada guardado en el dispositivo, medido y no modelado, con datos de visitantes en la UE. Desde 499 EUR/mes con facturación anual.",
  openGraph: {
    title: "Sealmetrics — Analítica sin cookies para eCommerce",
    description:
      "En una tienda Shopify medida, Sealmetrics registró un 41% más de visitas que GA4. Mide sin cookies, sin muros de consentimiento y sin muestreo.",
    url: "https://sealmetrics.com/es",
    siteName: "Sealmetrics",
    type: "website",
    locale: "es_ES",
    images: [
      {
        url: ogImage("/es/"),
        width: 1200,
        height: 630,
        alt: "Sealmetrics — Analítica sin cookies para eCommerce",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics — Analítica sin cookies para eCommerce",
    description:
      "En una tienda Shopify medida, Sealmetrics registró un 41% más de visitas que GA4. Mide sin cookies y sin muros de consentimiento.",
    images: [ogImage("/es/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/",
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

export default function RootLayoutEs({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SharedLayout locale="es">
      {children}
    </SharedLayout>
  );
}
