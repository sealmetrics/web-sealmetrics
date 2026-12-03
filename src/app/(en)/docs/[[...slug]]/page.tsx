import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findNeighbour } from "fumadocs-core/page-tree";
import { source } from "@/lib/docs/source";
import { docsMdxComponents } from "@/components/docs/mdx";
import { Sidebar } from "@/components/docs/Sidebar";
import { Toc } from "@/components/docs/Toc";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, ORG_ID, langOf } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";
import { Actions, Button, Eyebrow, H1, Lede, V5Page } from "@/components/v5";
import "@/components/docs/docs.css";

/**
 * Every docs page (sealmetrics.com/docs/…), rendered from content/docs by
 * Fumadocs on our own v5 layout: tree on the left, reading column on paper,
 * "On this page" on the right.
 *
 * PILOT: noindex until the design is approved and the URL map, llms.txt and
 * Markdown twins are wired (docs-kit phase 3). Remove `robots` then.
 */

type Props = { params: Promise<{ slug?: string[] }> };

const SITE = "https://sealmetrics.com";

function pageUrl(slugs: string[]) {
  return slugs.length ? `/docs/${slugs.join("/")}/` : "/docs/";
}

function metaTitle(title: string) {
  return /sealmetrics/i.test(title) ? title : `${title} — Sealmetrics Docs`;
}

type Crumb = { name: string; url: string };

/** Breadcrumb trail from the page tree: Docs › folder › … › page. */
function trail(url: string): Crumb[] {
  const root: Crumb = { name: "Docs", url: "/docs/" };
  if (url === "/docs" || url === "/docs/") return [root];
  const find = (nodes: typeof source.pageTree.children, acc: Crumb[]): Crumb[] | null => {
    for (const n of nodes) {
      if (n.type === "page" && n.url === url) return [...acc, { name: String(n.name), url: n.url }];
      if (n.type === "folder") {
        const here = [...acc, { name: String(n.name), url: n.index?.url ?? "" }];
        if (n.index?.url === url) return here;
        const hit = find(n.children, here);
        if (hit) return hit;
      }
    }
    return null;
  };
  return [root, ...(find(source.pageTree.children, []) ?? [])];
}

/** Short sidebar names declared in frontmatter, keyed by URL. */
const navLabels: Record<string, string> = Object.fromEntries(
  source
    .getPages()
    .filter((p) => p.data.sidebar_label)
    .map((p) => [p.url, p.data.sidebar_label as string]),
);

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug = [] } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const url = `${SITE}${pageUrl(slug)}`;
  const title = metaTitle(page.data.title);
  const description = page.data.description ?? "";
  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "Sealmetrics",
      locale: "en_US",
      type: "article",
      images: [ogImage("/docs/")],
    },
    twitter: {
      card: "summary_large_image",
      site: "@sealmetrics",
      title,
      description,
      images: [ogImage("/docs/")],
    },
    alternates: { canonical: url },
  };
}

export default async function DocsPage({ params }: Props) {
  const { slug = [] } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const url = pageUrl(slug); // canonical form, with the trailing slash
  const treeUrl = page.url; // the page tree's form, without it
  const crumbs = trail(treeUrl).map((c) => ({ ...c, url: c.url && !c.url.endsWith("/") ? `${c.url}/` : c.url }));
  const section = crumbs.length > 2 ? crumbs.slice(1, -1).map((c) => c.name).join(" · ") : "Documentation";
  const { previous, next } = findNeighbour(source.pageTree, treeUrl);

  const techArticle = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: page.data.heading ?? page.data.title,
    description: page.data.description,
    url: `${SITE}${url}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${url}` },
    inLanguage: langOf(url),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website` },
  };

  return (
    <V5Page className="bg-v5-paper text-v5-ink">
      <JsonLd data={techArticle} />
      <JsonLd data={breadcrumbSchema(crumbs.filter((c) => c.url).map((c) => ({ name: c.name, url: c.url })))} />
      <div className="docs-shell">
        <aside className="docs-rail docs-rail-left">
          <p className="docs-rail-label">Documentation</p>
          <Sidebar tree={source.pageTree} current={treeUrl} labels={navLabels} />
        </aside>

        <article className="docs-main">
          {/* Below 1024px the tree folds into a menu above the article. */}
          <details className="docs-nav-mobile" data-md="skip">
            <summary>Docs menu</summary>
            <Sidebar tree={source.pageTree} current={treeUrl} labels={navLabels} />
          </details>
          <nav aria-label="Breadcrumb" className="docs-crumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.url + i}>
                  <span aria-hidden="true">/</span>
                  {i < crumbs.length - 1 && c.url ? (
                    <Link href={c.url}>{c.name}</Link>
                  ) : (
                    <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <header className="docs-header">
            <Eyebrow>{section}</Eyebrow>
            <H1 className="docs-h1">{page.data.heading ?? page.data.title}</H1>
            {page.data.description ? <Lede className="docs-lede">{page.data.description}</Lede> : null}
          </header>

          <div className="docs-prose">
            <MDX components={docsMdxComponents} />
          </div>

          {(previous || next) && (
            <nav aria-label="Previous and next page" className="docs-pager" data-md="skip">
              {previous ? (
                <Link href={previous.url} className="docs-pager-link">
                  <span>Previous</span>
                  {previous.name}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={next.url} className="docs-pager-link docs-pager-next">
                  <span>Next</span>
                  {next.name}
                </Link>
              ) : null}
            </nav>
          )}

          <section className="docs-cta" aria-labelledby="docs-cta-title">
            <p id="docs-cta-title" className="docs-cta-title">
              Measure the visits your cookie banner hides.
            </p>
            <p className="docs-cta-text">The first 1M events are free and no card is needed.</p>
            <Actions className="mt-5">
              <Button href="/free-account/">Open my free account</Button>
              <Button href="/demo/" variant="ghost-dark">
                Book a demo
              </Button>
            </Actions>
          </section>
        </article>

        <aside className="docs-rail docs-rail-right">
          <Toc items={page.data.toc} />
        </aside>
      </div>
    </V5Page>
  );
}
