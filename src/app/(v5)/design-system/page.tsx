import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og";

/* Internal, noindex: the v5 tokens rendered for review. Not linked from anywhere.
   The full OG/Twitter/canonical set is there because seo-audit requires it on
   every exported page, indexable or not. */
const title = "v5 design system (internal) — Sealmetrics";
const description = "Internal review page for the v5 design tokens. Not linked from the site.";
const url = "https://sealmetrics.com/design-system/";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: [ogImage("/")], url, siteName: "Sealmetrics", locale: "en_US" },
  twitter: { card: "summary_large_image", site: "@sealmetrics", title, description, images: [ogImage("/")] },
  alternates: { canonical: url },
  robots: { index: false, follow: false },
};

type Swatch = { name: string; token: string; value: string; note?: string };

const DARK: Swatch[] = [
  { name: "night", token: "--color-v5-night", value: "#050606", note: "hero, closing CTA" },
  { name: "night-2", token: "--color-v5-night-2", value: "#08090A", note: "base dark" },
  { name: "night-3", token: "--color-v5-night-3", value: "#0D0F10", note: "raised dark" },
  { name: "text-dark", token: "--color-v5-text-dark", value: "#EDEDED", note: "17.3:1 on night" },
  { name: "muted-dark", token: "--color-v5-muted-dark", value: "#9A9C9E", note: "7.4:1 on night" },
  { name: "dim-dark", token: "--color-v5-dim-dark", value: "#6B6E70", note: "3.95:1 · large text only" },
];
const LIGHT: Swatch[] = [
  { name: "paper", token: "--color-v5-paper", value: "#F4F1E8" },
  { name: "paper-white", token: "--color-v5-paper-white", value: "#FFFDF7" },
  { name: "ink", token: "--color-v5-ink", value: "#111412", note: "16.4:1 on paper" },
  { name: "muted-light", token: "--color-v5-muted-light", value: "#55594F", note: "6.4:1 on paper" },
  { name: "dim-light", token: "--color-v5-dim-light", value: "#7A7D72", note: "3.7:1 · large text only" },
];
const ACCENT: Swatch[] = [
  { name: "acid", token: "--color-v5-acid", value: "#CBFF3D", note: "fills and dark only" },
  { name: "acid-ink", token: "--color-v5-acid-ink", value: "#4F6900", note: "acid as text on paper · 5.6:1" },
  { name: "positive-dark", token: "--color-v5-positive-dark", value: "#7FD18B", note: "data only" },
  { name: "negative-dark", token: "--color-v5-negative-dark", value: "#FF8F86", note: "data only" },
  { name: "negative-light", token: "--color-v5-negative-light", value: "#B5423B", note: "data only, on paper" },
  { name: "warn", token: "--color-v5-warn", value: "#E8B84B", note: "data only" },
];

const label: React.CSSProperties = {
  fontFamily: "var(--font-v5-mono)",
  fontSize: "var(--text-v5-label)",
  letterSpacing: "var(--tracking-v5-label)",
  textTransform: "uppercase",
};
const container: React.CSSProperties = { width: "min(var(--container-v5), 100% - 32px)", marginInline: "auto" };

function Swatches({ items, onLight }: { items: Swatch[]; onLight?: boolean }) {
  return (
    <ul style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 12, padding: 0, margin: 0, listStyle: "none" }}>
      {items.map((s) => (
        <li
          key={s.token}
          style={{
            borderRadius: "var(--radius-v5)",
            border: `1px solid ${onLight ? "var(--color-v5-line-light)" : "var(--color-v5-line-dark)"}`,
            overflow: "hidden",
          }}
        >
          <div style={{ height: 64, background: s.value }} />
          <div style={{ padding: "10px 12px" }}>
            <div style={{ fontWeight: 600 }}>{s.name}</div>
            <div style={{ ...label, textTransform: "none", letterSpacing: 0, opacity: 0.8 }}>
              {s.value} · {s.token}
            </div>
            {s.note && <div style={{ fontSize: 13, color: onLight ? "var(--color-v5-muted-light)" : "var(--color-v5-muted-dark)" }}>{s.note}</div>}
          </div>
        </li>
      ))}
    </ul>
  );
}

const btn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  height: 46,
  padding: "0 20px",
  borderRadius: "var(--radius-v5-pill)",
  font: "500 15px var(--font-v5-sans)",
  border: "1px solid transparent",
  textDecoration: "none",
};

