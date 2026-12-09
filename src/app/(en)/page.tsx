import type { Metadata } from "next";
import { V5Home } from "@/components/home/V5Home";
import { HomeJsonLd } from "@/components/home/HomeJsonLd";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

const TITLE = "Sealmetrics — Cookieless analytics for eCommerce and hotels";
const DESCRIPTION =
  "Cookieless web analytics for revenue attribution in eCommerce and hotels. Attribute revenue by channel and query your data with AI assistants.";
const SHARE = "Cookieless web analytics for eCommerce and hotel teams that need to attribute revenue and query their data with AI assistants.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: SHARE,
    type: "website",
    images: [ogImage("/")],
    url: "https://sealmetrics.com/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: TITLE,
    description: SHARE,
    images: [ogImage("/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/",
    languages: getAlternates("/"),
  },
};

export default function Home() {
  return (
    <>
      <HomeJsonLd locale="en" />
      <V5Home locale="en" />
    </>
  );
}
