import {
  ALTERNATIVES,
  CHECKED_ON,
  CHECKED_ON_LABEL,
  type AlternativeKey,
} from "@/lib/content/analytics-alternatives";

type Locale = "en" | "es";
type Column = "consent" | "location" | "sampling" | "retention" | "attribution" | "export" | "price" | "scope";

const HEADINGS: Record<Locale, Record<Column, string>> = {
  en: {
    consent: "Visitor who rejects the banner",
    location: "Where the data lives",
    sampling: "Sampling",
    retention: "Retention",
    attribution: "Revenue attribution",
    export: "Export",
    price: "Price",
    scope: "Scope",
  },
  es: {
    consent: "Visitante que rechaza el banner",
    location: "Dónde están los datos",
    sampling: "Muestreo",
    retention: "Retención",
    attribution: "Atribución de ingresos",
    export: "Exportación",
    price: "Precio",
    scope: "Alcance",
  },
};

const COPY = {
  en: {
    tool: "Tool",
    checked: "Vendor facts checked on",
    sources: "Sources, as published by each vendor",
  },
  es: {
    tool: "Herramienta",
    checked: "Datos de cada fabricante comprobados el",
    sources: "Fuentes, tal como las publica cada fabricante",
  },
} as const;

/**
 * The comparison table of the /alternatives/* listicles, rendered from the
 * dated records in `analytics-alternatives.ts`. Real HTML table, so the
 * Markdown twin carries the same cells; sources are printed underneath so each
 * competitor fact is checkable from the page itself.
 */
export function AlternativesTable({
  tools,
  columns,
  locale = "en",
  caption,
}: {
  tools: AlternativeKey[];
  columns: Column[];
  locale?: Locale;
  caption: string;
}) {
  const h = HEADINGS[locale];
  const c = COPY[locale];
  return (
    <div className="my-10">
      <div className="overflow-x-auto rounded-box border border-line-light bg-paper-white">
        <table className="w-full min-w-[980px] border-collapse text-[0.85rem] leading-[1.5]">
          <caption className="text-left px-4 pt-4 pb-2 text-[0.9rem] font-semibold text-ink">
            {caption}{" "}
            <span className="font-normal text-muted-light">
              {c.checked} <time dateTime={CHECKED_ON}>{CHECKED_ON_LABEL[locale]}</time>.
            </span>
          </caption>
          <thead>
            <tr className="border-b border-line-light-2">
              <th scope="col" className="text-left align-bottom px-4 py-3 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-light font-semibold">
                {c.tool}
              </th>
              {columns.map((col) => (
                <th key={col} scope="col" className="text-left align-bottom px-4 py-3 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-light font-semibold">
                  {h[col]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-ink">
            {tools.map((key) => {
              const t = ALTERNATIVES[key];
              return (
                <tr key={key} className="border-b border-line-light last:border-b-0 align-top">
                  <th scope="row" className="text-left px-4 py-3 font-semibold whitespace-nowrap">
                    {t.name}
                  </th>
                  {columns.map((col) => (
                    <td key={col} className="px-4 py-3">
                      {t[col]?.[locale] ?? "—"}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <details className="mt-4 text-[0.85rem] text-muted-light">
        <summary className="cursor-pointer text-ink">{c.sources}</summary>
        <ul className="mt-3 space-y-1.5 list-none pl-0">
          {tools.map((key) => {
            const t = ALTERNATIVES[key];
            return (
              <li key={key}>
                <span className="text-ink">{t.name}:</span>{" "}
                {t.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 ? " · " : ""}
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-ink no-underline border-b border-line-light-2 hover:border-ink">
                      {s.label}
                    </a>
                  </span>
                ))}
              </li>
            );
          })}
        </ul>
      </details>
    </div>
  );
}
