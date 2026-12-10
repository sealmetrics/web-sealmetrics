import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import {
  breadcrumbSchema,
  speakableWebPageSchema,
  statisticClaimSchema,
  quotationSchema,
} from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { DualCTA } from "@/components/homepage/DualCTA";
import { LogosStrip } from "@/components/sections/v3/HomeV3";
import { InstallInSeconds } from "@/components/sections/v3/InstallInSeconds";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Why Sealmetrics — aggregate analytics without IDs",
  description:
    "Aggregate campaign and revenue reporting without cookies or persistent identifiers, with EU-hosted processing and supervised analytics workflows.",
  openGraph: {
    title: "Why Sealmetrics — aggregate analytics without IDs",
    description:
      "Measure observed campaign and revenue events without persistent browser identifiers, with EU-hosted processing and clear reporting boundaries.",
    type: "website",
    images: [ogImage("/why-sealmetrics/")],
    url: "https://sealmetrics.com/why-sealmetrics/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Why Sealmetrics — aggregate analytics without IDs",
    description: "Measure observed campaign and revenue events without persistent browser identifiers, with EU-hosted processing and clear reporting boundaries.",
    images: [ogImage("/why-sealmetrics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/why-sealmetrics/",
    languages: getAlternates("/why-sealmetrics"),
  },
};

/* Faint red hatch for the "lost" share of each funnel bar */
const LOST_HATCH = {
  background:
    "repeating-linear-gradient(135deg, rgba(181,66,59,0.16), rgba(181,66,59,0.16) 6px, rgba(181,66,59,0.05) 6px, rgba(181,66,59,0.05) 12px)",
};

/* ============================================
   HERO · one sentence, straight to the point
   ============================================ */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper pt-10 md:pt-14 pb-14">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] text-center">
        <div className="inline-flex items-center gap-3 bg-paper-white border border-line-light rounded-full px-4 py-1.5 text-small text-ink mb-10">
          <span className="bg-line-light text-ink px-2.5 py-1 rounded-chip text-label font-semibold font-mono tracking-[0.08em] uppercase">
            Audited
          </span>
          <Link href="/case-studies/palladium-hotel-group" className="text-ink border-b border-line-light-2 hover:border-ink no-underline">
            Palladium Hotel Group: 40% of traffic had no attribution → +165% Display CPS
          </Link>
        </div>

        <h1 className="h-display mx-auto" style={{ maxWidth: "22ch" }}>
          You&apos;re steering the business on <em>a fraction of the data.</em>
        </h1>

        <p
          className="text-muted-light mt-7 mx-auto max-w-[52ch] leading-[1.55]"
          style={{ fontSize: "var(--text-lede)" }}
        >
          Sealmetrics measures observed traffic and sales without cookies or browser
          identifiers, then applies last-click attribution to those aggregate events.
        </p>

        <DualCTA locale="en" className="justify-center mt-8" />

        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-6 font-mono text-label uppercase tracking-[0.08em] text-muted-light">
          {["Privacy-led architecture", "No persistent identifiers", "EU processing", "EU-hosted"].map((b) => (
            <span key={b} className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-acid-ink shrink-0" />
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   WHERE YOUR DATA DIES · funnel, one picture
   ============================================ */
function WhereDataDies() {
  const rows: {
    label: string;
    note: string;
    width: number;
    value: string;
    valueClass: string;
  }[] = [
    {
      label: "Every visit that happened",
      note: "reality",
      width: 100,
      value: "100%",
      valueClass: "text-ink",
    },
    {
      label: "After the consent wall",
      note: "40–60% of traffic doesn't accept cookies · our client experience",
      width: 50,
      value: "40–60%",
      valueClass: "text-negative-light",
    },
    {
      label: "After tracking prevention",
      note: "7-day cookie expiry · ad-blockers · depends on the site",
      width: 38,
      value: "less",
      valueClass: "text-negative-light",
    },
    {
      label: "In the right channel",
      note: "Palladium audit: 40% had no source at all",
      width: 0,
      value: "?",
      valueClass: "text-negative-light",
    },
  ];

  return (
    <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="max-w-[52ch] mb-12">
          <span className="eyebrow mb-5">The problem, in one picture</span>
          <h2 className="h-section mt-5">
            Your ROAS isn&apos;t wrong by a margin. <em>It&apos;s wrong by design.</em>
          </h2>
        </div>

        <div className="grid gap-5">
          {rows.map((r) => (
            <div key={r.label} className="grid md:grid-cols-[240px_1fr] gap-2 md:gap-6 items-center">
              <div>
                <div className="text-small font-semibold text-ink leading-tight">{r.label}</div>
                <div className="font-mono text-label uppercase tracking-[0.08em] text-muted-light mt-1">
                  {r.note}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-11 rounded-[4px] overflow-hidden flex flex-1">
                  {r.width > 0 ? (
                    <>
                      <div
                        className="h-full bg-night transition-none"
                        style={{ width: `${r.width}%` }}
                      />
                      <div className="h-full flex-1" style={LOST_HATCH} />
                    </>
                  ) : (
                    <div className="h-full w-full flex items-center justify-center border border-dashed border-negative-light/50 rounded-[4px]">
                      <span className="font-mono text-label uppercase tracking-[0.1em] text-negative-light font-semibold">
                        unknowable from this data
                      </span>
                    </div>
                  )}
                </div>
                <div className={`font-mono text-body font-semibold tabular-nums w-20 text-right ${r.valueClass}`}>
                  {r.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 border-t border-line-light">
          <p
            className="text-ink font-medium leading-[1.3] max-w-[36ch]"
            style={{ fontSize: "var(--text-title)", letterSpacing: "-0.02em" }}
          >
            The ROAS you defend on Monday <em className="italic-accent">is computed on the last bar.</em>
          </p>
          <Link
            href="/data-loss-calculator"
            className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper-white shrink-0"
          >
            Calculate your data loss →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   DISTORTION · the loss isn't random
   ============================================ */
function ChannelDistortion() {
  const ga4View: { label: string; share: string; width: number; alert?: boolean }[] = [
    { label: "Paid Social", share: "14%", width: 18, alert: true },
    { label: "Paid Search", share: "22%", width: 29 },
    { label: "Brand search", share: "34%", width: 45 },
    { label: "Email / Direct", share: "30%", width: 40 },
  ];
  const realView: { label: string; share: string; width: number; hero?: boolean }[] = [
    { label: "Paid Social", share: "35%", width: 90, hero: true },
    { label: "Paid Search", share: "25%", width: 64 },
    { label: "Brand search", share: "20%", width: 52 },
    { label: "Email / Direct", share: "20%", width: 52 },
  ];
  const steps: { n: string; big: string; cap: React.ReactNode; err?: boolean }[] = [
    {
      n: "01 · You spend",
      big: "€50,000",
      cap: (
        <>
          a month on ads. <strong className="font-semibold text-ink">1,000 real sales</strong> close.
        </>
      ),
    },
    {
      n: "02 · GA4 sees",
      big: "≈420",
      cap: "The fraction that accepted cookies and survived tracking prevention — skewed by channel.",
    },
    {
      n: "03 · You decide",
      big: "−40%",
      cap: "You cut social (“looks weak”) and fund brand (“looks like the hero”).",
      err: true,
    },
    {
      n: "04 · Result",
      big: "↓ sales",
      cap: "You just cut your best acquisition channel. Same spend, less revenue.",
      err: true,
    },
  ];

  return (
    <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="max-w-[54ch] mb-12">
          <span className="eyebrow mb-5">The shape of the loss</span>
          <h2 className="h-section mt-5">
            Consent loss <em>isn&apos;t distributed evenly.</em>
          </h2>
          <p className="text-body leading-[1.6] text-muted-light mt-6">
            The example below is illustrative. In our experience with clients, between 40% and
            60% of traffic doesn&apos;t accept cookies; your actual rate must be measured on your own site. If you lost conversions at random, you&apos;d see a smaller picture
            with the same proportions — and decide the same way. But cookie rejection rates
            vary by channel: paid social on mobile rejects far more than a brand search on
            desktop. GA4 doesn&apos;t give you a smaller picture.{" "}
            <strong className="font-semibold text-ink">It gives you a distorted one.</strong>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* How GA4 sees it */}
          <article className="bg-paper-white border border-line-light rounded-card p-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label uppercase tracking-[0.1em] text-muted-light font-semibold">
                How GA4 sees it
              </span>
              <span
                className="font-mono text-label font-semibold uppercase tracking-[0.06em] rounded-full px-2.5 py-1"
                style={{ backgroundColor: "rgba(181,66,59,0.08)", color: "var(--color-negative-light)" }}
              >
                Skewed
              </span>
            </div>
            <div className="grid gap-3.5">
              {ga4View.map((r) => (
                <div key={r.label} className="grid grid-cols-[120px_1fr_44px] items-center gap-3">
                  <span className="font-mono text-label uppercase tracking-[0.05em] text-muted-light">{r.label}</span>
                  <div className="h-5 rounded-[3px] bg-line-light overflow-hidden">
                    <div
                      className="h-full rounded-[3px]"
                      style={{ width: `${r.width}%`, backgroundColor: "var(--color-warm-300)" }}
                    />
                  </div>
                  <span
                    className={`font-mono text-label font-semibold tabular-nums text-right ${r.alert ? "text-negative-light" : "text-ink"}`}
                  >
                    {r.share}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-small leading-[1.55] text-muted-light mt-6 pt-5 border-t border-line-light">
              Social looks like the weak channel; brand and direct look like the heroes.{" "}
              <strong className="font-semibold text-negative-light">The logical call: cut social.</strong>
            </p>
          </article>

          {/* Reality */}
          <article className="bg-paper-white border border-acid-ink/30 rounded-card p-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-label uppercase tracking-[0.1em] text-muted-light font-semibold">
                Observed data — cookieless
              </span>
              <span className="font-mono text-label font-semibold uppercase tracking-[0.06em] rounded-full px-2.5 py-1 bg-acid-dim text-brand">
                Aggregate
              </span>
            </div>
            <div className="grid gap-3.5">
              {realView.map((r) => (
                <div key={r.label} className="grid grid-cols-[120px_1fr_44px] items-center gap-3">
                  <span className="font-mono text-label uppercase tracking-[0.05em] text-muted-light">{r.label}</span>
                  <div className="h-5 rounded-[3px] bg-line-light overflow-hidden">
                    <div
                      className="h-full rounded-[3px]"
                      style={{
                        width: `${r.width}%`,
                        backgroundColor: r.hero ? "var(--color-brand)" : "var(--color-ink)",
                      }}
                    />
                  </div>
                  <span
                    className={`font-mono text-label font-semibold tabular-nums text-right ${r.hero ? "text-brand" : "text-ink"}`}
                  >
                    {r.share}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-small leading-[1.55] text-muted-light mt-6 pt-5 border-t border-line-light">
              Social was your biggest acquisition engine. Brand search was people who were{" "}
              <strong className="font-semibold text-ink">already coming to buy.</strong>
            </p>
          </article>
        </div>

        <p className="font-mono text-label uppercase tracking-[0.08em] text-muted-light mt-4">
          Illustrative scenario — your real skew depends on your channel mix. Measure it on your own traffic.
        </p>

        {/* Worked example */}
        <div className="mt-14 pt-12 border-t border-line-light">
          <h3 className="text-h3 font-semibold text-ink tracking-[-0.01em] mb-10 max-w-[30ch]">
            Same budget. Fewer sales. No idea why.
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-y-8">
            {steps.map((s, i) => (
              <div key={s.n} className={`px-6 ${i === 0 ? "md:pl-0 pl-6 sm:pl-0" : ""} ${i > 0 ? "md:border-l border-line-light" : ""} ${i % 2 === 1 ? "sm:border-l sm:border-line-light md:border-l" : ""}`}>
                <div className={`font-mono text-label font-bold uppercase tracking-[0.1em] ${s.err ? "text-negative-light" : "text-brand"}`}>
                  {s.n}
                </div>
                <div
                  className={`font-semibold tracking-[-0.03em] tabular-nums leading-none mt-3 mb-2.5 ${s.err ? "text-negative-light" : "text-ink"}`}
                  style={{ fontSize: "var(--text-h2)" }}
                >
                  {s.big}
                </div>
                <p className="text-small leading-[1.5] text-muted-light">{s.cap}</p>
              </div>
            ))}
          </div>
          <p
            className="text-ink font-medium leading-[1.35] max-w-[44ch] mt-12"
            style={{ fontSize: "var(--text-h3)", letterSpacing: "-0.015em" }}
          >
            You didn&apos;t lose money by overspending. You lost it by{" "}
            <em className="italic-accent">deciding on a distorted picture.</em>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   CFO OBJECTION · editorial pull-quote
   ============================================ */
function CfoObjection() {
  return (
    <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="max-w-[54ch] mb-12">
          <span className="eyebrow mb-5">The legitimate objection</span>
          <h2 className="h-section mt-5">
            &ldquo;That revenue already happened.&rdquo; <em>True. And not the point.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-[1fr_1.15fr] gap-10 md:gap-16 items-start">
          <figure className="border-l-2 pl-6 md:sticky md:top-24" style={{ borderColor: "#2E5C8A" }}>
            <blockquote className="text-h3 leading-[1.4] text-ink font-medium tracking-[-0.01em]">
              &ldquo;Those sales already closed. Seeing the full number doesn&apos;t make me
              sell more.&rdquo;
            </blockquote>
            <figcaption className="mt-4 font-mono text-label uppercase tracking-[0.1em] text-muted-light font-semibold">
              What your CFO will say
            </figcaption>
          </figure>

          <div className="grid gap-5">
            <p className="text-body leading-[1.6] text-ink">
              They&apos;re right about the first part: Sealmetrics doesn&apos;t create new
              revenue. <strong className="font-semibold text-ink">That revenue already exists.</strong>{" "}
              What you recover is the ability to decide well on top of it.
            </p>
            <p className="text-body leading-[1.6] text-ink">
              Today, the distorted picture pushes you to cut the channels whose buyers
              reject cookies and fund the ones that only look strong. With
              cookieless aggregate events and{" "}
              <Link href="/glossary/last-click-attribution" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
                last-click attribution
              </Link>{" "}
              on the observed dataset — that silent self-sabotage is easier to detect.
            </p>
            <p className="text-body leading-[1.6] text-ink">
              And at the next budget cut: if you can only prove half your return, you get
              cut. With more observed return attributed,{" "}
              <strong className="font-semibold text-ink">marketing defends it — or grows it.</strong>
            </p>
            <p
              className="text-ink font-medium leading-[1.4] mt-3 pt-6 border-t border-line-light"
              style={{ fontSize: "var(--text-h3)", letterSpacing: "-0.015em" }}
            >
              Same budget, <em className="italic-accent">more sales.</em> Or same sales,{" "}
              <em className="italic-accent">less budget.</em> You choose how to cash in the
              efficiency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FIVE OUTCOMES · bento grid with mini-visuals
   ============================================ */
function FiveOutcomes() {
  return (
    <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="max-w-[52ch] mb-12">
          <span className="eyebrow mb-5">What changes with Sealmetrics</span>
          <h2 className="h-section mt-5">
            Five things become true <em>on day one.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-6 gap-4">
          {/* 01 · Measure without cookies */}
          <article className="md:col-span-3 bg-paper-white border border-line-light rounded-card p-7 flex flex-col gap-5">
            <div>
              <span className="font-mono text-label font-bold uppercase tracking-[0.1em] text-brand">01</span>
              <h3 className="text-lede font-semibold text-ink leading-[1.25] mt-2">
                Measure without cookies
              </h3>
            </div>
            <p className="text-small leading-[1.55] text-muted-light mt-auto">
              No cookies, nothing stored on the device and no persistent browser identifier in
              the analytics layer. Coverage depends on correct implementation, network delivery
              and blockers.{" "}
              <Link href="/complete-data" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
                Observed data
              </Link>
              , not modelled.
            </p>
          </article>

          {/* 02 · Attribute observed sales */}
          <article className="md:col-span-3 bg-paper-white border border-line-light rounded-card p-7 flex flex-col gap-5">
            <div>
              <span className="font-mono text-label font-bold uppercase tracking-[0.1em] text-brand">02</span>
              <h3 className="text-lede font-semibold text-ink leading-[1.25] mt-2">
                Attribute observed sales
              </h3>
            </div>
            <div className="grid gap-2.5 font-mono text-label">
              <div className="flex items-center justify-between bg-paper border border-line-light rounded-chip px-4 py-2.5">
                <span className="text-muted-light uppercase tracking-[0.05em] text-label">Unattributed traffic</span>
                <span className="tabular-nums font-semibold">
                  <span className="text-negative-light">40%</span>
                </span>
              </div>
              <div className="flex items-center justify-between bg-paper border border-line-light rounded-chip px-4 py-2.5">
                <span className="text-muted-light uppercase tracking-[0.05em] text-label">Attributed last-click</span>
                <span className="tabular-nums font-semibold">
                  <span className="text-negative-light">60%</span>
                </span>
              </div>
              <div className="font-mono text-label uppercase tracking-[0.08em] text-muted-light mt-0.5">
                Previous stack · Palladium Hotel Group audit · April 2026
              </div>
            </div>
            <p className="text-small leading-[1.55] text-muted-light mt-auto">
              <Link href="/glossary/last-click-attribution" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
                Last-click
              </Link>{" "}
              on observed events — &ldquo;direct&rdquo; stops being a landfill.
            </p>
          </article>

          {/* 03 · SKU-level */}
          <article className="md:col-span-2 bg-paper-white border border-line-light rounded-card p-7 flex flex-col gap-5">
            <div>
              <span className="font-mono text-label font-bold uppercase tracking-[0.1em] text-brand">03</span>
              <h3 className="text-lede font-semibold text-ink leading-[1.25] mt-2">
                SKU-level analytics
              </h3>
            </div>
            <div className="grid gap-2">
              {[
                { l: "Product view", pct: 100 },
                { l: "Add to cart", pct: 46 },
                { l: "Purchase", pct: 11 },
              ].map((s) => (
                <div key={s.l} className="grid grid-cols-[86px_1fr] items-center gap-3">
                  <span className="font-mono text-label uppercase tracking-[0.05em] text-muted-light">{s.l}</span>
                  <div className="h-5 rounded-[3px] bg-line-light overflow-hidden">
                    <div className="h-full bg-night rounded-[3px]" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {["size M", "colour navy", "model 8421"].map((c) => (
                  <span key={c} className="font-mono text-label uppercase tracking-[0.06em] text-ink bg-line-light rounded-full px-2.5 py-1">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-small leading-[1.55] text-muted-light mt-auto">
              Funnels and breakdowns by any{" "}
              <Link href="/product" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
                product property
              </Link>
              .
            </p>
          </article>

          {/* 04 · Your assistant, connected to observed data */}
          <article className="md:col-span-2 bg-paper-white border border-line-light rounded-card p-7 flex flex-col gap-5">
            <div>
              <span className="font-mono text-label font-bold uppercase tracking-[0.1em] text-brand">04</span>
              <h3 className="text-lede font-semibold text-ink leading-[1.25] mt-2">
                Your assistant, connected to observed data
              </h3>
            </div>
            <div className="grid gap-2">
              <div className="bg-paper border border-line-light rounded-box px-4 py-3 font-mono text-label text-ink leading-snug">
                &ldquo;Which campaigns wasted spend last week?&rdquo;
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-acid-ink shrink-0" />
                <span className="font-mono text-label uppercase tracking-[0.08em] text-muted-light">
                  Read-only MCP · your assistant provider
                </span>
              </div>
            </div>
            <p className="text-small leading-[1.55] text-muted-light mt-auto">
              <Link href="/ai-analytics" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
                AI assistant connection
              </Link>{" "}
              Tool results go to the assistant you connect, under its provider’s terms.
            </p>
          </article>

          {/* 05 · Live in 5 to 30 minutes */}
          <article className="md:col-span-2 bg-paper-white border border-line-light rounded-card p-7 flex flex-col gap-5">
            <div>
              <span className="font-mono text-label font-bold uppercase tracking-[0.1em] text-brand">05</span>
              <h3 className="text-lede font-semibold text-ink leading-[1.25] mt-2">
                Live in 5 to 30 minutes
              </h3>
            </div>
            <div className="bg-night rounded-box px-4 py-3.5 font-mono text-label text-white/85 leading-snug overflow-x-auto whitespace-nowrap">
              <code>{"<script src=\"//app.sealmetrics.com/…\">"}</code>
            </div>
            <p className="text-small leading-[1.55] text-muted-light mt-auto">
              One tag — or{" "}
              <a href="#agentic-setup" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
                one MCP prompt
              </a>
              . Side-by-side with GA4, no migration.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   CMO OUTCOMES · what Monday looks like
   ============================================ */
function CmoOutcomes() {
  const rows = [
    {
      label: "The data debate",
      before: "Four tools, four numbers — the meeting starts by arguing whose dashboard is right.",
      after: "One number brand, finance and the agency all sign. You debate the decision, not the data.",
    },
    {
      label: "The budget call",
      before: "Channels whose buyers reject cookies look weak — so you cut the wrong spend.",
      after: "Under-measured channels surface. Dreamplace found +30% traffic GA never saw.",
    },
    {
      label: "The result you present",
      before: "A modelled ROAS you can't fully defend.",
      after: "Reallocation on real data. Palladium: +165% Display Cost-per-Search.",
    },
  ];

  return (
    <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="max-w-[54ch] mb-12">
          <span className="eyebrow mb-5">What this buys you</span>
          <h2 className="h-section mt-5">
            Walk into Monday with <em>a number no one argues with.</em>
          </h2>
        </div>

        {/* Column headers */}
        <div className="hidden md:grid md:grid-cols-[170px_1fr_1fr] gap-4 mb-3">
          <div />
          <div className="font-mono text-label uppercase tracking-[0.12em] text-negative-light font-bold flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-negative-light" />
            Today
          </div>
          <div className="font-mono text-label uppercase tracking-[0.12em] text-brand font-bold flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-acid-ink" />
            With Sealmetrics
          </div>
        </div>

        <div className="grid gap-3">
          {rows.map((r) => (
            <div key={r.label} className="grid md:grid-cols-[170px_1fr_1fr] gap-3 md:gap-4 items-stretch">
              <div className="font-mono text-label uppercase tracking-[0.08em] text-muted-light font-semibold md:py-5">
                {r.label}
              </div>
              <div
                className="rounded-card border p-5 text-small leading-[1.5] text-ink"
                style={{ borderColor: "rgba(181,66,59,0.25)", backgroundColor: "rgba(181,66,59,0.04)" }}
              >
                {r.before}
              </div>
              <div className="rounded-card border border-acid-ink/30 bg-acid-dim p-5 text-small leading-[1.5] text-ink font-medium">
                {r.after}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   MECHANISM · three steps, one line each
   ============================================ */
function Mechanism() {
  const steps = [
    { n: "01", t: "No cookies", d: "Nothing stored on the device; no stored persistent identifier (re-keyed daily). Aggregate events — hits, not people." },
    { n: "02", t: "Aggregate events", d: "The product is designed around hits and commercial properties, not personal profiles." },
    { n: "03", t: "No persistent identifier", d: "Coverage still depends on implementation and delivery; the privacy model does not depend on a visitor profile." },
  ];

  return (
    <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="max-w-[52ch] mb-12">
          <span className="eyebrow mb-5">The obvious question</span>
          <h2 className="h-section mt-5">
            How does measurement work <em>without persistent identifiers?</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-stretch">
          {steps.map((s, i) => (
            <div key={s.n} className="contents">
              {i > 0 && (
                <div className="hidden md:flex items-center justify-center text-muted-light text-h3" aria-hidden>
                  →
                </div>
              )}
              <article className="bg-paper border border-line-light rounded-card p-7">
                <span className="font-mono text-label font-bold uppercase tracking-[0.1em] text-brand">{s.n}</span>
                <h3 className="text-lede font-semibold text-ink leading-[1.3] mt-2.5 mb-2">{s.t}</h3>
                <p className="text-small leading-[1.55] text-muted-light">{s.d}</p>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 border-t border-line-light">
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-label uppercase tracking-[0.08em] text-muted-light">
            {["Designed with GDPR in mind", "Analytics data hosted and processed in the EU", "EU-hosted", "DPA included", "Security Overview published"].map((b) => (
              <span key={b} className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-acid-ink shrink-0" />
                {b}
              </span>
            ))}
          </div>
          <Link
            href="/security"
            className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper-white shrink-0"
          >
            Read the compliance architecture →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   PROOF · dark slab #1 — Palladium audit
   ============================================ */
function ProofSlab() {
  return (
    <section className="section-dark bg-night text-white border-t border-line-light relative overflow-hidden py-16 sm:py-20">
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          right: -140,
          top: -140,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(203,255,61,0.18),transparent 70%)",
        }}
      />
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] relative">
        <div className="max-w-[56ch] mb-12">
          <span className="eyebrow mb-5">Audited, not claimed</span>
          <h2 className="h-section mt-5 text-white">
            Palladium Hotel Group ran the comparison. <em>The gap was 40%.</em>
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { n: "40%", l: "of traffic had no attribution before" },
            { n: "35%", l: "of GA4 bookings had no channel" },
            { n: "+165%", l: "Display Cost-per-Search on DV360 after" },
          ].map((s) => (
            <div key={s.n} className="bg-white/5 border border-white/10 rounded-card p-7">
              <div
                className="font-semibold tracking-[-0.04em] tabular-nums leading-none"
                style={{ fontSize: "var(--text-h1)", color: "var(--color-acid)" }}
              >
                {s.n}
              </div>
              <div className="text-small text-white/75 leading-[1.5] mt-3.5">{s.l}</div>
            </div>
          ))}
        </div>

        <figure className="mt-12 max-w-[64ch] border-l-2 pl-6" style={{ borderColor: "#2E5C8A" }}>
          <blockquote className="text-lede md:text-h3 leading-[1.45] text-white/90 font-medium tracking-[-0.01em]">
            &ldquo;The data Sealmetrics delivers is agnostic, unbiased and neutral.
            There&apos;s no black box.&rdquo;
          </blockquote>
          <figcaption className="mt-4 font-mono text-label uppercase tracking-[0.1em] text-white/50 font-semibold">
            Toni Andújar · Digital &amp; Direct Sales Director · Palladium Hotel Group
          </figcaption>
        </figure>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between pt-8 border-t border-white/10">
          <p className="font-mono text-label uppercase tracking-[0.08em] text-white/50">
            Dreamplace Hotels · +30% traffic vs GA · 15–20% more sales attributed
          </p>
          <Link
            href="/case-studies/palladium-hotel-group"
            className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-white px-6 text-small font-medium text-black no-underline transition hover:bg-[#e6e6e6] shrink-0"
          >
            Read the full case study →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   COMPARISON · short cells, scannable
   ============================================ */
function ComparisonAnchor() {
  const rows: { label: string; ga4: string; ga360: string; adobe: string; seal: string }[] = [
    { label: "EU traffic collection", ga4: "Consent-gated", ga360: "Consent-gated", adobe: "Consent-gated", seal: "No cookies, no persistent browser identifier" },
    { label: "Attribution", ga4: "Modelled", ga360: "Modelled + sampled", adobe: "Consented data only", seal: "Last-click on observed aggregate events" },
    { label: "EU–US transfers", ga4: "Yes · SCCs + DPF (Google, Nov 2026)", ga360: "Yes · SCCs + DPF (Google, Nov 2026)", adobe: "May transfer to US · SCCs + DPF (Adobe, Nov 2026)", seal: "Analytics data stays in the EU" },
    { label: "Your data & AI", ga4: "Google ecosystem", ga360: "Google ecosystem", adobe: "Adobe ecosystem", seal: "Read-only MCP for your assistant" },
    { label: "Setup", ga4: "Tag plan + CMP", ga360: "Months", adobe: "Months", seal: "5–30 minutes by platform" },
    { label: "Cost", ga4: "Free", ga360: "~$50–175K/yr", adobe: "~$50–200K/yr", seal: "From €499/mo billed annually" },
  ];

  return (
    <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-16 items-end mb-12">
          <div>
            <span className="eyebrow mb-5">The comparison that matters</span>
            <h2 className="h-section mt-5">
              Enterprise-grade data <em>without the enterprise invoice.</em>
            </h2>
          </div>
          <p className="text-body leading-[1.6] text-muted-light max-w-[50ch]">
            GA4 works well when consent rates are high and EU transfers aren&apos;t your
            problem. GA360 and Adobe are serious platforms — with serious invoices.
          </p>
        </div>

        <div className="overflow-x-auto rounded-card border border-line-light">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-paper">
                <th className="p-4 border-b border-line-light w-[18%]"></th>
                <th className="p-4 text-small font-semibold text-ink border-b border-line-light w-[19%]">GA4 (free)</th>
                <th className="p-4 text-small font-semibold text-ink border-b border-line-light w-[19%]">GA360</th>
                <th className="p-4 text-small font-semibold text-ink border-b border-line-light w-[19%]">Adobe Analytics</th>
                <th className="p-4 text-small font-semibold text-ink border-b border-line-light bg-acid-dim w-[25%]">Sealmetrics</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-line-light last:border-b-0">
                  <td className="p-4 font-mono text-label uppercase tracking-[0.08em] text-muted-light font-semibold align-middle">
                    {r.label}
                  </td>
                  <td className="p-4 text-small leading-snug text-ink align-middle">{r.ga4}</td>
                  <td className="p-4 text-small leading-snug text-ink align-middle">{r.ga360}</td>
                  <td className="p-4 text-small leading-snug text-ink align-middle">{r.adobe}</td>
                  <td className="p-4 text-small leading-snug text-ink font-semibold bg-acid-dim align-middle">
                    {r.seal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p
            className="text-ink font-medium leading-[1.35] max-w-[46ch]"
            style={{ fontSize: "var(--text-h3)", letterSpacing: "-0.015em" }}
          >
            The cheapest analytics you can own is <em className="italic-accent">the one that stops one bad budget reallocation.</em>
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-small shrink-0">
            <Link href="/vs-ga4" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
              vs GA4
            </Link>
            <Link href="/vs/ga360" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
              vs GA360
            </Link>
            <Link href="/vs/adobe-analytics" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
              vs Adobe Analytics
            </Link>
            <Link href="/pricing" className="text-brand no-underline border-b border-acid-ink/30 hover:border-acid-ink">
              See full pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   PRIVATE AI · the EU boundary, as a diagram
   ============================================ */
function CrossIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="shrink-0">
      <path d="M3 3l8 8M11 3l-8 8" stroke="var(--color-negative-light)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PrivateAI() {
  return <section className="bg-paper-white py-16 sm:py-20"><div className="mx-auto w-[min(var(--container-mid),calc(100%_-_32px))]"><h2 className="h-section">Your assistant, your processing terms</h2><p>The hosted Sealmetrics MCP server is read-only. Results go to the assistant you connect and are processed under its provider’s terms. Review its processing location and data-use policy.</p></div></section>;
}

/* ============================================
   PAGE
   ============================================ */
export default function WhySealmetricsPage() {
  return (
    <V5Page>
      <Breadcrumbs width={1100} items={[{ label: "Why Sealmetrics" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Why Sealmetrics", url: "/why-sealmetrics" }])} />
      <JsonLd
        data={speakableWebPageSchema({
          url: "/why-sealmetrics",
          name: "Why Sealmetrics — aggregate analytics without persistent identifiers",
          dateModified: "2026-09-21",
        })}
      />
      <JsonLd
        data={statisticClaimSchema({
          text: "40% of inbound traffic had no source/medium attribution in the previous measurement stack.",
          source: "Palladium Hotel Group internal audit on traffic attribution",
          sourceAuthor: "Palladium Hotel Group",
          sourceDate: "2026-04-15",
          url: "/why-sealmetrics",
          numericValue: 40,
          unit: "PERCENT",
        })}
      />
      <JsonLd
        data={statisticClaimSchema({
          text: "35% of bookings recorded in GA4 could not be assigned to the channel that generated them.",
          source: "Palladium Hotel Group bookings attribution gap",
          sourceAuthor: "Palladium Hotel Group",
          sourceDate: "2026-04-15",
          url: "/why-sealmetrics",
          numericValue: 35,
          unit: "PERCENT",
        })}
      />
      <JsonLd
        data={statisticClaimSchema({
          text: "+165% improvement in Cost-per-Search on Display after applying a Sealmetrics-based measurement model on DV360.",
          source: "Palladium Hotel Group DV360 efficiency improvement",
          sourceAuthor: "Palladium Hotel Group",
          sourceDate: "2026-04-15",
          url: "/why-sealmetrics",
          numericValue: 165,
          unit: "PERCENT",
        })}
      />
      <JsonLd
        data={quotationSchema({
          text: "The data Sealmetrics delivers is agnostic, unbiased and neutral. There's no black box.",
          spokenBy: "Toni Andújar",
          spokenByRole: "Digital & Direct Sales Director, Palladium Hotel Group",
          url: "/why-sealmetrics",
        })}
      />

      <Hero />
      <WhereDataDies />
      <ChannelDistortion />
      <CfoObjection />
      <FiveOutcomes />
      <CmoOutcomes />
      <Mechanism />
      <ProofSlab />
      <LogosStrip />
      <ComparisonAnchor />
      <PrivateAI />
      <InstallInSeconds />
      <section className="bg-paper-white border-t border-line-light py-12">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <QuickAnswer>
            <p>
              Sealmetrics is cookieless, aggregate analytics for EU online retail and marketing
              teams that need campaign and revenue reporting without personal identifiers.
              Plausible is a lightweight, open-source analytics product. Its{" "}
              <Link href="https://plausible.io/privacy-focused-web-analytics">
                privacy documentation
              </Link>{" "}
              describes aggregate measurement without persistent identifiers and a 2.5 KB
              gzipped script; its{" "}
              <Link href="https://plausible.io/docs/ecommerce-revenue-tracking">
                product documentation
              </Link>{" "}
              also covers custom events, funnels, user journeys and online retail revenue
              attribution. Plausible therefore should not be reduced to a pageview counter,
              and privacy alone is not a useful dividing line.
            </p>
            <p>
              Choose Plausible for a simple, transparent dashboard, open-source code and
              low-overhead traffic and goal reporting. Evaluate Sealmetrics for an enterprise
              operating model centred on campaign and revenue decisions, EU-hosted processing
              in the EU and supervised analytics workflows. Neither product records every
              interaction or guarantees complete traffic: blockers, implementation errors,
              offline journeys and legal requirements can affect measurement. Compare the
              products on observable events, the reports your team needs, governance, support
              and total operating effort.
            </p>
          </QuickAnswer>
        </div>
      </section>

      <FinalCtaSharedV3
        titleEn={
          <>
            The obvious choice is the one{" "}
            <em className="italic-accent">
              you can verify.
            </em>
          </>
        }
        titleEs={
          <>
            La elección obvia es la que{" "}
            <em className="italic-accent">
              puedes verificar.
            </em>
          </>
        }
        ledeEn="Run Sealmetrics side-by-side with GA4 — one tag or module, 5 to 30 minutes, first 1M events free, in total. If the gap on your own traffic isn't worth acting on, keep GA4."
        ledeEs="Ejecuta Sealmetrics en paralelo con GA4 — un tag o módulo, de 5 a 30 minutos, el primer millón de eventos gratis, en total. Si el gap en tu propio tráfico no justifica actuar, quédate con GA4."
      />
    </V5Page>
  );
}
