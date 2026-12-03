/** HTTP method pill + endpoint path, for the API reference. */
export function ApiMethod({ method, path }: { method: string; path: string }) {
  const m = method.toLowerCase();
  return (
    <span className="docs-api-method">
      <span className="docs-api-badge" data-method={m}>
        {m.toUpperCase()}
      </span>
      <code>{path}</code>
    </span>
  );
}
