import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "@/app/globals.css";
import "@/app/fonts.css";

/* ============================================================
   ROOT SHELL · v5 (redesign, in progress)
   Pages of the new design live in this route group so they do not inherit
   the Signal v4 shell: SharedLayout wraps every page in #main-content, where
   the Signal compatibility layer forces `border-radius: 0 !important`, and v5
   is rounded. Only internal, noindex pages live here during phase 0; the v5
   header, footer and tracker arrive with phase 1.
   `data-design-system="v5"` is what scripts/audit-signal-design.mjs reads to
   apply the v5 checks instead of the Signal ones.
   ============================================================ */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050606",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sealmetrics.com"),
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
    ],
  },
};

export default function V5RootLayout({ children }: { children: React.ReactNode }) {
  preload("/fonts/geist-variable.woff2", { as: "font", type: "font/woff2", crossOrigin: "" });
  preload("/fonts/geist-mono-variable.woff2", { as: "font", type: "font/woff2", crossOrigin: "" });
  return (
    <html lang="en">
      <body
        data-design-system="v5"
        className="antialiased"
        /* Inline on purpose: the unlayered `body` rule in globals.css (Signal paper,
           Onest) would beat utility classes; inline wins without touching it. */
        style={{
          background: "var(--color-v5-night)",
          color: "var(--color-v5-text-dark)",
          fontFamily: "var(--font-v5-sans)",
          fontSize: "var(--text-v5-body)",
          lineHeight: "var(--leading-v5-body)",
        }}
      >
        {children}
      </body>
    </html>
  );
}
