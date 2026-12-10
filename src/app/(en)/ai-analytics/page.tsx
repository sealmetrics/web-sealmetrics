import type { Metadata } from "next";
import { AiAnalytics } from "@/components/sections/AiAnalytics";
import { getAlternates } from "@/lib/i18n/navigation";
import { ogImage } from "@/lib/seo/og";

export const metadata: Metadata = {
  title: "Analytics for your AI assistant — Sealmetrics",
  description: "Query traffic, campaigns and revenue from your assistant through the read-only Sealmetrics MCP server. Check answers against the dashboard.",
  alternates: { canonical: "https://sealmetrics.com/ai-analytics/", languages: getAlternates("/ai-analytics") },
  openGraph: { title: "Analytics for your AI assistant — Sealmetrics", description: "Query traffic, campaigns and revenue from your assistant through the read-only Sealmetrics MCP server. Check answers against the dashboard.", url: "https://sealmetrics.com/ai-analytics/", siteName: "Sealmetrics", locale: "en_US", type: "website", images: [ogImage("/ai-analytics/")] },
  twitter: { card: "summary_large_image", title: "Analytics for your AI assistant — Sealmetrics", description: "Query traffic, campaigns and revenue from your assistant through the read-only Sealmetrics MCP server. Check answers against the dashboard.", images: [ogImage("/ai-analytics/")] },
};

export default function Page() { return <AiAnalytics locale="en" />; }
