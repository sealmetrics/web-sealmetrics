import type { Metadata } from "next";
import { V5Home } from "@/components/home/V5Home";
import { HomeJsonLd } from "@/components/home/HomeJsonLd";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

const TITLE = "Sealmetrics — Analítica sin cookies para eCommerce y hoteles";
const DESCRIPTION =
  "Analítica web sin cookies para atribuir ingresos en eCommerce y hoteles. Ingresos por canal y consultas a tus datos con asistentes de IA.";
const SHARE = "Analítica web sin cookies para equipos de eCommerce y hoteles que necesitan atribuir ingresos y consultar sus datos con asistentes de IA.";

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
