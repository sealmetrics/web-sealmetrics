import Link from "next/link";
import type { Node, Root } from "fumadocs-core/page-tree";

/** Left rail: the whole docs tree, current page marked. Server-rendered, no JS. */
type Labels = Record<string, string>;

function Nodes({ nodes, current, depth, labels }: { nodes: Node[]; current: string; depth: number; labels: Labels }) {
  return (
    <ul className="docs-list" data-depth={depth}>
      {nodes.map((n, i) => {
        if (n.type === "separator") {
          return (
            <li key={i} className="docs-nav-sep">
              {n.name}
            </li>
          );
        }
        if (n.type === "folder") {
          return (
            <li key={i} className="docs-nav-folder">
              {n.index ? (
                <Link href={n.index.url} aria-current={n.index.url === current ? "page" : undefined}>
                  {n.name}
                </Link>
              ) : (
                <span className="docs-nav-group">{n.name}</span>
              )}
              <Nodes nodes={n.children} current={current} depth={depth + 1} labels={labels} />
            </li>
          );
        }
        return (
          <li key={i}>
            <Link href={n.url} aria-current={n.url === current ? "page" : undefined}>
              {labels[n.url] ?? n.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** `labels` maps a page URL to its short sidebar name (frontmatter `sidebar_label`). */
export function Sidebar({ tree, current, labels = {} }: { tree: Root; current: string; labels?: Labels }) {
  return (
    <nav aria-label="Documentation" className="docs-nav">
      <Nodes nodes={tree.children} current={current} depth={0} labels={labels} />
    </nav>
  );
}
