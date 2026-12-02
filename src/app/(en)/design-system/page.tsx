import type { Metadata } from "next";
import { ogImage } from "@/lib/seo/og";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { FaqSection } from "@/components/ui/FaqSection";
import { HowToSteps, type HowToStep } from "@/components/ui/HowToSteps";
import { QuickAnswer } from "@/components/ui/QuickAnswer";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { RelatedReading } from "@/components/ui/RelatedReading";
import {
  Actions,
  Badge,
  Button,
  Card,
  Container,
  Eyebrow,
  H1,
  H2,
  H3,
  Lede,
  Section,
  V5Page,
} from "@/components/v5";

/* Internal, noindex reference for the v5 redesign: tokens, primitives
   (src/components/v5) and the shared UI components, rendered inside the real
   site shell. Agents look here before building a page. Not linked from
   anywhere. The full OG/Twitter/canonical set is there because seo-audit
   requires it on every exported page, indexable or not. */
const title = "v5 design system (internal) — Sealmetrics";
const description = "Internal reference for the v5 redesign: tokens, primitives and shared components.";
const url = "https://sealmetrics.com/design-system/";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: [ogImage("/")], url, siteName: "Sealmetrics", locale: "en_US" },
  twitter: { card: "summary_large_image", site: "@sealmetrics", title, description, images: [ogImage("/")] },
  alternates: { canonical: url },
  robots: { index: false, follow: false },
};

type Swatch = { name: string; value: string; note?: string };
const DARK: Swatch[] = [
  { name: "v5-night", value: "#050606", note: "hero, closing CTA" },
  { name: "v5-night-2", value: "#08090A", note: "base dark" },
  { name: "v5-night-3", value: "#0D0F10", note: "raised dark" },
  { name: "v5-text-dark", value: "#EDEDED", note: "17.3:1 on night" },
  { name: "v5-muted-dark", value: "#9A9C9E", note: "7.4:1 on night" },
  { name: "v5-dim-dark", value: "#6B6E70", note: "3.95:1 · large text only" },
];
const LIGHT: Swatch[] = [
  { name: "v5-paper", value: "#F4F1E8" },
  { name: "v5-paper-white", value: "#FFFDF7" },
  { name: "v5-ink", value: "#111412", note: "16.4:1 on paper" },
  { name: "v5-muted-light", value: "#55594F", note: "6.4:1 on paper" },
  { name: "v5-dim-light", value: "#7A7D72", note: "3.7:1 · large text only" },
  { name: "v5-acid-ink", value: "#4F6900", note: "accent text on paper · 5.6:1" },
];
const ACCENT: Swatch[] = [
  { name: "v5-acid", value: "#CBFF3D", note: "fills and dark only" },
  { name: "v5-positive-dark", value: "#7FD18B", note: "data only" },
  { name: "v5-negative-dark", value: "#FF8F86", note: "data only" },
  { name: "v5-negative-light", value: "#B5423B", note: "data only, on paper" },
  { name: "v5-warn", value: "#E8B84B", note: "data only" },
];

function Swatches({ items, dark }: { items: Swatch[]; dark?: boolean }) {
  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-3 p-0">
      {items.map((s) => (
        <li key={s.name} className={`overflow-hidden rounded-v5 border ${dark ? "border-v5-line-dark" : "border-v5-line-light"}`}>
          <div className="h-16" style={{ background: s.value }} />
          <div className="px-3 py-2.5">
            <div className="font-semibold">{s.name}</div>
            <div className="font-v5-mono text-[12px] opacity-80">{s.value}</div>
            {s.note && <div className={`text-[13px] ${dark ? "text-v5-muted-dark" : "text-v5-muted-light"}`}>{s.note}</div>}
          </div>
        </li>
      ))}
    </ul>
  );
}

const STEPS: HowToStep[] = [
  { name: "Open the account", text: "On the web. No credit card." },
  { name: "Set up measurement", text: "The script takes 5 to 30 minutes, depending on your platform." },
  { name: "Connect your assistant", text: "Add the URL in your assistant and complete the Connect step if it asks." },
];

