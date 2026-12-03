import { docs } from "fumadocs-mdx:collections/server";
import { loader } from "fumadocs-core/source";

/** The docs tree, served under /docs/. One source for pages, sidebar and TOC. */
export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});
