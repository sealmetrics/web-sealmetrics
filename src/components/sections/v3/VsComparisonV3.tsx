import Link from "next/link";
import { ComparisonByline } from "./ComparisonByline";
import { ComparisonMethodology } from "./ComparisonMethodology";
import { FaqAccordionV3 } from "./FaqAccordionV3";
import { FinalCtaSharedV3 } from "./FinalCtaSharedV3";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { Actions, Button, Container, Eyebrow, H1, H2, H3, Lede, Section } from "@/components/v5";

type Locale = "en" | "es";

export interface VsCaseStudy {
  eyebrow: string;
  title: React.ReactNode;
  quote: string;
  quoteAuthor: string;
  body: string;
  href: string;
  linkLabel: string;
}

export interface VsData {
  /** Competitor name as shown in heading */
  competitor: string;
  /** Short label for H1 italic emphasis */
  hook: string;
  /** H1 wrapper (template: "Sealmetrics vs {competitor}. [italic hook]") */
  eyebrow: string;
  h1: React.ReactNode;
  lede: string;
  /** Optional TL;DR block, rendered between hero and gap stats. Citation-ready. */
  tldr?: { answer: React.ReactNode; bullets: React.ReactNode[] };
  /** 4 stat cards — competitor pain points */
  gapStats: { n: string; label: string; detail: string }[];
  /** Feature-by-feature comparison table. Optional `block` groups categories into anchored sections. */
  comparison: { category: string; block?: "technical" | "commercial" | "reporting"; rows: { feature: string; them: string; us: string }[] }[];
  /** Optional link to the full technical report on docs, rendered under the technical block. */
  techReportHref?: string;
  /** Optional override for the report link text. Defaults to wording that promises field
   *  measurements — set this for vendors the report covers on script weight only. */
  techReportLabel?: string;
  /** FAQ */
  faqs: { q: string; a: string }[];
  /** Optional case-study callout rendered before final CTA. */
  caseStudy?: VsCaseStudy;
  ctaTitle: React.ReactNode;
  ctaLede: string;
  locale: Locale;
}

type VsCategory = VsData["comparison"][number];

const VS_BLOCKS = [
  { id: "technical", en: "Technical & data capture", es: "Técnico y captura de datos" },
  { id: "commercial", en: "Pricing & customer success", es: "Precio y customer success" },
  { id: "reporting", en: "Reporting", es: "Reporting" },
] as const;

