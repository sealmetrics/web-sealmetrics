import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import { remarkAdmonition } from "fumadocs-core/mdx-plugins";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

/**
 * Docs content (sealmetrics.com/docs/). Fumadocs is used as the engine only:
 * it compiles the MDX, builds the page tree and the table of contents. Every
 * pixel of the layout is ours (src/components/docs), on the v5 tokens.
 */
export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    // sidebar_label: the short name in the left rail when the title is long.
    schema: pageSchema.extend({
      sidebar_label: z.string().optional(),
      // heading: the visible H1 when it differs from the SEO title.
      heading: z.string().optional(),
    }),
  },
});

export default defineConfig({
  mdxOptions: {
    // Docusaurus admonitions (:::note … :::) become <Callout type="…">, so the
    // migrated files keep their syntax. Every Docusaurus type keeps its own name.
    remarkPlugins: [
      [
        remarkAdmonition,
        {
          typeMap: {
            note: "note",
            tip: "tip",
            info: "info",
            warning: "warning",
            caution: "caution",
            danger: "danger",
            important: "important",
          },
        },
      ],
    ],
    // Images stay plain <img src> paths under public/ (no static imports, which
    // the docs layout would print as [object Object]); sizes are read from disk.
    remarkImageOptions: { useImport: false, publicDir: "public" },
    // Code is always on a dark slab (v5: product windows are dark), so one theme.
    rehypeCodeOptions: {
      themes: { light: "github-dark-default", dark: "github-dark-default" },
      // Preload every language the docs use ("text" and "plaintext" are built in). With
      // on-demand loading, parallel compiles on CI could render a block before
      // its grammar arrived, changing its label and so the page's text hash
      // (.seo-lastmod.json drift on /docs/api/comparison/, 3 Dec 2026).
      langs: ["json", "javascript", "js", "http", "bash", "html", "python", "tsx", "php", "jsx", "sql", "typescript", "ts", "vue", "csv", "toml", "markdown", "liquid"],
      lazy: false,
      // The frame shows the language; no icon is wanted on the <pre>.
      addLanguageClass: true,
      icon: false,
    },
  },
});
