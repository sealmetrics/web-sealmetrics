import type { Metadata } from "next";
import { V5Home } from "@/components/home/V5Home";
import { HomeJsonLd } from "@/components/home/HomeJsonLd";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

const TITLE = "Sealmetrics — Verified analytics for AI agents";
const DESCRIPTION =
  "Cookieless analytics your AI agents can trust: visitors measured whether or not they accept cookies, in real time, checked against your sales.";
const SHARE = "Verified analytics for AI agents: visitors measured whether or not they accept cookies, in real time, checked against your sales. For eCommerce and hotels.";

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
