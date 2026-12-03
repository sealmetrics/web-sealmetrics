"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Docs search, on Pagefind. The postbuild step indexes the exported docs HTML
 * (only what sits inside data-pagefind-body) into /docs/pagefind/, split into
 * small fragments: a query downloads only the fragments it needs, never the
 * whole index, and runs in the browser. No server, no third party.
 *
 * A button opens a native <dialog>. ⌘K / Ctrl+K opens it, Esc closes it,
 * arrows and Enter move through the results. Nothing is stored.
 */

type PagefindData = {
  url: string;
  meta: { title?: string };
  excerpt: string;
  sub_results?: { title: string; url: string; excerpt: string }[];
};
type Pagefind = {
  options: (o: { baseUrl?: string }) => Promise<void>;
  init: () => Promise<void>;
  debouncedSearch: (
    q: string,
    opts?: object,
    ms?: number,
  ) => Promise<{ results: { id: string; data: () => Promise<PagefindData> }[] } | null>;
};
type Hit = { key: string; url: string; title: string; excerpt: string; kind: "page" | "section" };

const BUNDLE = "/docs/pagefind/pagefind.js";
let loading: Promise<Pagefind> | null = null;

function loadPagefind(): Promise<Pagefind> {
  // Not a module the bundler can see: it is written by the postbuild step.
  loading ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ BUNDLE).then(async (pf: Pagefind) => {
    // URLs are site-root paths; without this Pagefind prefixes the bundle's /docs/.
    await pf.options({ baseUrl: "/" });
    await pf.init();
    return pf;
  });
  return loading;
}

/** Pagefind returns URLs with or without the trailing slash; the site uses it. */
function withSlash(url: string) {
  const [path, hash] = url.split("#");
  const p = path.endsWith("/") || path.endsWith(".html") ? path : `${path}/`;
  return hash ? `${p}#${hash}` : p;
}

/** `shortcut`: only one instance on the page should own ⌘K. */
export function Search({ shortcut = true }: { shortcut?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [active, setActive] = useState(0);

  function open() {
    dialog.current?.showModal();
    input.current?.focus();
    loadPagefind().catch(() => setState("error"));
  }

  function go(url: string) {
    dialog.current?.close();
    const [path, hash] = url.split("#");
    // Same page: jump to the heading. The router does not move to a hash on the current path.
    if (path === window.location.pathname && hash) {
      window.location.hash = hash;
      return;
    }
    router.push(url);
  }

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shortcut]);

  useEffect(() => {
    setActive(0);
    const q = query.trim();
    if (!q) {
      setHits([]);
      setState("idle");
      return;
    }
    let cancelled = false;
    setState("loading");
    loadPagefind()
      .then(async (pf) => {
        const search = await pf.debouncedSearch(q, {}, 120);
        if (!search || cancelled) return; // superseded by a newer query
        const pages = await Promise.all(search.results.slice(0, 8).map((r) => r.data()));
        if (cancelled) return;
        const out: Hit[] = [];
        for (const p of pages) {
          out.push({ key: p.url, url: withSlash(p.url), title: p.meta.title ?? p.url, excerpt: p.excerpt, kind: "page" });
          for (const sub of (p.sub_results ?? []).filter((s) => s.url !== p.url).slice(0, 3)) {
            out.push({ key: sub.url, url: withSlash(sub.url), title: sub.title, excerpt: sub.excerpt, kind: "section" });
          }
        }
        setHits(out);
        setState("done");
      })
      .catch(() => !cancelled && setState("error"));
    return () => {
      cancelled = true;
    };
  }, [query]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, hits.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && hits[active]) {
      e.preventDefault();
      go(hits[active].url);
    }
  }

  return (
    <>
      <button type="button" className="docs-search-button" onClick={open} aria-haspopup="dialog">
        <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span>Search docs</span>
        <kbd>⌘K</kbd>
      </button>

      <dialog
        ref={dialog}
        className="docs-search-dialog"
        aria-label="Search the documentation"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="docs-search-panel">
          <input
            ref={input}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search the documentation"
            aria-label="Search the documentation"
            aria-controls="docs-search-results"
            autoComplete="off"
            spellCheck={false}
          />
          <ul id="docs-search-results" className="docs-search-results" role="listbox">
            {state === "done" && hits.length === 0 ? <li className="docs-search-empty">No results for “{query.trim()}”</li> : null}
            {state === "error" ? <li className="docs-search-empty">Search is not available right now.</li> : null}
            {hits.map((hit, i) => (
              <li key={hit.key} role="option" aria-selected={i === active}>
                <a
                  href={hit.url}
                  data-kind={hit.kind}
                  onMouseEnter={() => setActive(i)}
                  onClick={(e) => {
                    e.preventDefault();
                    go(hit.url);
                  }}
                >
                  <span className="docs-search-title">{hit.title}</span>
                  {/* Pagefind escapes the page text and adds only <mark> around matches. */}
                  <span className="docs-search-excerpt" dangerouslySetInnerHTML={{ __html: hit.excerpt }} />
                </a>
              </li>
            ))}
          </ul>
          <p className="docs-search-foot">↑↓ to move · Enter to open · Esc to close</p>
        </div>
      </dialog>
    </>
  );
}
