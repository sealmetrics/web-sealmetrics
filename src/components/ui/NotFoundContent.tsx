"use client";

import { useEffect } from "react";
import Link from "next/link";
import { START_LABEL, START_PATH } from "@/lib/start";
import { pushEvent } from "@/lib/analytics";

/**
 * The 404 body. Single source of truth for two consumers:
 *   - src/app/(en)/not-found.tsx — client-side `notFound()` inside the app
 *   - src/app/(en)/404-page/page.tsx — the route the build turns into
 *     out/404.html, which is what GitHub Pages serves for unknown URLs
 *
 * They must not drift: the second one is the only 404 a real visitor from
 * Google or an AI crawler will ever see.
 */
export function NotFoundContent() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      pushEvent({ event: "404", path: window.location.pathname });
    }
  }, []);

  return (
    <section className="pt-40 pb-20 bg-paper-white min-h-[70vh] flex items-center">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] text-center">
        <p
          className="font-mono font-medium text-dim-light leading-none mb-8 tabular-nums"
          style={{ fontSize: "var(--text-close)" }}
        >
          404
        </p>
        <h1 className="h-display mx-auto" style={{ fontSize: "var(--text-h1)", maxWidth: "20ch" }}>
          Page <em>not found.</em>
        </h1>
        <p className="mt-8 text-muted-light max-w-[50ch] mx-auto leading-[1.55]" style={{ fontSize: "var(--text-body)" }}>
          The page you are looking for does not exist or has been moved. Here are some helpful links instead.
        </p>
        <div data-md="skip" className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-[46px] px-5 rounded-pill bg-acid text-black text-small font-medium no-underline shadow-acid hover:-translate-y-px transition-transform"
          >
            Go to homepage →
          </Link>
          <Link
            href={START_PATH.en}
            className="inline-flex items-center gap-2 px-7 py-4 border border-line-light-2 text-ink rounded-box text-small font-semibold no-underline hover:bg-paper-white transition-colors"
          >
            {START_LABEL.en}
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-small">
          {[
            { href: "/product", label: "Product" },
            { href: "/pricing", label: "Pricing" },
            { href: "/how-it-works", label: "How it works" },
            { href: "/blog", label: "Blog" },
            { href: "/glossary", label: "Glossary" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="text-muted-light no-underline border-b border-line-light-2 pb-0.5 hover:text-ink transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