function VsTableCard({ cats, competitor, locale }: { cats: VsCategory[]; competitor: string; locale: Locale }) {
  return (
    <div className="overflow-x-auto rounded-card border border-line-light bg-paper-white shadow-float">
      <table className="w-full border-collapse table-fixed">
        <caption className="sr-only">
          {locale === "es"
            ? `Comparativa feature por feature: Sealmetrics vs ${competitor}`
            : `Feature-by-feature comparison: Sealmetrics vs ${competitor}`}
        </caption>
        <colgroup>
          <col style={{ width: "44%" }} />
          <col style={{ width: "28%" }} />
          <col style={{ width: "28%" }} />
        </colgroup>
        <thead>
          <tr className="border-b border-line-light bg-paper font-mono text-label uppercase tracking-[0.06em] text-muted-light font-medium">
            <th scope="col" className="p-5 text-left align-middle">
              {locale === "es" ? "Capacidad" : "Capability"}
            </th>
            <th scope="col" className="p-5 text-left align-middle">
              {competitor}
            </th>
            <th
              scope="col"
              className="p-5 text-left align-middle text-ink"
              style={{ background: "rgba(203,255,61,0.14)", borderLeft: "2px solid var(--color-acid-ink)" }}
            >
              Sealmetrics
            </th>
          </tr>
        </thead>
        {cats.map((section) => (
          <tbody key={section.category}>
            <tr>
              <th
                scope="rowgroup"
                colSpan={3}
                className="px-5 py-3 bg-paper-white border-b border-line-light font-mono text-label uppercase tracking-[0.06em] text-ink font-medium text-left"
              >
                {section.category}
              </th>
            </tr>
            {section.rows.map((row, i) => {
              const isLastOverall =
                i === section.rows.length - 1 && section === cats[cats.length - 1];
              return (
                <tr
                  key={row.feature}
                  className={isLastOverall ? "" : "border-b border-line-light"}
                >
                  <th scope="row" className="p-4 md:p-5 text-small text-ink font-semibold leading-[1.4] text-left align-top">
                    {row.feature}
                  </th>
                  <td className="p-4 md:p-5 text-small text-muted-light leading-[1.5] align-top">
                    {row.them}
                  </td>
                  <td
                    className="p-4 md:p-5 text-small text-ink leading-[1.5] font-medium align-top"
                    style={{
                      background: "rgba(203,255,61,0.08)",
                      borderLeft: "2px solid var(--color-acid-ink)",
                    }}
                  >
                    {row.us}
                  </td>
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
    </div>
  );
}

export function VsComparisonV3({
  data,
  dateModified,
  beforeFaq,
}: {
  data: VsData;
  dateModified: string;
  /** Optional block (e.g. the page's quick answer) rendered right before the FAQ. */
  beforeFaq?: React.ReactNode;
}) {
  const { locale, competitor } = data;
  const demoHref = locale === "es" ? "/es/demo" : "/demo";

  return (
    <>
      {/* HERO — paper, so it continues the paper breadcrumbs above it */}
      <Section ground="paper" className="pt-10 sm:pt-12">
        <Container className="text-center">
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <H1 className="mx-auto max-w-[22ch]">{data.h1}</H1>
          <ComparisonByline dateModified={dateModified} locale={locale} />
          <Lede className="mx-auto mt-8 max-w-[62ch]">{data.lede}</Lede>
          <Actions className="justify-center">
            <Button href={demoHref}>{locale === "es" ? "Reserva una demo" : "Book a demo"} →</Button>
            <Button href="https://my.sealmetrics.com/register" variant="ghost-light">
              {locale === "es" ? "Empieza gratis" : "Start free"}
            </Button>
          </Actions>
          <p className="mt-4 font-mono text-label text-muted-light uppercase tracking-[0.06em]">
            {locale === "es"
              ? "Sin migración · Corre en paralelo · Decides tú"
              : "No migration · Run in parallel · You decide"}
          </p>
        </Container>
      </Section>

      {/* TL;DR (optional) */}
      {data.tldr ? (
        <TldrBlock answer={data.tldr.answer} bullets={data.tldr.bullets} />
      ) : null}

      {/* GAP STATS */}
      <Section ground="paper-white" className="border-t border-line-light">
        <Container>
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-12">
            <div>
              <Eyebrow>{locale === "es" ? "El hueco" : "The gap"}</Eyebrow>
              <H2>
                {locale === "es" ? (
                  <>Lo que <em>{competitor}</em> no cubre.</>
                ) : (
                  <>Where <em>{competitor}</em> falls short.</>
                )}
              </H2>
            </div>
            <p className="text-body leading-[1.55] text-muted-light max-w-[54ch]">
              {data.hook}
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {data.gapStats.map((s) => (
              <article
                key={s.label}
                className="rounded-card border border-line-light bg-paper p-6"
              >
                <div
                  className="font-semibold tracking-[-0.025em] leading-none tabular-nums mb-2 text-negative-light"
                  style={{ fontSize: "var(--text-h2)" }}
                >
                  {s.n}
                </div>
                <div className="font-mono text-label font-medium uppercase tracking-[0.06em] text-muted-light mb-2">
                  {s.label}
                </div>
                <p className="text-small leading-[1.55] text-ink">{s.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* COMPARISON TABLE */}
      <Section ground="paper" className="border-t border-line-light">
        <Container>
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-12">
            <div>
              <Eyebrow>{locale === "es" ? "Comparativa" : "Comparison"}</Eyebrow>
              <H2>
                {locale === "es"
                  ? <>Feature a feature. <em>Sin rodeos.</em></>
                  : <>Feature by feature. <em>No spin.</em></>}
              </H2>
            </div>
            <p className="text-body leading-[1.55] text-muted-light max-w-[54ch]">
              {locale === "es"
                ? `La comparación honesta contra ${competitor}. Acepta sus fortalezas; destaca dónde queda corto para el eCommerce europeo moderno.`
                : `The honest comparison against ${competitor}. Acknowledges its strengths; clear about where it falls short for modern European eCommerce.`}
            </p>
          </div>

          {data.comparison.some((c) => c.block) ? (
            <>
              <nav
                aria-label={locale === "es" ? "Secciones de la comparativa" : "Comparison sections"}
                className="flex flex-wrap gap-2 mb-10"
              >
                {VS_BLOCKS.filter((b) => data.comparison.some((c) => c.block === b.id)).map((b) => (
                  <a
                    key={b.id}
                    href={`#${b.id}`}
                    className="px-4 py-2 rounded-pill border border-line-light-2 bg-paper-white font-mono text-label uppercase tracking-[0.06em] font-medium text-ink no-underline hover:border-ink transition-colors"
                  >
                    {locale === "es" ? b.es : b.en}
                  </a>
                ))}
              </nav>
              {VS_BLOCKS.map((b) => {
                const cats = data.comparison.filter((c) => c.block === b.id);
                if (cats.length === 0) return null;
                return (
                  <div key={b.id} id={b.id} className="scroll-mt-28 mb-14 last:mb-0">
                    <H3 className="mb-5">{locale === "es" ? b.es : b.en}</H3>
                    <VsTableCard cats={cats} competitor={competitor} locale={locale} />
                    {b.id === "technical" && data.techReportHref ? (
                      <p className="mt-4 text-small text-ink">
                        <a
                          href={data.techReportHref}
                          className="text-ink font-semibold no-underline border-b border-line-light-2 pb-px hover:border-ink"
                        >
                          {data.techReportLabel ??
                            (locale === "es"
                              ? "Lee el informe técnico completo (mediciones de campo) →"
                              : "Read the full technical report (field measurements) →")}
                        </a>
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </>
          ) : (
            <VsTableCard cats={data.comparison} competitor={competitor} locale={locale} />
          )}

          <div className="mt-6 p-6 bg-paper-white border border-line-light rounded-card text-center text-small text-ink leading-[1.55]">
            <b className="text-ink font-semibold">
              {locale === "es"
                ? `No es "${competitor} está roto".`
                : `Not "${competitor} is broken".`}
            </b>{" "}
            {locale === "es"
              ? "Funciona para su caso de uso original. Para decidir con datos medidos en el contexto europeo actual, se queda corto. "
              : "It works for its original use case. For deciding with measured data in today's European context, it falls short. "}
            <em className="italic-accent">
              {locale === "es" ? "Corre ambos 30 días y decide." : "Run both 30 days and decide."}
            </em>
          </div>
        </Container>
      </Section>

      {beforeFaq}

      {/* FAQ */}
      <FaqAccordionV3
        locale={locale}
        items={data.faqs}
        eyebrow="FAQ"
        titleEn={<>The <em>objections</em>, answered.</>}
        titleEs={<>Las <em>objeciones</em>, respondidas.</>}
        ledeEn={`What CMOs and CTOs ask before switching from ${competitor}.`}
        ledeEs={`Lo que CMOs y CTOs preguntan antes de cambiar desde ${competitor}.`}
      />

      {/* CASE STUDY (optional) */}
      {data.caseStudy ? (
        <Section ground="paper-white" className="border-t border-line-light">
          <Container narrow>
            <Eyebrow>{data.caseStudy.eyebrow}</Eyebrow>
            <h2 className="text-h3 sm:text-title font-semibold tracking-[-0.03em] text-ink mb-6 leading-[1.15]">
              {data.caseStudy.title}
            </h2>
            <blockquote className="border-l-[3px] border-quote pl-6 py-1 text-ink">
              <p className="text-lede leading-[1.45] tracking-[-0.01em] font-medium">
                &ldquo;{data.caseStudy.quote}&rdquo;
              </p>
              <cite className="block mt-4 not-italic font-mono text-label uppercase tracking-[0.06em] text-muted-light font-medium">
                {data.caseStudy.quoteAuthor}
              </cite>
            </blockquote>
            <p className="mt-6 text-small leading-[1.65] text-ink">
              {data.caseStudy.body}
            </p>
            <Link
              href={data.caseStudy.href}
              className="inline-flex items-center gap-2 mt-6 text-ink font-semibold no-underline border-b border-line-light-2 pb-px hover:border-ink"
            >
              {data.caseStudy.linkLabel} →
            </Link>
          </Container>
        </Section>
      ) : null}

      {/* FINAL CTA */}
      <FinalCtaSharedV3
        locale={locale}
        titleEn={data.ctaTitle}
        titleEs={data.ctaTitle}
        ledeEn={data.ctaLede}
        ledeEs={data.ctaLede}
      />

      {/* METHODOLOGY */}
      <ComparisonMethodology
        locale={locale}
        competitor={competitor}
        dateModified={dateModified}
      />
    </>
  );
}