export default function V5DesignSystemPage() {
  return (
    <main>
      <section style={{ padding: "64px 0 72px", background: "var(--color-v5-night)", borderBottom: "1px solid var(--color-v5-line-dark)" }}>
        <div style={container}>
          <img src="/logos/logo-sealmetrics-white.svg" alt="Sealmetrics" width={150} height={28} style={{ height: 28, width: "auto" }} />
          <p style={{ ...label, color: "var(--color-v5-acid)", margin: "40px 0 14px" }}>Design system v5 · internal</p>
          <h1
            style={{
              fontSize: "var(--text-v5-h1)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-v5-display)",
              lineHeight: "var(--leading-v5-display)",
              margin: 0,
              maxWidth: 900,
            }}
          >
            Verified analytics for AI agents.
          </h1>
          <p style={{ fontSize: "var(--text-v5-lede)", color: "var(--color-v5-muted-dark)", maxWidth: 640, margin: "20px 0 28px" }}>
            Tokens taken from mockup v42–v44, sans only. This page exists for review and is not linked from the site.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <a href="#" style={{ ...btn, background: "var(--color-v5-acid)", color: "#000", boxShadow: "var(--shadow-v5-acid)" }}>
              Open my free account →
            </a>
            <a href="#" style={{ ...btn, background: "#fff", color: "#000" }}>Book a demo</a>
            <a href="#" style={{ ...btn, background: "transparent", color: "var(--color-v5-text-dark)", borderColor: "var(--color-v5-line-dark-2)" }}>
              See an agent at work
            </a>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                border: "1px solid rgba(203,255,61,.35)",
                background: "var(--color-v5-acid-dim)",
                color: "var(--color-v5-acid)",
                borderRadius: "var(--radius-v5-pill)",
                padding: "5px 11px",
                font: "500 12.5px var(--font-v5-mono)",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--color-v5-acid)", boxShadow: "0 0 10px var(--color-v5-acid)" }} />
              New · Connect Sealmetrics to Claude
            </span>
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0", background: "var(--color-v5-night-2)" }}>
        <div style={container}>
          <h2 style={{ fontSize: "var(--text-v5-h2)", fontWeight: 600, letterSpacing: "var(--tracking-v5-heading)", lineHeight: "var(--leading-v5-heading)", margin: "0 0 24px" }}>
            Dark
          </h2>
          <Swatches items={DARK} />
          <h3 style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", margin: "40px 0 16px" }}>Accent and data</h3>
          <Swatches items={ACCENT} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginTop: 40 }}>
            {[
              { r: "--radius-v5-sm", v: "8px" },
              { r: "--radius-v5", v: "12px" },
              { r: "--radius-v5-lg", v: "16px" },
            ].map((x) => (
              <div key={x.r} style={{ borderRadius: `var(${x.r})`, background: "var(--color-v5-surface-2)", border: "1px solid var(--color-v5-line-dark)", padding: 20 }}>
                <div style={label}>radius {x.v}</div>
                <div style={{ color: "var(--color-v5-muted-dark)", fontSize: 14 }}>{x.r}</div>
              </div>
            ))}
            <div style={{ borderRadius: "var(--radius-v5-lg)", background: "var(--color-v5-night-3)", boxShadow: "var(--shadow-v5-window)", padding: 20 }}>
              <div style={label}>shadow window</div>
              <div style={{ color: "var(--color-v5-muted-dark)", fontSize: 14 }}>--shadow-v5-window</div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0 80px", background: "var(--color-v5-paper)", color: "var(--color-v5-ink)" }}>
        <div style={container}>
          <p style={{ ...label, color: "var(--color-v5-acid-ink)", margin: "0 0 14px" }}>Light half</p>
          <h2 style={{ fontSize: "var(--text-v5-h2)", fontWeight: 600, letterSpacing: "var(--tracking-v5-heading)", lineHeight: "var(--leading-v5-heading)", margin: "0 0 12px" }}>
            Paper
          </h2>
          <p style={{ fontSize: 18, color: "var(--color-v5-muted-light)", maxWidth: 640, margin: "0 0 28px" }}>
            Body copy on paper uses muted-light at 6.4:1. Acid is never text here: acid-ink carries the accent.
          </p>
          <Swatches items={LIGHT} onLight />
          <div
            style={{
              marginTop: 40,
              borderRadius: "var(--radius-v5-lg)",
              background: "var(--color-v5-paper-white)",
              border: "1px solid var(--color-v5-line-light)",
              boxShadow: "var(--shadow-v5-float)",
              padding: 24,
              maxWidth: 520,
            }}
          >
            <div style={{ ...label, color: "var(--color-v5-acid-ink)" }}>Real case · Incapto</div>
            <div style={{ font: "600 44px var(--font-v5-mono)", letterSpacing: "-0.04em", margin: "8px 0 4px" }}>96.53%</div>
            <div style={{ color: "var(--color-v5-muted-light)" }}>of the revenue Shopify recorded</div>
          </div>
          <p style={{ marginTop: 40, fontFamily: "var(--font-v5-mono)", fontSize: 13, color: "var(--color-v5-muted-light)" }}>
            Geist Mono · 0123456789 · ñ á é í ó ú ü € ¿ ¡
          </p>
        </div>
      </section>
    </main>
  );
}
