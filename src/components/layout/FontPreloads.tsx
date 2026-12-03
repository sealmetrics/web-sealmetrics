import { preload } from "react-dom";

/**
 * Preload the two faces every page paints first: Geist and Geist Mono, one
 * variable file each (see `src/app/fonts.css`).
 *
 * `preload()` rather than two <link> elements: React 19 emits a rendered
 * <link rel="preload"> twice, once as a resource hint and once as the element.
 */
export function FontPreloads() {
  preload("/fonts/geist-variable.woff2", { as: "font", type: "font/woff2", crossOrigin: "" });
  preload("/fonts/geist-mono-variable.woff2", { as: "font", type: "font/woff2", crossOrigin: "" });
  return null;
}
