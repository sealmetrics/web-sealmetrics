import type { ReactNode } from "react";

/**
 * Visual blocks for the category pages (CategoryArticle). They carry NO copy:
 * every string comes from the page data in `src/lib/content/verified-analytics.ts`,
 * so the EN and ES pages cannot drift and Content/Compliance review text in one
 * place. Icons are picked by name from the fixed set below.
 *
 * None of these blocks renders a heading element: the page keeps exactly the
 * same H1 and H2 outline, which is what the SEO and GEO checks read.
 */

export type IconName =
  | "visit"
  | "database"
  | "agent"
  | "orders"
  | "clock"
  | "book"
  | "plug"
  | "lock"
  | "scale"
  | "eye"
  | "check"
  | "cross";

const PATHS: Record<IconName, ReactNode> = {
  visit: (
    <>
      <path d="M3 12s3.6-6.5 9-6.5S21 12 21 12s-3.6 6.5-9 6.5S3 12 3 12Z" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
      <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
    </>
  ),
  agent: (
    <>
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 8V4.5" />
      <circle cx="12" cy="3.6" r="1" />
      <circle cx="9" cy="13.5" r="1.1" />
      <circle cx="15" cy="13.5" r="1.1" />
    </>
  ),
  orders: (
    <>
      <path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2v-17Z" />
      <path d="M9.5 8.5h5M9.5 12h5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  book: (
    <>
      <path d="M4.5 5.5c2.7-1 5.3-.8 7.5 1 2.2-1.8 4.8-2 7.5-1v12.5c-2.7-1-5.3-.8-7.5 1-2.2-1.8-4.8-2-7.5-1V5.5Z" />
      <path d="M12 6.5V19" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3.5v5M15 3.5v5" />
      <path d="M6.5 8.5h11v3.2a5.5 5.5 0 0 1-11 0V8.5Z" />
      <path d="M12 17.2v3.3" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  scale: (
    <>
      <path d="M12 4v16M7 20h10" />
      <path d="M4.5 7.5h15" />
      <path d="m4.5 7.5-2.6 6.2a3.2 3.2 0 0 0 5.2 0L4.5 7.5ZM19.5 7.5l-2.6 6.2a3.2 3.2 0 0 0 5.2 0L19.5 7.5Z" />
    </>
  ),
  eye: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  cross: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {PATHS[name]}
    </svg>
  );
}

/** Square tile that holds a card icon. */
export function IconTile({ name }: { name: IconName }) {
  return (
    <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-acid-dim text-acid-ink-strong ring-1 ring-inset ring-[rgba(79,105,0,0.25)]">
      <Icon name={name} />
    </span>
  );
}

/* ------------------------------------------------------------------ */

export type Pill = { value: string; label: string };

/** Hero: 3-4 key facts, big mono value over a short label. */
export function Pills({ items }: { items: Pill[] }) {
  return (
    <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
      {items.map((p) => (
        <li
          key={p.label}
          className="rounded-[14px] border border-line-dark-2 bg-surface-2 px-4 py-3.5"
        >
          <span className="block font-mono text-[1.15rem] font-medium leading-tight text-acid sm:text-[1.3rem]">
            {p.value}
          </span>
          <span className="mt-1.5 block text-[0.8rem] leading-[1.4] text-muted-dark">{p.label}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */

export type FlowStep = { icon: IconName; label: string; text?: string };
export type Flow = { caption: string; steps: FlowStep[] };

/**
 * A left-to-right scheme (top to bottom on a phone): each step is a tile with
 * an icon, a short label and an optional line; arrows join the tiles.
 */
export function FlowDiagram({ flow }: { flow: Flow }) {
  return (
    <figure className="mx-0 my-8 rounded-card border border-line-light bg-paper-white p-5 shadow-float sm:p-6">
      <figcaption className="mb-4 font-mono text-[12px] uppercase tracking-[0.06em] text-acid-ink">
        {flow.caption}
      </figcaption>
      <ol className="m-0 flex list-none flex-col items-stretch gap-2 p-0 sm:flex-row sm:items-stretch sm:gap-0">
        {flow.steps.map((s, i) => (
          <li key={s.label} className="flex flex-1 flex-col items-stretch sm:flex-row sm:items-stretch">
            <div className="flex flex-1 items-center gap-3 rounded-[14px] border border-line-light bg-paper px-4 py-3.5 sm:flex-col sm:items-start sm:gap-2">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-night text-acid">
                <Icon name={s.icon} className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.95rem] font-semibold leading-tight text-ink">{s.label}</span>
                {s.text ? (
                  <span className="mt-1 block text-[0.8rem] leading-[1.4] text-muted-light">{s.text}</span>
                ) : null}
              </span>
            </div>
            {i < flow.steps.length - 1 ? (
              <span
                aria-hidden
                className="flex shrink-0 items-center justify-center py-0.5 text-acid-ink sm:px-1.5 sm:py-0"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-90 sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}

/* ------------------------------------------------------------------ */

export type IsIsNot = {
  isLabel: string;
  is: string[];
  notLabel: string;
  not: string[];
};

/** Two cards side by side: what it is (check marks) and what it is not (crosses). */
export function IsIsNotBlock({ data, render }: { data: IsIsNot; render: (t: string) => ReactNode }) {
  const col = (label: string, items: string[], ok: boolean) => (
    <div
      className={`rounded-card border p-5 ${
        ok ? "border-[rgba(79,105,0,0.35)] bg-acid-dim" : "border-line-light-2 bg-paper-white"
      }`}
    >
      <p className="m-0 mb-3 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.06em] text-ink">
        <span
          className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
            ok ? "bg-acid-ink text-paper-white" : "bg-negative-light text-paper-white"
          }`}
        >
          <Icon name={ok ? "check" : "cross"} className="h-3.5 w-3.5" />
        </span>
        {label}
      </p>
      <ul className="m-0 list-none space-y-2.5 p-0 text-[0.92rem] leading-[1.55] text-text-body">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5">
            <span aria-hidden className={`mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full ${ok ? "bg-acid-ink" : "bg-negative-light"}`} />
            <span>{render(t)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {col(data.isLabel, data.is, true)}
      {col(data.notLabel, data.not, false)}
    </div>
  );
}