export default function DesignSystemPage() {
  return (
    <V5Page>
      <Section ground="night" className="pt-28 sm:pt-32">
        <Container>
          <Eyebrow onDark>Design system v5 · internal</Eyebrow>
          <H1 className="max-w-[900px]">Verified analytics for AI agents.</H1>
          <Lede onDark>
            Tokens, primitives (src/components/v5) and the shared components, inside the real site shell. Look here before
            building a page.
          </Lede>
          <Actions>
            <Button href="https://my.sealmetrics.com/register">Open my free account →</Button>
            <Button href="/demo/" variant="white">
              Book a demo
            </Button>
            <Button href="#components" variant="ghost-dark">
              See the components
            </Button>
            <Badge>New · Connect Sealmetrics to Claude</Badge>
          </Actions>
        </Container>
      </Section>

      <Section ground="night-2">
        <Container>
          <H2 className="mb-6">Dark</H2>
          <Swatches items={DARK} dark />
          <H3 className="mb-4 mt-10">Accent and data</H3>
          <Swatches items={ACCENT} dark />
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            <Card ground="night">
              <Eyebrow onDark>Card on dark</Eyebrow>
              <p className="m-0 text-v5-muted-dark">Faint panel with a hairline border.</p>
            </Card>
            <div className="rounded-v5-lg bg-v5-night-3 p-6 shadow-v5-window">
              <Eyebrow onDark>Product window</Eyebrow>
              <p className="m-0 text-v5-muted-dark">--shadow-v5-window</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section ground="paper" id="components">
        <Container>
          <Breadcrumbs items={[{ label: "Design system" }]} />
          <Eyebrow className="mt-8">Light half</Eyebrow>
          <H2 className="mb-3">Paper</H2>
          <Lede>Body copy on paper uses muted-light at 6.4:1. Acid is never text here: acid-ink carries the accent.</Lede>
          <div className="mt-8">
            <Swatches items={LIGHT} />
          </div>
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
            <Card>
              <Eyebrow>Real case · Incapto</Eyebrow>
              <div className="font-v5-mono text-[44px] font-semibold tracking-[-0.04em]">96.53%</div>
              <div className="text-v5-muted-light">of the revenue Shopify recorded</div>
            </Card>
            <Card>
              <Eyebrow>Buttons on paper</Eyebrow>
              <Actions className="mt-2">
                <Button href="https://my.sealmetrics.com/register">Open my free account →</Button>
                <Button href="/pricing/" variant="ghost-light">
                  See plans
                </Button>
              </Actions>
            </Card>
          </div>
        </Container>
      </Section>

      <Section ground="paper-white">
        <Container narrow>
          <Eyebrow>Shared components (src/components/ui)</Eyebrow>
          <H2 className="mb-2">Inside an article</H2>
          <TldrBlock
            answer="Sealmetrics measures traffic, campaigns and sales without analytics cookies, and lets you compare its figures with your store."
            bullets={["Analytics data hosted and processed only in the EU (Dublin).", "Read-only MCP server for Claude and ChatGPT."]}
          />
          <QuickAnswer>
            <p>On Incapto&rsquo;s Shopify store it recorded 96.5% of the revenue and 95.7% of the orders Shopify recorded.</p>
          </QuickAnswer>
          <HowToSteps steps={STEPS} />
          <FaqSection
            items={[
              { question: "Do I have to remove GA4?", answer: "No. Run Sealmetrics beside it and compare both against the same store total." },
              { question: "Where is the data?", answer: "Analytics data is hosted and processed only in the EU (Dublin)." },
            ]}
          />
          <RelatedReading currentSlug="server-side-tracking-gdpr" />
          <CommercialModule hook="See your own gap between analytics and sales before you change anything." />
          <p className="mt-10 font-v5-mono text-[13px] text-v5-muted-light">Geist Mono · 0123456789 · ñ á é í ó ú ü € ¿ ¡</p>
        </Container>
      </Section>
    </V5Page>
  );
}
