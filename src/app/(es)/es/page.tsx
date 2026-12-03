import type { Metadata } from "next";
import { V5Home } from "@/components/v5-home/V5Home";
import { HomeJsonLd } from "@/components/v5-home/HomeJsonLd";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

const TITLE = "Sealmetrics — Analítica web sin cookies para agentes de IA";
const DESCRIPTION =
  "Analítica web sin cookies para tiendas online y hoteles. Da a tu agente datos de tráfico, campañas y ventas que puedas contrastar con tu negocio.";
const SHARE = "Analítica web sin cookies para tiendas online y hoteles. Da a tu agente datos que puedas contrastar con tu negocio.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SHARE,
    type: "website",
    images: [ogImage("/es/")],
    locale: "es_ES",
    url: "https://sealmetrics.com/es/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: TITLE,
    description: SHARE,
    images: [ogImage("/es/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/",
    languages: getAlternatesEs("/"),
  },
};

export default function HomeEs() {
  return (
    <>
      <HomeJsonLd locale="es" />
      <V5Home locale="es" />
    </>
  );
}
