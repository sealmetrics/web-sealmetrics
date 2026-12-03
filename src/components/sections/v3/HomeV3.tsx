import { Picture } from "@/components/ui/Picture";
import { ClientLogosGrid } from "./ClientLogos";
import Link from "next/link";
import { PRICING } from "@/lib/content/pricing";
import { DualCTA } from "@/components/homepage/DualCTA";
import { AgenticPlanBand } from "@/components/sections/v3/AgenticPlanV3";

/* La lista de clientes y la rejilla viven en ClientLogos.tsx: una sola
   fuente para ES e EN, que antes tenían censos distintos. */

export function LogosStrip() {
  return (
    <section className="py-14 bg-v5-paper-white border-t border-v5-line-light">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="mb-9">
          {/* h2: this is a top-level <section> heading reused across /about,
              /how-it-works, /pricing and others, where it lands directly under
              the page h1. As an h3 it skipped a level on every one of them. */}
          <h2
            className="font-semibold text-v5-ink tracking-[-0.02em] leading-[1.2]"
            style={{ fontSize: "clamp(20px, 2.2vw, 28px)" }}
          >
            The <em className="italic-accent">single source of truth</em> eCommerce signs against
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.55] text-v5-muted-light max-w-[68ch]">
            <b className="text-v5-ink font-semibold">Dreamplace Hotels</b> measures <b className="text-v5-ink font-semibold">+30% more traffic</b> than GA and attributes <b className="text-v5-ink font-semibold">15–20% more sales</b>, reconciled against their CRM. <b className="text-v5-ink font-semibold">Palladium Hotel Group</b> found <b className="text-v5-ink font-semibold">35% of GA4 bookings without a channel</b> and improved Display CPS by <b className="text-v5-ink font-semibold">+165%</b>.
          </p>
        </div>
        <ClientLogosGrid />
      </div>
    </section>
  );
}

export function LogosSecondary() {
  return (
    <section className="py-14 bg-v5-paper-white border-t border-v5-line-light">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
        <p className="text-center mx-auto max-w-[44rem] mb-8 leading-[1.4] text-v5-ink font-medium"
          style={{ fontSize: "clamp(18px, 2vw, 22px)", letterSpacing: "-0.015em" }}
        >
          Joining <em className="italic-accent">hotel groups, DTC brands and media companies</em> — hundreds of European teams measuring what actually happened.
        </p>
        <ClientLogosGrid />
      </div>
    </section>
  );
}


/* ============================================
   VALUE PROP · 3-minute audit strip
   ============================================ */
export function ValueProp4Min() {
  return (
    <section className="bg-v5-night text-white py-14 border-t border-v5-line-light">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 grid md:grid-cols-[1fr_auto] gap-7 md:gap-12 items-center">
        <div>
          <span className="inline-block bg-brand text-v5-ink font-mono text-[11px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-v5 mb-3.5">
            3-minute audit
          </span>
          <p
            className="text-white font-semibold leading-[1.2] tracking-[-0.025em] max-w-[32ch]"
            style={{ fontSize: "clamp(24px, 3vw, 34px)" }}
          >
            In 3 minutes, find out{" "}
            <em
              className="italic font-medium"
              style={{ color: "#E8B84B", fontStyle: "italic" }}
            >
              how much of your sales
            </em>{" "}
            your analytics is missing.
          </p>
          <p className="mt-3 font-mono text-[13px] tracking-[0.04em] text-white/60">
            Your own site · your real gap · no install · no commitment
          </p>
        </div>
        <Link
          href="/audit"
          className="inline-flex items-center gap-2 bg-v5-warn text-v5-ink px-8 py-4 rounded-v5-pill text-[15px] font-semibold no-underline hover:brightness-105 transition"
          style={{ backgroundColor: "#E8B84B" }}
        >
          Start the 3-minute audit →
        </Link>
      </div>
    </section>
  );
}

/* ============================================
   COMPARE · Palladium Hotel Group finding + Patterns
   ============================================ */
