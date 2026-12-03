import type { Metadata } from "next";
import { V5Home } from "@/components/v5-home/V5Home";
import { HomeJsonLd } from "@/components/v5-home/HomeJsonLd";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

const TITLE = "Sealmetrics — Cookieless web analytics for AI agents";
const DESCRIPTION =
  "Cookieless web analytics for online stores and hotels. Give your AI agent traffic, campaign and sales data you can check against your business.";
const SHARE = "Cookieless web analytics for online stores and hotels. Give your agent data you can check against your business.";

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
