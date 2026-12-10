"use client";

import {
  type QuizAnswers,
  buildComparison,
  getLossRate,
  getTrafficVolume,
  getToolName,
  formatNumber,
} from "@/lib/content/diagnostic";

interface ComparisonRevealProps {
  answers: QuizAnswers;
}

export function ComparisonReveal({ answers }: ComparisonRevealProps) {
  const rows = buildComparison(answers);
  const toolName = getToolName(answers.currentTool ?? "ga4");
  const lossRate = getLossRate(answers);
  const traffic = getTrafficVolume(answers);
  const recovered = Math.round(traffic * lossRate);

  return (
    <section className="py-16 bg-paper-white border-t border-warm-100">
      <div className="mx-auto w-[min(var(--container-text),calc(100%_-_32px))]">
        <p className="text-label font-medium tracking-[0.08em] uppercase text-text-tertiary mb-3">
          Your comparison
        </p>
        <h2 className="headline-sub mb-8">
          Today with {toolName} vs. with Sealmetrics
        </h2>

        {/* Comparison table */}
        <div className="border border-warm-100 rounded-[4px] overflow-hidden">
          {/* Header row */}
          <div className="grid grid-cols-3 bg-paper border-b border-warm-100">
            <div className="p-4 text-label font-medium text-text-tertiary uppercase tracking-[0.06em]">
              Metric
            </div>
            <div className="p-4 text-label font-medium text-text-tertiary uppercase tracking-[0.06em]">
              Today
            </div>
            <div className="p-4 text-label font-medium text-text-tertiary uppercase tracking-[0.06em]">
              Sealmetrics
            </div>
          </div>

          {/* Data rows */}
          {rows.map((row, i) => (
            <div
              key={row.metric}
              className={`grid grid-cols-3 ${i < rows.length - 1 ? "border-b border-warm-100" : ""}`}
            >
              <div className="p-4 text-small text-text-body">
                {row.metric}
              </div>
              <div className="p-4 text-small text-text-secondary font-mono text-small">
                {row.current}
              </div>
              <div
                className={`p-4 text-small font-mono text-small ${row.highlight ? "text-green-muted font-medium" : "text-text-body"}`}
              >
                {row.sealmetrics}
              </div>
            </div>
          ))}
        </div>

        {/* Impact summary */}
        <div className="mt-8 p-6 bg-white border border-warm-100 rounded-[4px]">
          <p className="text-small text-text-body leading-relaxed">
            <span className="font-medium text-text-primary">
              The bottom line:
            </span>{" "}
            by this estimate, up to{" "}
            <span className="font-mono font-medium text-green-muted">
              {formatNumber(recovered)}
            </span>{" "}
            sessions per month that are currently invisible to your analytics
            could be measured without cookies. How many depends on your
            implementation — the way to know is to measure in parallel.
          </p>
        </div>

        {/* Social proof */}
        <p className="text-small text-text-secondary text-center mt-6">
          Measured case: over 48 days at Incapto, Sealmetrics recorded 41% more visits than GA4.
          Your figure will be different: measure it.
        </p>
      </div>
    </section>
  );
}