export function CompareSection() {
  return (
    <section className="py-28 bg-white border-t border-v5-line-light">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-14">
          <div>
            <span className="eyebrow mb-5">The finding that changed the conversation</span>
            <h2 className="h-section mt-5">
              Half of your traffic isn&apos;t mis-attributed.{" "}
              <em>It isn&apos;t there at all.</em>
            </h2>
          </div>
          <p className="text-[18px] leading-[1.55] text-v5-muted-light max-w-[54ch]">
            When Palladium Hotel Group compared Sealmetrics against their full stack — Meta Pixel, Google Ads, Analytics, their CRM — they discovered 40% of their inbound traffic had no attribution. Not mis-tagged. Not in &ldquo;direct&rdquo;. Source and medium simply lost in transit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <article className="bg-white border border-v5-line-light rounded-v5 p-10 md:p-12 flex flex-col justify-between min-h-[460px]">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-sm bg-v5-negative-light shrink-0" />
                <h3
                  className="font-semibold text-v5-ink leading-[1.15] tracking-[-0.015em]"
                  style={{ fontSize: "clamp(20px, 2vw, 26px)" }}
                >
                  Conventional stack
                </h3>
              </div>
              <div
                className="font-semibold leading-[0.88] tracking-[-0.045em] mt-6 text-warm-300 tabular-nums"
                style={{ fontSize: "clamp(100px, 13vw, 180px)" }}
              >
                40<span className="text-[0.5em] text-v5-muted-light ml-1 align-top relative top-[0.3em] font-normal">%</span>
              </div>
              <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-v5-muted-light font-semibold mb-7 mt-1.5">
                of traffic with no attribution · source/medium lost
              </div>
            </div>
            <p className="text-[17px] text-v5-ink leading-[1.5] max-w-[40ch]">
              Every report — brand, agency, dashboard — is built on the share that survived cookie walls, sampling and platform bias. Every budget decision, defended on a fraction of what actually happened.
            </p>
            <div className="mt-6 pt-5 border-t border-v5-line-light font-mono text-[11px] uppercase tracking-[0.08em] text-v5-muted-light font-semibold">
              Source · Palladium Hotel Group internal audit · April 2026
            </div>
          </article>

          <article
            className="bg-v5-night text-white border border-ink rounded-v5 p-10 md:p-12 flex flex-col justify-between min-h-[460px] relative overflow-hidden"
          >
            <div
              aria-hidden
              className="absolute pointer-events-none"
              style={{
                right: -100,
                top: -100,
                width: 320,
                height: 320,
                borderRadius: "50%",
                background: "radial-gradient(circle,rgba(45,139,109,0.35),transparent 70%)",
              }}
            />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-sm bg-brand shrink-0" />
                <h3
                  className="font-semibold text-white leading-[1.15] tracking-[-0.015em]"
                  style={{ fontSize: "clamp(20px, 2vw, 26px)" }}
                >
                  With <em className="italic font-medium" style={{ color: "#E8B84B", fontStyle: "italic" }}>Sealmetrics</em> · neutrally observed
                </h3>
              </div>
              <div
                className="font-semibold leading-[0.88] tracking-[-0.045em] mt-6 text-white tabular-nums"
                style={{ fontSize: "clamp(100px, 13vw, 180px)" }}
              >
                100<span className="text-[0.5em] text-white/60 ml-1 align-top relative top-[0.3em] font-normal">%</span>
              </div>
              <div className="font-mono text-[12px] uppercase tracking-[0.1em] text-white/60 font-semibold mb-7 mt-1.5">
                of events observed · 35% of GA4 bookings had no channel
              </div>
            </div>
            <p className="text-[17px] text-white/85 leading-[1.5] max-w-[40ch] relative">
              <b className="text-v5-warn font-semibold">&ldquo;The data is agnostic, unbiased, neutral. There&apos;s no black box.&rdquo;</b>{" "}
              The number every stakeholder signs against — because it has no ad inventory to sell and nothing to inflate.
            </p>
            <div className="mt-6 pt-5 border-t border-white/15 font-mono text-[11px] uppercase tracking-[0.08em] text-white/50 font-semibold relative">
              Quote · Toni Andújar · Digital &amp; Direct Sales Director · Palladium Hotel Group
            </div>
          </article>
        </div>

        <p
          className="text-center mx-auto mt-10 text-v5-ink font-medium leading-[1.3] max-w-[32ch]"
          style={{ fontSize: "clamp(22px, 2.4vw, 30px)", letterSpacing: "-0.02em" }}
        >
          The difference isn&apos;t a margin of error. <em>It&apos;s half of your decisions.</em>
        </p>

        {/* Patterns strip */}
        <div className="mt-14 pt-10 border-t border-v5-line-light">
          <h3
            className="font-semibold text-v5-ink tracking-[-0.02em] leading-[1.2] mb-8"
            style={{ fontSize: "clamp(24px, 2.6vw, 34px)" }}
          >
            Patterns we see <em className="italic-accent">across European brands</em> we audit
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { n: "+165%", em: "165", l: "Cost-per-Search improvement on Display", src: "Palladium Hotel Group · DV360" },
              { n: "40%", em: "40", l: "Of traffic with no attribution before", src: "Palladium Hotel Group · 2026 audit" },
              { n: "35%", em: "35", l: "Of bookings unattributed in GA4", src: "Palladium Hotel Group · 2026 audit" },
              { n: "30–70%", em: "70", l: "More traffic observed vs GA", src: "Cross-industry average" },
            ].map((p) => (
              <div key={p.l} className="p-5 bg-white border border-v5-line-light rounded-v5">
                <div className="text-[26px] font-semibold tracking-[-0.025em] text-v5-ink tabular-nums">
                  {p.n}
                </div>
                <div className="text-[13px] text-v5-ink font-medium leading-[1.4] mt-1.5">
                  {p.l}
                </div>
                <div className="font-mono text-[10px] text-v5-muted-light uppercase tracking-[0.1em] font-semibold mt-1.5">
                  {p.src}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Four tools, four truths */}
        <div className="mt-16 pt-10 border-t border-v5-line-light">
          <h3
            className="font-semibold text-v5-ink tracking-[-0.02em] leading-[1.2] mb-4"
            style={{ fontSize: "clamp(24px, 2.6vw, 34px)" }}
          >
            Four tools. Four different numbers. <em className="italic-accent">One reason why.</em>
          </h3>
          <p className="text-[16px] leading-[1.6] text-v5-muted-light max-w-[62ch] mb-8">
            Every number in your weekly reporting comes from a tool that has a financial stake in what it reports. Three of the four below either sell ad inventory or live inside a company that does. The fourth doesn&apos;t — which is exactly why brand, finance and agencies can sign against it.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Sells its own ads", name: "Meta Ads", bias: "Reports with Meta's bias. Attributes the maximum possible to Meta campaigns — because every claimed conversion justifies the next ad euro.", dark: false },
            { label: "Sells its own ads", name: "Google Ads", bias: "Reports with Google's bias. Inflates last-click toward paid search, because paid search is the inventory Google is selling you.", dark: false },
            { label: "Lives inside Google", name: "Google Analytics", bias: "Not sold as an ad product, but part of Google's ecosystem. Samples above threshold. Models what consent-rejection removes.", dark: false },
            { label: "Sells no inventory", name: "Sealmetrics", bias: "No ad business. No channel to favour. Measures what actually happened — which is why agencies, brand and CFO can sign the same number.", dark: true },
          ].map((t) => (
            <div
              key={t.name}
              className={`p-7 rounded-v5 border flex flex-col gap-2.5 ${
                t.dark
                  ? "bg-v5-night text-white border-ink relative overflow-hidden"
                  : "bg-v5-paper border-v5-line-light"
              }`}
            >
              {t.dark && (
                <span
                  aria-hidden
                  className="absolute pointer-events-none"
                  style={{
                    right: -40,
                    top: -40,
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    background: "radial-gradient(circle,rgba(45,139,109,0.4),transparent 70%)",
                  }}
                />
              )}
              <div className={`font-mono text-[10px] uppercase tracking-[0.12em] font-semibold relative ${t.dark ? "text-brand-soft" : "text-v5-muted-light"}`}>
                {t.label}
              </div>
              <div className="text-[20px] font-semibold tracking-[-0.02em] relative">{t.name}</div>
              <div className={`text-[13px] leading-[1.5] mt-1 relative ${t.dark ? "text-white/75" : "text-v5-muted-light"}`}>
                {t.bias}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FEATURED CASE · Palladium Hotel Group spotlight
   ============================================ */
const FEATURED_COPY = {
  en: {
    badge: "Featured case",
    badgeMeta: "April 2026 · Hotels · Spain",
    headline: <>From <em className="italic font-medium" style={{ color: "#E8B84B", fontStyle: "italic" }}>40% blind traffic</em> to{" "}
      <em className="italic font-medium" style={{ color: "#E8B84B", fontStyle: "italic" }}>+165%</em> Display efficiency.</>,
    lede: "Palladium Hotel Group rebuilt their measurement stack on Sealmetrics. One number every stakeholder — brand, agencies, departments — signs against.",
    metrics: [
      { n: "40%", l: "traffic that was invisible to GA4" },
      { n: "35%", l: "GA4 bookings without a channel" },
      { n: "+165%", l: "Display CPS improvement on DV360" },
    ],
    quote: "The data Sealmetrics delivers is agnostic, unbiased and neutral. There's no black box.",
    quoteRole: "Digital & Direct Sales Director · Palladium Hotel Group",
    readFull: "Read the full case study",
    caseUrl: "/case-studies/palladium-hotel-group",
  },
  es: {
    badge: "Caso destacado",
    badgeMeta: "Abril 2026 · Hoteles · España",
    headline: <>De <em className="italic font-medium" style={{ color: "#E8B84B", fontStyle: "italic" }}>40% de tráfico ciego</em> a{" "}
      <em className="italic font-medium" style={{ color: "#E8B84B", fontStyle: "italic" }}>+165%</em> de eficiencia en Display.</>,
    lede: "Palladium Hotel Group reconstruyó su stack de medición sobre Sealmetrics. Un único número que cada stakeholder — marca, agencias, departamentos — firma como referencia.",
    metrics: [
      { n: "40%", l: "del tráfico era invisible para GA4" },
      { n: "35%", l: "reservas de GA4 sin canal" },
      { n: "+165%", l: "mejora Display CPS en DV360" },
    ],
    quote: "Los datos que da Sealmetrics son agnósticos, no están sesgados y son neutrales. No hay caja negra.",
    quoteRole: "Director Digital y Venta Directa · Palladium Hotel Group",
    readFull: "Leer el caso completo",
    caseUrl: "/es/case-studies/palladium-hotel-group",
  },
} as const;

export function FeaturedCase({ locale = "en" }: { locale?: "en" | "es" }) {
  const c = FEATURED_COPY[locale];
  return (
    <section
      id="featured-case"
      className="py-24 md:py-32 bg-v5-night text-white border-t border-v5-line-light relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          right: -160,
          top: -160,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(45,139,109,0.32),transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          left: -180,
          bottom: -180,
          width: 460,
          height: 460,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(232,184,75,0.16),transparent 70%)",
        }}
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 relative">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="inline-flex items-center gap-3 bg-white/8 border border-white/15 rounded-full px-4 py-1.5 text-[12px] text-white/80 mb-7 backdrop-blur-sm">
            <span className="bg-v5-warn text-v5-ink px-2 py-0.5 rounded text-[10px] font-semibold font-mono tracking-[0.08em] uppercase">
              {c.badge}
            </span>
            <span className="font-mono uppercase tracking-[0.08em]">
              {c.badgeMeta}
            </span>
          </span>

          <Picture
            src="/logos/clients/palladium.svg"
            alt="Palladium Hotel Group"
            width={320}
            height={70}
            className="h-14 md:h-16 w-auto object-contain mb-8 brightness-0 invert"
          />

          <h2
            className="font-semibold leading-[1.05] tracking-[-0.025em] max-w-[24ch]"
            style={{ fontSize: "clamp(34px, 5vw, 64px)" }}
          >
            {c.headline}
          </h2>
          <p className="mt-7 text-[17px] md:text-[19px] leading-[1.55] text-white/75 max-w-[62ch]">
            {c.lede}
          </p>
        </div>

        {/* Big metric tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {c.metrics.map((s) => (
            <div
              key={s.l}
              className="bg-white/5 border border-white/15 rounded-v5-lg p-8 md:p-10 backdrop-blur-sm"
            >
              <p
                className="font-semibold tracking-[-0.035em] tabular-nums leading-none text-white"
                style={{ fontSize: "clamp(54px, 7vw, 84px)" }}
              >
                {s.n}
              </p>
              <p className="text-[14.5px] text-white/70 mt-4 leading-[1.45]">{s.l}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <blockquote className="max-w-[820px] mx-auto text-center">
          <p
            className="text-white italic font-medium leading-[1.35] tracking-[-0.02em]"
            style={{ fontSize: "clamp(22px, 2.6vw, 32px)" }}
          >
            &ldquo;{c.quote}&rdquo;
          </p>
          <footer className="mt-6 font-mono text-[12px] uppercase tracking-[0.1em] text-white/60 font-semibold">
            — <strong className="text-white">Toni Andújar</strong> · {c.quoteRole}
          </footer>
        </blockquote>

        <div className="mt-12 flex flex-col items-center gap-5">
          <DualCTA locale={locale} variant="dark" />
          <Link
            href={c.caseUrl}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white no-underline border-b border-white/30 hover:border-white pb-0.5"
          >
            {c.readFull} <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function CaseCard({
  client,
  sector,
  quote,
  cite,
  stats,
}: {
  client: string;
  sector: string;
  quote: React.ReactNode;
  cite: string;
  stats: { n: string; l: string }[];
}) {
  return (
    <article className="bg-white border border-v5-line-light rounded-v5 p-8 flex flex-col gap-4">
      <header className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-v5-line-light">
        <span className="text-[17px] font-semibold text-v5-ink tracking-[-0.015em]">{client}</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-v5-muted-light font-semibold">
          {sector}
        </span>
      </header>
      <blockquote className="text-[18px] leading-[1.4] tracking-[-0.01em] text-v5-ink font-medium">
        {quote}
        <cite className="block mt-2.5 not-italic font-mono text-[11px] uppercase tracking-[0.08em] text-v5-muted-light font-semibold">
          {cite}
        </cite>
      </blockquote>
      <div className="grid grid-cols-2 gap-3.5 pt-4 border-t border-v5-line-light">
        {stats.map((s) => (
          <div key={s.n}>
            <div className="text-[28px] font-semibold tracking-[-0.03em] text-brand leading-none tabular-nums">
              {s.n}
            </div>
            <div className="text-[12.5px] leading-[1.45] text-v5-muted-light mt-1.5">{s.l}</div>
          </div>
        ))}
      </div>
    </article>
  );
}

/* ============================================
   SOCIAL PROOF BAND · 2.2 · post-hero credibility
   ============================================ */
export function SocialProofBand() {
  return (
    <section className="bg-v5-paper-white border-t border-v5-line-light py-14">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <div className="bg-white border border-v5-line-light rounded-v5-lg p-8 md:p-12 grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-start">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-v5-muted-light font-semibold">
              Featured proof
            </span>
            <span className="text-[17px] font-semibold text-v5-ink tracking-[-0.015em]">
              Palladium Hotel Group
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-v5-muted-light">
              Hotels · eCommerce · Spain
            </span>
          </div>
          <div>
            <p
              className="text-v5-ink font-medium leading-[1.35] tracking-[-0.015em]"
              style={{ fontSize: "clamp(20px, 2vw, 26px)" }}
            >
              Found <em className="italic-accent">35% of GA4 bookings</em> with no channel and improved Display Cost-per-Search by <em className="italic-accent">+165%</em>. Same budget. Zero extra euros. Just the right data.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-7 pt-6 border-t border-v5-line-light">
              {[
                { n: "35%", l: "GA4 bookings without a channel" },
                { n: "+165%", l: "Display CPC improvement" },
                { n: "€0", l: "Extra spend" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-[26px] font-semibold tracking-[-0.025em] text-v5-ink tabular-nums leading-none">
                    {s.n}
                  </div>
                  <div className="text-[12.5px] text-v5-muted-light mt-2 leading-[1.4]">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/case-studies/palladium-hotel-group"
              className="inline-flex items-center gap-1.5 mt-6 text-[14px] font-semibold text-v5-ink no-underline border-b border-v5-line-light-2 hover:border-ink"
            >
              Read the full case study <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   PROBLEM SECTION · 2.3 · one impactful headline + datapoint
   ============================================ */
const PROBLEM_COPY = {
  en: {
    headline: <>of your traffic is <em className="italic-accent">invisible to GA4.</em></>,
    body: "Consent banners block most of your data. You're making decisions with a fraction of reality — and your CFO is starting to notice.",
  },
  es: {
    headline: <>de tu tráfico es <em className="italic-accent">invisible para GA4.</em></>,
    body: "Los banners de consentimiento bloquean la mayoría de tus datos. Estás tomando decisiones con una fracción de la realidad — y tu CFO empieza a notarlo.",
  },
} as const;

export function ProblemSection({ locale = "en" }: { locale?: "en" | "es" }) {
  const c = PROBLEM_COPY[locale];
  return (
    <section className="bg-white border-t border-v5-line-light py-20 md:py-24">
      <div className="max-w-[900px] mx-auto px-5 sm:px-10 text-center">
        <p
          className="font-semibold text-v5-ink leading-[1.05] tracking-[-0.025em]"
          style={{ fontSize: "clamp(34px, 5vw, 60px)" }}
        >
          <span className="text-v5-negative-light">62%</span> {c.headline}
        </p>
        <p className="mt-6 text-[17px] md:text-[18.5px] leading-[1.6] text-v5-muted-light max-w-[58ch] mx-auto">
          {c.body}
        </p>
      </div>
    </section>
  );
}

/* ============================================
   HOW TO START · 2.4 · 3-step setup
   ============================================ */
const STEPS_COPY = {
  en: {
    eyebrow: "How to start",
    headline: <>5 to 30 minutes to see your <em>real traffic.</em></>,
    lede: "No migration. No consent loss. No data team required. A script or a module on your CMS, installed in 5 to 30 minutes depending on the platform.",
    stepLabel: "Step",
    times: ["5–30 min", "Once installed", "Week 1"],
    titles: ["Paste our 846 bytes script", "See real data", "Unlock your real ROAs"],
    bodies: [
      "Activate our module on your CMS or paste the pixel via Tag Manager. No engineering ticket, no deployment.",
      "Visits, products, add-to-cart, checkout, purchase — all flowing into your dashboard from the first second. No consent-driven data loss, designed for GDPR.",
      "See the visits GA4 hides from you — 29% on one Shopify store. Reallocate paid media on data that matches Shopify. Defend every euro in front of finance.",
    ],
    primaryCta: "Start free",
    secondaryCta: "See your GA4 gap first",
    foot: "First 1M events free · 5–30 min setup by platform · Worth a look before next quarter's budget",
  },
  es: {
    eyebrow: "Cómo empezar",
    headline: <>De 5 a 30 minutos para ver tu <em>tráfico real.</em></>,
    lede: "Sin migración. Sin pérdida por consentimiento. Sin equipo de data. Un script o un módulo en tu CMS, instalado en 5 a 30 minutos según la plataforma.",
    stepLabel: "Paso",
    times: ["5–30 min", "Una vez instalado", "Semana 1"],
    titles: ["Pega nuestro script de 846 bytes", "Ve datos reales", "Desbloquea tu ROAS real"],
    bodies: [
      "Activa nuestro módulo en tu CMS o pega el pixel vía Tag Manager. Sin ticket de ingeniería, sin deployment.",
      "Visitas, productos, add-to-cart, checkout, compra — todo fluyendo a tu dashboard desde el primer segundo. Sin pérdida por consentimiento, diseñada para el RGPD.",
      "Ve las visitas que GA4 te oculta — el 29% en una tienda Shopify. Reasigna paid media sobre datos que cuadran con Shopify. Defiende cada euro frente a finanzas.",
    ],
    primaryCta: "Empieza gratis",
    secondaryCta: "Ver tu gap GA4 primero",
    foot: "1M de eventos gratis · Setup en 5–30 min según plataforma · Antes del próximo presupuesto",
  },
} as const;

export function SolutionStepsPLG({ locale = "en" }: { locale?: "en" | "es" }) {
  const c = STEPS_COPY[locale];
  return (
    <section id="how" className="bg-v5-paper border-t border-v5-line-light py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-14">
          <div>
            <span className="eyebrow mb-5">{c.eyebrow}</span>
            <h2 className="h-section mt-5">{c.headline}</h2>
          </div>
          <p className="text-[18px] leading-[1.55] text-v5-muted-light max-w-[54ch]">{c.lede}</p>
        </div>

        <ol className="grid md:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <li
              key={i}
              className="bg-white border border-v5-line-light rounded-v5 p-8 flex flex-col gap-3 min-h-[260px]"
            >
              <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-brand">
                {c.stepLabel} {String(i + 1).padStart(2, "0")}
              </span>
              <span className="inline-flex self-start px-2.5 py-1 bg-brand-soft text-brand-hover font-mono text-[10px] font-bold uppercase tracking-[0.08em] rounded">
                {c.times[i]}
              </span>
              <h3 className="text-[22px] font-semibold tracking-[-0.025em] leading-[1.2] mt-2">
                {c.titles[i]}
              </h3>
              <p className="text-[14.5px] leading-[1.55] text-v5-muted-light mt-auto">{c.bodies[i]}</p>
            </li>
          ))}
        </ol>

        <div data-md="skip" className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="https://my.sealmetrics.com/register"
            className="inline-flex items-center gap-2 px-7 py-4 bg-v5-night text-white rounded-v5-pill text-[15px] font-semibold no-underline hover:-translate-y-px transition-colors"
          >
            {c.primaryCta} <span>→</span>
          </a>
          <a
            href="#ga4-gap"
            className="inline-flex items-center gap-2 px-7 py-4 border border-v5-line-light-2 text-v5-ink rounded-v5-pill text-[15px] font-semibold no-underline hover:bg-v5-paper transition-colors"
          >
            {c.secondaryCta} <span>→</span>
          </a>
        </div>

        <p className="mt-5 text-center font-mono text-[12px] text-v5-muted-light uppercase tracking-[0.08em]">
          {c.foot}
        </p>
      </div>
    </section>
  );
}

/* ============================================
   FOUR PILLARS · 2.5 · condensed inline trust badges
   ============================================ */
const PILLARS_COPY = {
  en: ["Ad arbitrage", "Neutral data", "Inventory audit", "Margin protection"],
  es: ["Arbitraje publicitario", "Dato neutral", "Auditoría de inventario", "Protección de margen"],
} as const;

export function FourPillars({ locale = "en" }: { locale?: "en" | "es" }) {
  const pillars = PILLARS_COPY[locale];

  return (
    <section className="py-10 border-y border-v5-line-light bg-v5-paper-white">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 flex flex-wrap justify-center gap-x-10 gap-y-4 items-center">
        {pillars.map((p) => (
          <span
            key={p}
            className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-v5-ink"
          >
            <span className="w-2 h-2 rounded-sm bg-brand shrink-0" />
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ============================================
   GAP CALCULATOR CTA · 2.6 · functional signup
   ============================================ */
export function GapCalculatorCTA() {
  return (
    <section className="bg-v5-paper border-t border-v5-line-light py-24">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <div className="bg-white border border-v5-line-light rounded-v5-lg p-10 md:p-14 text-center">
          <span className="eyebrow mb-5 justify-center" style={{ display: "inline-flex" }}>
            60-second gap report
          </span>
          <h2 className="h-section mt-5 mx-auto" style={{ maxWidth: "22ch" }}>
            How much traffic are you losing? <em>Find out in 60 seconds.</em>
          </h2>
          <p className="text-[17px] leading-[1.6] text-v5-muted-light mt-5 mx-auto max-w-[58ch]">
            Enter your domain. We estimate your real data gap based on country, industry and average consent rate. Instant report. No signup. No call.
          </p>

          <form
            action="/data-loss-calculator"
            method="get"
            className="mt-9 mx-auto max-w-[520px] flex flex-col sm:flex-row gap-3"
          >
            <input
              name="domain"
              type="text"
              placeholder="yourdomain.com"
              aria-label="Your domain"
              className="flex-1 px-5 py-4 border border-v5-line-light-2 rounded-v5 bg-white text-[15px] text-v5-ink placeholder:text-v5-muted-light focus:outline-none focus:border-ink"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-v5-night text-white rounded-v5-pill text-[15px] font-semibold hover:-translate-y-px transition-colors"
            >
              Get my gap report <span>→</span>
            </button>
          </form>

          <p className="mt-5 font-mono text-[11px] text-v5-muted-light uppercase tracking-[0.08em]">
            Country · Industry · Consent rate · Estimated traffic loss
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FINAL URGENCY · 2.8 · close with stakes
   ============================================ */
const URGENCY_COPY = {
  en: {
    eyebrow: "The bleed is daily",
    headline: <>The average eCommerce loses 58% of its data.{" "}
      <em className="italic font-medium" style={{ color: "#E8B84B", fontStyle: "italic" }}>How many more days?</em>
    </>,
    body: "Every day without Sealmetrics means pageviews you don't see, conversions you can't attribute, and budget you waste. Consent rates fall every quarter. Direction is unambiguous: less real data, more statistical fiction.",
    foot: "First 1M events free · No card · 5–30 min setup by platform",
  },
  es: {
    eyebrow: "La sangría es diaria",
    headline: <>El eCommerce medio pierde el 58% de sus datos.{" "}
      <em className="italic font-medium" style={{ color: "#E8B84B", fontStyle: "italic" }}>¿Cuántos días más?</em>
    </>,
    body: "Cada día sin Sealmetrics son pageviews que no ves, conversiones que no atribuyes y presupuesto que tiras. Las tasas de consentimiento bajan cada trimestre. La dirección es clara: menos dato real, más ficción estadística.",
    foot: "1M de eventos gratis · Sin tarjeta · Setup en 5–30 min según plataforma",
  },
} as const;

export function FinalUrgencyV3({ locale = "en" }: { locale?: "en" | "es" }) {
  const c = URGENCY_COPY[locale];
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-10">
        <div className="bg-v5-night text-white rounded-v5-lg px-10 md:px-16 py-16 md:py-20 text-center relative overflow-hidden">
          <div
            aria-hidden
            className="absolute pointer-events-none"
            style={{
              right: -120,
              top: -120,
              width: 360,
              height: 360,
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(181,66,59,0.28),transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="absolute pointer-events-none"
            style={{
              left: -120,
              bottom: -120,
              width: 360,
              height: 360,
              borderRadius: "50%",
              background: "radial-gradient(circle,rgba(45,139,109,0.32),transparent 70%)",
            }}
          />
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-5 relative">
            {c.eyebrow}
          </p>
          <h2
            className="text-white font-semibold leading-[1.08] tracking-[-0.03em] mx-auto max-w-[28ch] relative"
            style={{ fontSize: "clamp(30px, 4.2vw, 50px)" }}
          >
            {c.headline}
          </h2>
          <p className="text-white/75 text-[16.5px] leading-[1.6] mt-7 mb-8 mx-auto max-w-[58ch] relative">
            {c.body}
          </p>

          <DualCTA locale={locale} variant="dark" className="justify-center" />
          <p className="mt-6 font-mono text-[11px] text-white/55 uppercase tracking-[0.08em] relative">
            {c.foot}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   PRICING PLG · 2.7 · annual default, monthly secondary
   ============================================ */
const PRICING_COPY = {
  en: {
    eyebrow: "Pricing",
    headline: <>Start measuring <em>reality.</em></>,
    lede: "Annual billing — two months free vs monthly. Self-serve on Growth and Scale. Enterprise is custom-quoted. Every plan includes the same data architecture: no consent-driven data loss, last-click attribution, EU-hosted in Dublin.",
    mostPopular: "Most popular",
    perMo: "/mo",
    twoMonthsFree: "2 mo free",
    billedAnnually: (total: string) => `Billed annually · ${total}/yr`,
    monthlyAlt: (m: string) => `or ${m}/mo billed monthly`,
    lessThanLost: <>Less than what you lose in <em className="italic-accent">one day</em> of incomplete data.</>,
    trial: "First 1M events free · No card",
    customLabel: "Custom",
    customSub: "Annual or custom terms",
    growthBlurb: "For teams that want to see their real data.",
    scaleBlurb: "For serious eCommerce that needs the data to decide.",
    enterpriseBlurb: "For portfolio brands or custom integration needs.",
    growthFeatures: (m: number) => [`${m}M human events / month`, "3 domains", "Full MCP + BigQuery + API", "GA4 side-by-side comparison", "Email support"],
    scaleFeatures: (m: number) => [`${m}M human events / month`, "10 domains", "Everything in Growth", "Priority support", "One onboarding session"],
    enterpriseFeatures: ["Unlimited events", "BI & data warehouse integration", "Private AI — exclusive, not shared", "99.9% SLA", "Dedicated account manager"],
    cta: "Start free",
    enterpriseCta: "Talk to us",
    quote: <>&ldquo;The data Sealmetrics delivers is agnostic, unbiased and neutral. There&apos;s no black box.&rdquo; <span className="not-italic font-semibold text-v5-ink">— Toni Andújar, Palladium Hotel Group</span></>,
    foot: <>For reference: <b className="text-v5-ink font-semibold">GA360 is quote-based from around $50,000/year</b>. <b className="text-v5-ink font-semibold">Adobe Analytics from around $50,000</b>. Sealmetrics gives you enterprise-grade data without the enterprise contract.</>,
    demoHref: "/demo",
  },
  es: {
    eyebrow: "Precios",
    headline: <>Empieza a medir la <em>realidad.</em></>,
    lede: "Facturación anual — dos meses gratis frente a mensual. Self-serve en Growth y Scale. Enterprise se cotiza a medida. Todos los planes incluyen la misma arquitectura: sin pérdida por consentimiento, atribución last-click, alojado en Dublín.",
    mostPopular: "El más popular",
    perMo: "/mes",
    twoMonthsFree: "2 meses gratis",
    billedAnnually: (total: string) => `Anual · ${total}/año`,
    monthlyAlt: (m: string) => `o ${m}/mes con facturación mensual`,
    lessThanLost: <>Menos que lo que pierdes en <em className="italic-accent">un solo día</em> de datos incompletos.</>,
    trial: "1M de eventos gratis · Sin tarjeta",
    customLabel: "A medida",
    customSub: "Anual o términos custom",
    growthBlurb: "Para equipos que quieren ver su dato real.",
    scaleBlurb: "Para eCommerce serio que decide con dato real.",
    enterpriseBlurb: "Para marcas portfolio o necesidades de integración custom.",
    growthFeatures: (m: number) => [`${m}M eventos humanos / mes`, "3 dominios", "MCP + BigQuery + API completos", "Comparativa GA4 lado a lado", "Soporte por email"],
    scaleFeatures: (m: number) => [`${m}M eventos humanos / mes`, "10 dominios", "Todo lo de Growth", "Soporte prioritario", "1 sesión de onboarding"],
    enterpriseFeatures: ["Eventos ilimitados", "Integración BI y data warehouse", "Private AI — exclusiva, no compartida", "SLA 99,9%", "Account manager dedicado"],
    cta: "Empieza gratis",
    enterpriseCta: "Habla con nosotros",
    quote: <>&ldquo;Los datos que da Sealmetrics son agnósticos, no están sesgados y son neutrales. No hay caja negra.&rdquo; <span className="not-italic font-semibold text-v5-ink">— Toni Andújar, Palladium Hotel Group</span></>,
    foot: <>De referencia: <b className="text-v5-ink font-semibold">GA360 va por presupuesto desde unos 50.000$/año</b>. <b className="text-v5-ink font-semibold">Adobe Analytics desde unos 50.000$</b>. Sealmetrics te da dato enterprise sin contrato enterprise.</>,
    demoHref: "/es/demo",
  },
} as const;

export function PricingPLG({ locale = "en" }: { locale?: "en" | "es" }) {
  const c = PRICING_COPY[locale];
  const plans = [
    {
      name: "Growth",
      annualPerMonth: PRICING.growth.annual,
      annualTotal: PRICING.growth.annual * 12,
      monthly: PRICING.growth.monthly,
      events: PRICING.growth.eventsMillions,
      blurb: c.growthBlurb,
      features: c.growthFeatures(PRICING.growth.eventsMillions),
      cta: c.cta,
      href: "https://my.sealmetrics.com/register",
      featured: true,
      type: "register" as const,
    },
    {
      name: "Scale",
      annualPerMonth: PRICING.scale.annual,
      annualTotal: PRICING.scale.annual * 12,
      monthly: PRICING.scale.monthly,
      events: PRICING.scale.eventsMillions,
      blurb: c.scaleBlurb,
      features: c.scaleFeatures(PRICING.scale.eventsMillions),
      cta: c.cta,
      href: "https://my.sealmetrics.com/register",
      featured: false,
      type: "register" as const,
    },
    {
      name: "Enterprise",
      annualPerMonth: null,
      annualTotal: null,
      monthly: null,
      events: null,
      blurb: c.enterpriseBlurb,
      features: c.enterpriseFeatures as unknown as string[],
      cta: c.enterpriseCta,
      href: c.demoHref,
      featured: false,
      type: "demo" as const,
    },
  ];

  return (
    <section id="pricing" className="bg-v5-paper border-t border-v5-line-light py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="max-w-[44rem] mx-auto text-center mb-14">
          <span className="eyebrow mb-5 justify-center" style={{ display: "inline-flex" }}>
            {c.eyebrow}
          </span>
          <h2 className="h-section mt-5 mx-auto text-center">
            {c.headline}
          </h2>
          <p className="text-[18px] leading-[1.6] text-v5-muted-light mt-5">
            {c.lede}
          </p>
        </div>

        {/* Free, LLM-provisioned entry tier */}
        <AgenticPlanBand
          locale={locale}
          embedded
          ctaHref={locale === "es" ? "/es/pricing#agentic-setup" : "/pricing#agentic-setup"}
        />

        <div className="grid md:grid-cols-3 gap-4 items-stretch">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`rounded-v5 p-8 flex flex-col bg-white relative ${
                p.featured ? "border-2 border-brand shadow-[0_8px_32px_-12px_rgba(45,139,109,0.25)]" : "border border-v5-line-light"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-v5-ink font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] px-3 py-1 rounded-v5">
                  {c.mostPopular}
                </span>
              )}
              <header className="pb-5 border-b border-v5-line-light mb-5">
                <h3 className="text-[24px] font-semibold tracking-[-0.01em] mb-2">{p.name}</h3>
                <p className="text-[14px] text-v5-muted-light leading-[1.5] mb-5">{p.blurb}</p>

                {p.annualPerMonth !== null ? (
                  <>
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className="font-semibold tracking-[-0.025em] leading-none tabular-nums text-v5-ink"
                        style={{ fontSize: "clamp(36px, 4vw, 44px)" }}
                      >
                        €{p.annualPerMonth.toLocaleString(locale === "es" ? "es-ES" : "en-US")}
                      </span>
                      <span className="text-[15px] text-v5-muted-light">{c.perMo}</span>
                      <span className="ml-2 inline-flex items-center bg-brand-soft text-brand-hover font-mono text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-1 rounded">
                        {c.twoMonthsFree}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-v5-muted-light mt-2">
                      {c.billedAnnually(`€${p.annualTotal!.toLocaleString(locale === "es" ? "es-ES" : "en-US")}`)}
                    </div>
                    <div className="font-mono text-[10.5px] text-v5-muted-light mt-1.5 opacity-70">
                      {c.monthlyAlt(`€${p.monthly!.toLocaleString(locale === "es" ? "es-ES" : "en-US")}`)}
                    </div>
                    <p className="text-[12px] text-v5-muted-light mt-3 leading-[1.4]">
                      {c.lessThanLost}
                    </p>
                    <p className="text-[12px] font-semibold text-brand mt-2">
                      {c.trial}
                    </p>
                  </>
                ) : (
                  <>
                    <div
                      className="font-semibold tracking-[-0.025em] leading-none tabular-nums text-v5-ink"
                      style={{ fontSize: "clamp(36px, 4vw, 44px)" }}
                    >
                      {c.customLabel}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-v5-muted-light mt-2">
                      {c.customSub}
                    </div>
                  </>
                )}
              </header>

              <ul className="flex flex-col gap-2 mb-7 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="relative pl-4 text-[14.5px] leading-[1.55] text-v5-ink">
                    <span className="absolute left-0 text-v5-muted-light">—</span>
                    {f}
                  </li>
                ))}
              </ul>

              {p.type === "register" ? (
                <a
                  data-md="skip"
                  href={p.href}
                  className={`inline-flex items-center justify-center px-6 py-3 rounded-v5 text-[14.5px] font-semibold no-underline w-full transition-colors ${
                    p.featured
                      ? "bg-v5-night text-white hover:-translate-y-px"
                      : "border border-v5-line-light-2 text-v5-ink hover:bg-v5-paper"
                  }`}
                >
                  {p.cta} →
                </a>
              ) : (
                <Link
                  data-md="skip"
                  href={p.href}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-v5-pill text-[14.5px] font-semibold no-underline w-full transition-colors border border-v5-line-light-2 text-v5-ink hover:bg-v5-paper"
                >
                  {p.cta} →
                </Link>
              )}

              {p.featured && (
                <p className="text-[12px] text-v5-muted-light italic mt-5 leading-[1.5] px-1">
                  {c.quote}
                </p>
              )}
            </article>
          ))}
        </div>

        <p className="mt-10 p-6 bg-white border border-v5-line-light rounded-v5 text-center max-w-[48rem] mx-auto text-[14.5px] leading-[1.65] text-v5-muted-light">
          {c.foot}
        </p>
      </div>
    </section>
  );
}

/* ============================================
   CONNECTORS · 2.4b · direct integrations
   ============================================ */
// `h` overrides the default logo height (36px). WooCommerce's mark reads
// small at 36px, so it renders 3x larger.
const CONNECTORS: { name: string; src?: string; tag: "ecommerce" | "data"; h?: number }[] = [
  { name: "Shopify", src: "/logos/brands/shopify.svg", tag: "ecommerce" },
  { name: "WordPress", src: "/logos/brands/wordpress.svg", tag: "ecommerce" },
  { name: "WooCommerce", src: "/logos/brands/woocommerce.svg", tag: "ecommerce", h: 108 },
  { name: "Magento", src: "/logos/brands/magento.svg", tag: "ecommerce" },
  { name: "PrestaShop", src: "/logos/brands/prestashop.svg", tag: "ecommerce" },
  { name: "OpenCart", tag: "ecommerce" },
  { name: "BigQuery", src: "/logos/brands/bigquery.svg", tag: "data" },
  { name: "Data Studio", tag: "data" },
];

const CONNECTORS_COPY = {
  en: {
    eyebrow: "Direct connectors",
    headline: <>Plugs into the stack you already run. <em>One-click integrations.</em></>,
    lede: "Native connectors for the eCommerce platforms, BI tools and dashboards your team uses every day. No middleware. No custom engineering. No data team required.",
    tagEcom: "eCommerce",
    tagData: "Data & BI",
    needMore: "Need another integration?",
    seeAll: "See full list of integrations",
  },
  es: {
    eyebrow: "Conectores directos",
    headline: <>Encaja con el stack que ya usas. <em>Integraciones de un clic.</em></>,
    lede: "Conectores nativos para las plataformas eCommerce, herramientas BI y dashboards que tu equipo usa cada día. Sin middleware. Sin ingeniería custom. Sin equipo de data.",
    tagEcom: "eCommerce",
    tagData: "Data y BI",
    needMore: "¿Necesitas otra integración?",
    seeAll: "Ver lista completa de integraciones",
  },
} as const;

export function Connectors({ locale = "en" }: { locale?: "en" | "es" }) {
  const c = CONNECTORS_COPY[locale];
  const integrationsHref = locale === "es" ? "/es/integrations" : "/integrations";
  return (
    <section className="bg-white border-t border-v5-line-light py-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-16 items-end mb-10">
          <div>
            <span className="eyebrow mb-5">{c.eyebrow}</span>
            <h2 className="h-section mt-5">{c.headline}</h2>
          </div>
          <p className="text-[18px] leading-[1.55] text-v5-muted-light max-w-[54ch]">{c.lede}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CONNECTORS.map((conn) => (
            <div
              key={conn.name}
              className="bg-v5-paper border border-v5-line-light rounded-v5 p-6 flex flex-col items-center justify-center gap-3 min-h-[120px] transition-all hover:-translate-y-0.5 hover:border-rule-2"
            >
              {conn.src ? (
                <Picture
                  src={conn.src}
                  alt={conn.name}
                  width={140}
                  height={conn.h ?? 36}
                  className="object-contain max-w-full"
                  style={{ height: conn.h ?? 36, maxWidth: "100%" }}
                />
              ) : (
                <span
                  className="font-semibold text-v5-ink tracking-[-0.015em] text-center"
                  style={{ fontSize: "clamp(15px, 1.4vw, 18px)" }}
                >
                  {conn.name}
                </span>
              )}
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-v5-muted-light font-semibold">
                {conn.tag === "ecommerce" ? c.tagEcom : c.tagData}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-[12px] text-v5-muted-light uppercase tracking-[0.08em]">
          {c.needMore} <Link href={integrationsHref} className="text-v5-ink border-b border-v5-line-light-2 hover:border-ink no-underline">{c.seeAll}</Link>
        </p>
      </div>
    </section>
  );
}
