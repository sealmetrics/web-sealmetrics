import type { Metadata } from "next";
import Link from "next/link";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import { getAlternates } from "@/lib/i18n/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, speakableWebPageSchema } from "@/lib/schema";
import { RelatedReading } from "@/components/ui/RelatedReading";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

/**
 * Migrated from the docs blog (docs.sealmetrics.com/blog, source `blog/seal-ai-private-launch.mdx`) in the docs
 * move of December 2026. Claims were corrected against the brain's REGLAS-UNIFICADAS.md and
 * compliance.md; every change is listed in docs-kit/content-changes/docs-blog.md.
 * Plan, pricing and quota facts match content/docs/billing/seal-ai-private.mdx (checked 3 Dec 2026).
 */

const SLUG = "seal-ai-private-launch";
const URL = `/blog/${SLUG}`;
const HEADLINE = "Introducing Seal AI Private: AI for Your Analytics, Processed in the EU";
const DESCRIPTION =
  "Seal AI Private is Sealmetrics' EU-hosted, platform-managed AI for LENS: chat processed in Paris, no prompt retention, no API key required.";
const OG_DESCRIPTION =
  "Seal AI Private is Sealmetrics' EU-hosted, platform-managed AI for LENS: chat processed in Paris, no prompt retention, no API key required.";

export const metadata: Metadata = {
  title: "Seal AI Private: AI for Your Analytics, in the EU",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: OG_DESCRIPTION,
    type: "article",
    images: [ogImage(`${URL}/`)],
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: OG_DESCRIPTION,
    images: [ogImage(`${URL}/`)],
  },
  alternates: {
    canonical: `https://sealmetrics.com${URL}/`,
    languages: getAlternates(URL),
  },
};

const link =
  "text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary";
const h2 = "font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4";
const h3 = "font-serif text-[1.15rem] font-medium text-text-primary mt-8 mb-3";
const h4 = "font-serif text-[1rem] font-semibold text-text-primary mt-6 mb-2";
const th = "text-left font-mono text-[11px] uppercase tracking-[0.08em] text-text-tertiary font-semibold py-2 pr-4 border-b border-warm-200 align-bottom";
const td = "py-2 pr-4 border-b border-warm-100 align-top";
const code = "font-mono text-[0.9em] bg-v5-paper-white px-1 rounded-v5-sm [overflow-wrap:anywhere]";
const pre = "font-mono text-[0.85rem] leading-[1.6] bg-v5-night text-v5-text-dark p-4 rounded-v5 overflow-x-auto";
const quote = "border-l-2 border-warm-200 pl-5 text-text-secondary";

