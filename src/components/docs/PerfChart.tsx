import { Fragment } from "react";

/**
 * Tracker performance charts (ported from the Docusaurus PerfChart). Bars are
 * at true linear scale and direct-labelled. Sealmetrics is the acid bar; the
 * other vendors are neutral tones, because colour here is data, not emphasis.
 */
export type SeriesColor = "seal" | "ga4" | "adobe" | "legacy" | "matomo" | "piwik";

export interface BarItem {
  label: string;
  sublabel?: string;
  value: number;
  display: string;
  color: SeriesColor;
}

export function BarChart({ items, max, note }: { items: BarItem[]; max?: number; note?: string }) {
  const m = max ?? Math.max(...items.map((i) => i.value));
  return (
    <div className="docs-chart">
      {items.map((it, i) => {
        const pct = Math.max((it.value / m) * 100, 0.5);
        return (
          <div className="docs-chart-row" key={i}>
            <div className="docs-chart-lbl">
              <b>{it.label}</b>
              {it.sublabel}
            </div>
            <div className="docs-chart-track">
              <div className="docs-chart-bar" data-series={it.color} style={{ width: `${pct}%` }} />
              <span className="docs-chart-val" style={{ left: `calc(${Math.min(pct, 74)}% + 8px)` }}>
                {it.display}
              </span>
            </div>
          </div>
        );
      })}
      {note ? <p className="docs-chart-note">{note}</p> : null}
    </div>
  );
}

export interface TimelineSeg {
  t0: number;
  t1: number;
  color: SeriesColor;
  opacity?: number;
}
export interface TimelineMark {
  t: number;
  label?: string;
}
export interface TimelineRow {
  label: string;
  sublabel?: string;
  segs: TimelineSeg[];
  marks?: TimelineMark[];
}

export function Timeline({ rows, scale, axis }: { rows: TimelineRow[]; scale: number; axis: string[] }) {
  return (
    <div className="docs-chart">
      {rows.map((row, i) => (
        <div className="docs-chart-tlrow" key={i}>
          <div className="docs-chart-lbl">
            <b>{row.label}</b>
            {row.sublabel}
          </div>
          <div className="docs-chart-tltrack">
            {row.segs.map((s, j) => (
              <div
                key={j}
                className="docs-chart-tseg"
                data-series={s.color}
                style={{
                  left: `${(s.t0 / scale) * 100}%`,
                  width: `${Math.max(((s.t1 - s.t0) / scale) * 100, 0.6)}%`,
                  opacity: s.opacity ?? 1,
                }}
              />
            ))}
            {(row.marks ?? []).map((mk, j) => {
              const pct = (mk.t / scale) * 100;
              return (
                <Fragment key={`m${j}`}>
                  <div className="docs-chart-tmark" style={{ left: `${pct}%` }} />
                  {mk.label ? (
                    <span className="docs-chart-tlbl" style={pct > 78 ? { right: `${100 - pct + 1}%` } : { left: `${pct + 1}%` }}>
                      {mk.label}
                    </span>
                  ) : null}
                </Fragment>
              );
            })}
          </div>
        </div>
      ))}
      <div className="docs-chart-axis">
        {axis.map((a, i) => (
          <span key={i}>{a}</span>
        ))}
      </div>
    </div>
  );
}
