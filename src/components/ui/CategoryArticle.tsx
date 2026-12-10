import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/ui/FaqSection";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { HowToSteps, type HowToStep } from "@/components/ui/HowToSteps";
import { PostByline } from "@/components/ui/PostByline";
import { RelatedGlossaryTerms } from "@/components/ui/RelatedGlossaryTerms";
import { V5Page } from "@/components/v5";
import {
  FlowDiagram,
  IconTile,
  IsIsNotBlock,
  Pills,
  type Flow,
  type IconName,
  type IsIsNot,
  type Pill,
} from "@/components/ui/CategoryVisuals";
import {
  breadcrumbSchema,
  faqPageSchema,
  howToSchema,
  itemListSchema,
  speakableWebPageSchema,
} from "@/lib/schema";

/**
 * Renderer for the "Verified Analytics for AI Agents" category pages
 * (briefs 13-15) and their glossary entries. The copy lives in
 * `src/lib/content/verified-analytics.ts`; this file only lays it out, so the
 * EN and ES pages cannot drift in structure.
 *
 * Inline markup in the copy: `[label](href)` for links, `**text**` for bold.
 */

export type Card = { title: string; text: string; href?: string; icon?: IconName };
export type Section = {
  h2: string;
  paras?: string[];
  table?: { head: string[]; rows: string[][] };
  list?: string[];
  steps?: HowToStep[];
  cards?: Card[];
  after?: string[];
  /** Optional visual blocks, drawn from data (no copy in the component). */
  flow?: Flow;
  isNot?: IsIsNot;
};

const linkCls =
  "text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary";
const h2Cls = "font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4";

const INLINE = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

/** Strips [label](href) and **bold** markup so JSON-LD carries plain text. */
function plainInline(text: string): string {
  return text.replace(INLINE, (_m, label, _href, bold) => label ?? bold);
}

