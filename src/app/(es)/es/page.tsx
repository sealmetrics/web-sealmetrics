import type { Metadata } from "next";
import { V5Home } from "@/components/home/V5Home";
import { HomeJsonLd } from "@/components/home/HomeJsonLd";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

const TITLE = "Sealmetrics — Analítica verificada para agentes de IA";
const DESCRIPTION =
  "Analítica sin cookies en la que tus agentes de IA pueden confiar: visitantes medidos acepten o no las cookies, en tiempo real y cotejados con tus ventas.";
const SHARE = "Analítica verificada para agentes de IA: visitantes medidos acepten o no las cookies, en tiempo real y cotejados con tus ventas. Para eCommerce y hoteles.";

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
