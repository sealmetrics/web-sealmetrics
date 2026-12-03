/**
 * A process diagram as real text: steps in order, a step can be a group of
 * parallel branches, and side notes for the dashed edges. Replaces the
 * Docusaurus mermaid flowcharts without a diagram library, and stays readable
 * in the Markdown twin and to answer engines (a mermaid SVG is not).
 *
 *   <Flow title="Dublin, Ireland (EU)"
 *     steps={["Hit received", ["Hourly: 90 days", "Daily: 24 months"], "Purge"]}
 *     notes={["Nothing stored on the device"]} />
 */
type Step = string | string[];

export function Flow({ steps, notes = [], title }: { steps: Step[]; notes?: string[]; title?: string }) {
  return (
    <figure className="docs-flow" aria-label={title ?? "Process"}>
      {title ? <figcaption className="docs-flow-title">{title}</figcaption> : null}
      <ol className="docs-flow-steps">
        {steps.map((s, i) => (
          <li key={i} className="docs-flow-step">
            {Array.isArray(s) ? (
              <ul className="docs-flow-branches">
                {s.map((b, j) => (
                  <li key={j} className="docs-flow-box">
                    {b}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="docs-flow-box">{s}</span>
            )}
          </li>
        ))}
      </ol>
      {notes.length ? (
        <ul className="docs-flow-notes">
          {notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      ) : null}
    </figure>
  );
}