export function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(INLINE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(text.slice(last, idx));
    if (m[1] !== undefined) {
      const href = m[2];
      out.push(
        href.startsWith("http") ? (
          <a key={i++} href={href} className={linkCls}>
            {m[1]}
          </a>
        ) : (
          <Link key={i++} href={href} className={linkCls}>
            {m[1]}
          </Link>
        ),
      );
    } else {
      out.push(<strong key={i++}>{m[3]}</strong>);
    }
    last = idx + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export type CategoryPageProps = {
  locale: "en" | "es";
  /** Path as served, e.g. "/es/analitica-verificada". */
  url: string;
  kicker: string;
  h1: string;
  /** Metadata description, reused as the WebPage description. */
  description: string;
  /** Citable block (40-60 words). */
  citable: string;
  /** Verbatim "verified means" caveat, visible on every page. */
  caveat: string;
  /** 3-4 key facts shown as pills in the hero. */
  pills?: Pill[];
  /** Extra short lead lines under the citable block (disambiguation). */
  lead?: string[];
  sections: Section[];
  faq: { question: string; answer: string }[];
  faqHeading: string;
  crumbs: { label: string; href?: string }[];
  /** Breadcrumb schema names/urls (without Home). */
  crumbSchema: { name: string; url: string }[];
  about: { name: string; description: string; url: string };
  dates: { datePublished: string; dateModified: string };
  readTime: string;
  ownerLine: string;
  cta: { hook: string; secondary?: { href: string; label: string } };
};

export function CategoryArticle(p: CategoryPageProps) {
  const es = p.locale === "es";
  const origin = "https://sealmetrics.com";
  const pageUrl = `${origin}${p.url}/`;
  const steps = p.sections.find((s) => s.steps)?.steps;
  const cards = p.sections.find((s) => s.cards)?.cards;

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    name: p.h1,
    description: p.description,
    url: pageUrl,
    inLanguage: es ? "es" : "en",
    datePublished: p.dates.datePublished,
    dateModified: p.dates.dateModified,
    publisher: { "@id": `${origin}/#organization` },
    about: {
      "@type": "DefinedTerm",
      name: p.about.name,
      description: p.about.description,
      url: `${origin}${p.about.url}/`,
      inLanguage: es ? "es" : "en",
    },
  };

  return (
    <V5Page>
      <Breadcrumbs items={p.crumbs} locale={p.locale} />
      <JsonLd data={webPage} />
      <JsonLd data={breadcrumbSchema(p.crumbSchema, p.locale)} />
      <JsonLd data={faqPageSchema(p.faq, p.url)} />
      <JsonLd data={speakableWebPageSchema({ url: p.url, name: p.h1, selectors: [".citable"], dateModified: p.dates.dateModified })} />
      {steps ? (
        <JsonLd
          data={howToSchema({
            name: p.sections.find((s) => s.steps)!.h2,
            description: p.description,
            url: p.url,
            steps: steps.map((st) => ({ ...st, text: plainInline(st.text) })),
          })}
        />
      ) : null}
      {cards ? (
        <JsonLd
          data={itemListSchema({
            name: p.sections.find((s) => s.cards)!.h2,
            description: p.description,
            url: p.url,
            items: cards.map((c) => ({ name: c.title, ...(c.href ? { url: `${origin}${c.href}/` } : {}) })),
          })}
        />
      ) : null}

      <article className="pb-28 bg-paper-white">
        <header className="bg-night text-text-dark pt-12 pb-10 sm:pt-16 sm:pb-12">
          <div className="max-w-[720px] mx-auto px-6 sm:px-10">
            <span className="inline-block font-mono text-[12px] uppercase tracking-[0.06em] text-acid mb-4">
              {p.kicker}
            </span>
            <h1 className="m-0 text-[clamp(1.9rem,4.6vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-text-dark mb-6">
              {p.h1}
            </h1>
            <p className="citable m-0 text-[1.02rem] leading-[1.65] text-muted-dark">{renderInline(p.citable)}</p>
            {p.pills?.length ? <Pills items={p.pills} /> : null}
          </div>
        </header>
        <div className="max-w-[720px] mx-auto px-6 sm:px-10 pt-8">
          <PostByline
            {...p.dates}
            readTime={p.readTime}
            authorName="Sealmetrics"
            authorUrl={es ? "/es/about" : "/about"}
            locale={p.locale}
          />
          {p.lead?.map((l) => (
            <p key={l} className="mt-6 text-[1rem] leading-[1.7] text-text-body">
              {renderInline(l)}
            </p>
          ))}
          <div className="mt-6 mb-12 p-5 bg-paper border border-line-light border-l-[3px] border-l-acid-ink rounded-box text-[0.9rem] leading-[1.7] text-text-secondary">
            {renderInline(p.caveat)}
          </div>

          <div className="space-y-6 text-[1rem] leading-[1.7] text-text-body">
            {p.sections.map((s) => (
              <section key={s.h2}>
                <h2 className={`${h2Cls} !text-[1.35rem]`}>{s.h2}</h2>
                <div className="space-y-5">
                  {s.paras?.map((t) => <p key={t}>{renderInline(t)}</p>)}
                  {s.flow ? <FlowDiagram flow={s.flow} /> : null}
                  {s.isNot ? <IsIsNotBlock data={s.isNot} render={renderInline} /> : null}
                  {s.table ? (
                    <div className="lg:-mx-20 overflow-hidden rounded-card border border-line-light bg-paper-white shadow-float">
                      <table className="block w-full border-collapse text-[0.9rem] leading-[1.6] sm:table">
                        <thead className="hidden sm:table-header-group">
                          <tr className="bg-paper">
                            {s.table.head.map((h) => (
                              <th key={h} className="px-4 py-3 text-left align-top font-mono text-[11.5px] font-medium uppercase tracking-[0.05em] text-acid-ink-strong">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="block sm:table-row-group">
                          {s.table.rows.map((r) => (
                            <tr key={r[0]} className="block border-b border-line-light p-4 last:border-b-0 sm:table-row sm:p-0">
                              {r.map((c, i) => (
                                <td
                                  key={i}
                                  data-label={s.table!.head[i]}
                                  className={`block align-top sm:table-cell sm:border-b sm:border-line-light sm:px-4 sm:py-3.5 ${i > 0 ? "mt-2.5 before:mb-0.5 before:block before:font-mono before:text-[11px] before:uppercase before:tracking-[0.05em] before:text-acid-ink-strong before:content-[attr(data-label)] sm:mt-0 sm:before:hidden" : "font-medium text-text-primary"}`}
                                >
                                  {renderInline(c)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                  {s.list ? (
                    <ul className={dashList}>
                      {s.list.map((t) => <li key={t}>{renderInline(t)}</li>)}
                    </ul>
                  ) : null}
                  {s.steps ? <HowToSteps steps={s.steps} renderText={renderInline} /> : null}
                  {s.cards ? (
                    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 lg:-mx-20">
                      {s.cards.map((c, i) => (
                        <li key={c.title} className="rounded-card border border-line-light bg-paper-white p-5 shadow-float">
                          {c.icon ? <IconTile name={c.icon} /> : null}
                          <span className={`font-mono text-[0.75rem] text-text-tertiary ${c.icon ? "block" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                          <h3 className="font-serif text-[1.15rem] font-medium text-text-primary mt-1 mb-2">
                            {c.href ? <Link href={c.href} className={linkCls}>{c.title}</Link> : c.title}
                          </h3>
                          <p className="text-[0.9rem] leading-[1.6] text-text-secondary">{renderInline(c.text)}</p>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  {s.after?.map((t) => <p key={t}>{renderInline(t)}</p>)}
                </div>
              </section>
            ))}
          </div>

          <CommercialModule
            locale={p.locale}
            hook={p.cta.hook}
            primaryHref="https://my.sealmetrics.com/register"
            primaryLabel={es ? "Abrir mi cuenta gratis" : "Open my free account"}
            secondaryHref={p.cta.secondary?.href}
            secondaryLabel={p.cta.secondary?.label}
          />

          <FaqSection items={p.faq} locale={p.locale} heading={p.faqHeading} />

          <p className="mt-12 pt-6 border-t border-warm-100 text-[0.85rem] leading-[1.6] text-text-tertiary">
            {p.ownerLine}
          </p>
        </div>
      </article>
    </V5Page>
  );
}

/** Glossary entry layout: definition box, short sections, link to the page. */
export function GlossaryArticle(p: {
  locale: "en" | "es";
  slug: string;
  term: string;
  h1: string;
  definition: string;
  sections: Section[];
  learnMore: { label: string; href: string; prefix: string };
  updated: string;
  quick: string[];
  cta: string;
  crumbs: { label: string; href?: string }[];
  crumbSchema: { name: string; url: string }[];
  definedTermSchema: Record<string, unknown>;
}) {
  const es = p.locale === "es";
  return (
    <V5Page>
      <Breadcrumbs items={p.crumbs} locale={p.locale} />
      <JsonLd data={p.definedTermSchema} />
      <JsonLd data={breadcrumbSchema(p.crumbSchema, p.locale)} />
      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[720px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              {es ? "Definición" : "Definition"}
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">{p.h1}</h1>
          </header>
          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <div className="p-6 bg-paper-white border border-warm-100 rounded-box">
              <p className="text-[1rem] text-text-primary font-medium">{renderInline(p.definition)}</p>
            </div>
            {p.sections.map((s) => (
              <section key={s.h2}>
                <h2 className={h2Cls}>{s.h2}</h2>
                <div className="space-y-5">
                  {s.paras?.map((t) => <p key={t}>{renderInline(t)}</p>)}
                  {s.list ? (
                    <ul className={dashList}>
                      {s.list.map((t) => <li key={t}>{renderInline(t)}</li>)}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </div>
          <CommercialModule
            locale={p.locale}
            hook={p.cta}
            primaryHref="https://my.sealmetrics.com/register"
            primaryLabel={es ? "Abrir mi cuenta gratis" : "Open my free account"}
          />
          <RelatedGlossaryTerms slug={p.slug} locale={p.locale} />
          <div className="mt-10 pt-6 border-t border-warm-100">
            <p className="text-[0.85rem] text-text-tertiary">
              {p.learnMore.prefix} <Link href={p.learnMore.href} className={linkCls}>{p.learnMore.label}</Link>
            </p>
            <p className="text-[0.85rem] text-text-tertiary mt-2">{p.updated}</p>
          </div>
          <div className="mt-8 text-[0.95rem] leading-[1.7] text-text-secondary">
            {p.quick.map((t) => <p key={t} className="mb-3">{renderInline(t)}</p>)}
          </div>
        </div>
      </article>
    </V5Page>
  );
}
