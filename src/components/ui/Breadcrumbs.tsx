import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

/**
 * Breadcrumb trail, one line.
 *
 * - Never wraps: items are `whitespace-nowrap` and the middle/last ones are cut
 *   with an ellipsis (full text in `title`) when the line is too long.
 * - Below `sm` only the parent is shown, as "← parent" (the current page is the H1 right below).
 * - `width` aligns the trail with the page content. It snaps to the site's three
 *   content widths (page 1080, mid 880, text 720), the same box as `Container`.
 * - `tone="dark"` + `flush` is for use inside a dark hero that already provides
 *   the container and the top spacing.
 * Texts and the BreadcrumbList JSON-LD are not touched here.
 */
export function Breadcrumbs({
  items,
  locale = "en",
  width = 1080,
  tone = "light",
  flush = false,
}: {
  items: BreadcrumbItem[];
  locale?: "en" | "es";
  width?: number;
  tone?: "light" | "dark";
  flush?: boolean;
}) {
  const rootLabel = locale === "es" ? "Inicio" : "Home";
  const rootHref = locale === "es" ? "/es" : "/";
  const dark = tone === "dark";
  const text = dark ? "text-muted-dark" : "text-muted-light";
  const hover = dark ? "hover:text-text-dark" : "hover:text-ink";
  const linkCls = `no-underline ${hover} transition-colors`;
  const box = width >= 1000 ? "page" : width >= 840 ? "mid" : "text";

  // On mobile only the parent survives: the item before the current page, or Home.
  const all = [{ label: rootLabel, href: rootHref as string | undefined }, ...items];
  const parentIdx = Math.max(all.length - 2, 0);

  return (
    <nav
      aria-label="Breadcrumb"
      style={flush ? undefined : { width: `min(var(--container-${box}), calc(100% - 32px))` }}
      className={flush ? "min-w-0" : "mx-auto pt-28 pb-0"}
    >
      <ol className={`m-0 flex min-w-0 flex-nowrap items-center gap-2 p-0 text-label leading-5 list-none ${text}`}>
        {all.map((item, i) => {
          const last = i === all.length - 1;
          const root = i === 0;
          const isParent = i === parentIdx && !last;
          const mobile = isParent || all.length === 1 ? "" : "max-sm:hidden";
          return (
            <li
              key={`${i}-${item.label}`}
              className={`flex items-center gap-2 whitespace-nowrap ${root ? "shrink-0" : "min-w-0 shrink"} ${mobile}`}
            >
              {!root ? (
                <span aria-hidden="true" className="shrink-0 opacity-50 max-sm:hidden">
                  /
                </span>
              ) : null}
              {isParent ? (
                <span aria-hidden="true" className="sm:hidden">
                  ←
                </span>
              ) : null}
              {item.href && !last ? (
                <Link href={item.href} title={item.label} className={`${linkCls} min-w-0 truncate`}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" title={item.label} className="min-w-0 truncate">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