export default function SealAiPrivateLaunchPage() {
  const dates = postDates(SLUG);

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Seal AI Private launch" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Product",
          author: { name: "Rafa Jiménez", url: "/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/blog" }, { name: "Seal AI Private launch", url: URL }])} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".tldr", ".key-takeaways"] })} />

      <article className="pt-12 pb-28 bg-v5-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Product
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline {...dates} readTime="6 min read" authorName="Rafa Jiménez" authorUrl="/authors/rafa-jimenez" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Seal AI Private is Sealmetrics&apos; EU-hosted, platform-managed AI for LENS: chat processed in Paris, no prompt retention, no API key required.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-v5-paper-white border border-warm-100 rounded-v5">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Key Takeaways</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li><strong>EU-hosted AI for LENS</strong>: chat processed in Paris, with no prompt retention</li>
              <li><strong>Zero setup</strong>: no API key or external AI account required</li>
              <li><strong>Included in Scale and Enterprise</strong> plans; available as a paid add-on on Growth</li>
              <li><strong>5 million tokens per month</strong>, with optional non-expiring token packs</li>
              <li><strong>BYOK remains available and free</strong> on every paid plan if you prefer your own OpenAI, Anthropic, Gemini, or DeepSeek key — the pricing here is for Seal AI Private only, not for LENS</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>Today we&apos;re launching <strong>Seal AI Private</strong>: a platform-managed AI provider for <Link href="/docs/lens" className={link}>LENS AI</Link> that processes every chat question entirely in the <strong>EU (Paris)</strong> — with <strong>no prompt retention</strong>, and without your data ever training third-party models.</p>
            <p>No API key. No account with an AI vendor. Processing stays in the EU. It works out of the box.</p>
            <h2 className={h2}>Why we built this</h2>
            <p>LENS — Sealmetrics&apos; AI layer — lets you ask questions about your analytics in natural language and turns the answers into reports. Until now, powering it meant bringing your own LLM key (BYOK): creating an account with OpenAI, Anthropic, Google, or DeepSeek, managing that key, and accepting that your questions are processed on that provider&apos;s infrastructure under that provider&apos;s terms.</p>
            <p>For many teams that&apos;s fine. For others — especially European companies that chose Sealmetrics precisely because it keeps data handling simple and in the EU — it&apos;s a blocker. Their DPO asks where prompts are processed. Procurement asks who the sub-processor is. IT asks who rotates the key.</p>
            <p><strong>Seal AI Private</strong> removes all of that. Sealmetrics manages the AI provider for you, and the answer to &quot;where does my data go?&quot; becomes short:</p>
            <ul className={dashList}>
              <li>Processing happens in the <strong>EU (Paris)</strong></li>
              <li><strong>Prompts are not retained</strong></li>
              <li>Your data is <strong>never used to train third-party models</strong></li>
              <li>There is <strong>no API key</strong> to create, store, or rotate</li>
            </ul>
            <p>The same privacy posture you expect from your analytics, extended to the AI that sits on top of it.</p>
            <h2 className={h2}>Who it&apos;s for</h2>
            <p>Seal AI Private follows your plan:</p>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Plan</th><th className={th}>Seal AI Private</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>Free start (first 1M events)</td><td className={td}>Not available</td></tr>
                    <tr><td className={td}>Growth</td><td className={td}>Available as a paid add-on</td></tr>
                    <tr><td className={td}>Scale</td><td className={td}><strong>Included</strong></td></tr>
                    <tr><td className={td}>Enterprise</td><td className={td}><strong>Included</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>If you&apos;re on <strong>Scale or Enterprise</strong>, there&apos;s nothing to buy — Seal AI Private is included in your plan and active for LENS chat.</p>
            <p>If you&apos;re on <strong>Growth</strong>, you can activate it as an add-on, or keep using BYOK, which remains included, unmetered and free of charge on every paid plan.</p>
            <h2 className={h2}>Pricing at a glance</h2>
            <p>For Growth plans, the add-on is priced as follows:</p>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}>Contract</th><th className={th}>Price</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>Annual contracts</td><td className={td}><strong>€299/month</strong>, billed <strong>€3,588/year upfront</strong></td></tr>
                    <tr><td className={td}>Monthly contracts</td><td className={td}><strong>€358.80/month</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>The add-on follows the billing interval of your base subscription. Activating it mid-cycle is not prorated — billing starts at your next billing cycle. Cancelling takes effect at the end of the current billing period.</p>
            <p>Only organization <strong>owners</strong> can activate the add-on; owners and admins can monitor consumption on the Seal AI Usage screen.</p>
            <h2 className={h2}>How the quota works</h2>
            <p>Seal AI Private includes <strong>5 million tokens per calendar month (UTC)</strong>. Tokens are counted as prompt plus completion tokens of each AI request, and every AI request draws from the same quota. Unused tokens don&apos;t roll over.</p>
            <p>You won&apos;t be surprised by the limit: your organization receives an email alert at <strong>80%</strong> and again at <strong>100%</strong> of consumption, and the chat shows an aggregate quota ring so everyone can see where the month stands.</p>
            <p>In practice, 5M tokens covers a lot of everyday use — but heavy months happen. When the monthly quota (and any pack balance) runs out, Seal AI Private stops rather than silently billing you more. From there you have two ways to keep going.</p>
            <h3 className={h3}>Option 1: Token packs</h3>
            <p>You can buy extra capacity in <strong>packs of 5,000,000 tokens at €358.80 per pack</strong> (same price on all contracts, 1–10 packs per checkout). Two things make packs worth knowing about:</p>
            <ul className={dashList}>
              <li><strong>They never expire.</strong> Pack tokens are only consumed after the monthly 5M quota is exhausted, so a pack you buy in a spike month quietly waits for the next one.</li>
              <li><strong>They&apos;re a one-time purchase.</strong> No auto-recharge, no subscription — organization owners buy them from the Seal AI Usage screen via Stripe checkout when needed.</li>
            </ul>
            <h3 className={h3}>Option 2: Bring your own key</h3>
            <p>BYOK isn&apos;t going anywhere, and it stays <strong>free</strong>. The chat&apos;s provider selector lets any user switch to their own <strong>OpenAI, Anthropic, Gemini, or DeepSeek</strong> key at any time — including as a fallback when the Seal AI Private quota is exhausted. With BYOK there&apos;s no add-on fee and no Sealmetrics-side quota; you pay only your own provider. The pricing above is for Seal AI Private alone — LENS itself carries no extra charge.</p>
            <p>Seal AI Private and BYOK aren&apos;t mutually exclusive. Plenty of teams will use the managed EU provider as the default and keep a BYOK key configured as overflow.</p>
            <h2 className={h2}>Seal AI Private vs. BYOK</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.95rem] border-collapse min-w-[600px]">
                <thead>
                  <tr><th className={th}></th><th className={th}>Seal AI Private</th><th className={th}>BYOK</th></tr>
                </thead>
                <tbody>
                    <tr><td className={td}>Setup</td><td className={td}>None — works out of the box</td><td className={td}>Create and manage your own provider key</td></tr>
                    <tr><td className={td}>Processing location</td><td className={td}>EU (Paris)</td><td className={td}>Your provider&apos;s infrastructure</td></tr>
                    <tr><td className={td}>Prompt retention</td><td className={td}>None</td><td className={td}>Per your provider&apos;s terms</td></tr>
                    <tr><td className={td}>Cost model</td><td className={td}>Flat add-on (or included in plan) + optional packs</td><td className={td}>Free from Sealmetrics — pay your provider per use</td></tr>
                    <tr><td className={td}>Usage limit</td><td className={td}>5M tokens/month + packs</td><td className={td}>None from Sealmetrics</td></tr>
                </tbody>
              </table>
            </div>
            <p>There&apos;s no wrong answer here. If your compliance requirements (or your patience for key management) point toward a managed EU option, Seal AI Private is for you. If you already have provider agreements and want unmetered usage, BYOK remains a first-class option.</p>
            <h2 className={h2}>Getting started</h2>
            <ul className={dashList}>
              <li><strong>Scale and Enterprise</strong>: it&apos;s already included — open LENS and start asking questions.</li>
              <li><strong>Growth</strong>: your organization owner can activate the add-on from the billing settings; usage is visible to owners and admins on the Seal AI Usage screen.</li>
            </ul>
            <p>For the full details — quota mechanics, pack purchasing, roles and permissions, and the API endpoints for developers — see the <Link href="/docs/billing/seal-ai-private" className={link}>Seal AI Private documentation</Link>. To see what the AI can actually do with your analytics data, start with the <Link href="/docs/lens" className={link}>LENS AI overview</Link>.</p>
            <p>Analytics without cookies, without a consent banner for its own analytics (our self-assessment), with analytics data hosted in Dublin — and now AI processed in Paris.</p>
          </div>

          <CommercialModule hook="Want to ask your analytics questions in plain language without sending prompts outside the EU? See LENS and Seal AI Private on your own data." />

          <RelatedReading currentSlug={SLUG} />
        </div>
      </article>
    </V5Page>
  );
}
