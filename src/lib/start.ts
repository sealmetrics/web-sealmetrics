/**
 * "Start now" — the site's primary call to action since 10 Dec 2026 (Rafa).
 *
 * Every primary CTA on the site points at /start (ES /es/empieza), a router
 * that sends the visitor straight to where they can begin: the Sealmetrics
 * listing in their assistant's directory (Claude, ChatGPT), a one-click MCP
 * install (Cursor, VS Code), a one-line command (Claude Code, Codex), or the
 * web sign-up when they use no assistant. The account is created inside the
 * connector's own sign-in, with no card and the Terms accepted there.
 *
 * Booking a demo is no longer a primary CTA anywhere. /demo stays live for
 * groups with many sites or a procurement process, reached from /pricing
 * (Enterprise), the footer and the bottom of /start.
 *
 * Import these instead of hard-coding the path or the label, so a later change
 * of wording or destination is one edit.
 */

export type StartLocale = "en" | "es";

export const START_PATH = { en: "/start/", es: "/es/empieza/" } as const;

export const START_LABEL = { en: "Start now", es: "Empieza ahora" } as const;

export function startHref(locale: StartLocale = "en"): string {
  return START_PATH[locale];
}

export function startLabel(locale: StartLocale = "en"): string {
  return START_LABEL[locale];
}

/** Hosted MCP endpoint. Same value as MCP_ENDPOINT in content/mcp-setup.ts. */
export const MCP_URL = "https://mcp.sealmetrics.com/mcp";

/** Sealmetrics listings in the assistants' own directories (Rafa, 10 Dec 2026). */
export const CLAUDE_DIRECTORY_URL = "https://claude.ai/directory/sealmetrics-mcp";
export const CHATGPT_DIRECTORY_URL =
  "https://chatgpt.com/plugins/plugin_asdk_app_6aa5672de100819198bb079e9546ee0e";

/** Web sign-up, for visitors who use no assistant. */
export const REGISTER_URL = "https://my.sealmetrics.com/register";
