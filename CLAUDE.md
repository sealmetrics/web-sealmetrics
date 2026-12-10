# Sealmetrics Marketing Website

## Project

Marketing website for Sealmetrics — cookieless web analytics platform for marketing and performance leaders (CMOs, e-commerce managers) at European e-commerce, hotel and travel groups and agencies; see `03-customers/icp.md` in the brain for the current definition. Do not state a revenue threshold in public copy. The site educates before it sells.

## Source of truth for claims and messaging

The rules on claims (Schrems II, "100%", universal figures), competitors, ICP, tone and CTA live in the brain, in **`11-quality/REGLAS-UNIFICADAS.md`**, with `11-quality/compliance.md` holding the full approved and blocked wording. **If this file disagrees with them, the brain wins.** Do not restate a ruling here in different words; link to it. Design, structure and build rules below stay owned by this repo.

## Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript (strict)
- Tailwind CSS 4 (v4 syntax with `@theme` block in globals.css)
- Static export (`output: "export"` in next.config.ts)
- Fonts: **Geist** (headlines + body) and **Geist Mono** (labels, data), self-hosted in `public/fonts`
- No additional JS libraries (no Framer Motion, no animation libs)

## Design System Rules (v5)

> Canonical source is this file. `AGENTS.md` is a symlink to it, so the two cannot drift — an earlier untracked copy went stale and reintroduced retired rules.

> v5 is the site's only design system since December 2026, built from the home mockup (v42–v44); `MIGRATION-INVENTORY.md` records how the pages were migrated. **Every page body is wrapped in `<V5Page>`**; only the 44 redirect stubs are not. The earlier systems (v3, Signal v4) are retired and their code was removed on 3 Dec 2026.

- **The contract is `src/components/v5` (orchestrator-owned):** `V5Page` (one per page, outermost element of the page body), `Section` (ground: `night`, `night-2`, `paper`, `paper-white`), `Container`, `Eyebrow`, `H1`/`H2`/`H3`, `Lede`, `Button` (`acid`, `white`, `ghost-dark`, `ghost-light`), `Actions` (carries `data-md="skip"`), `Badge`, `Card`. Use them instead of re-creating styles; if a page needs something new, ask for it rather than forking a local copy
- **`<V5Page>` renders `.v5-scope` and `data-design-system="v5"`:** the shared-class rules in `globals.css` ("V5 · SHARED CLASSES") hang from `.v5-scope`, and the build gate reads the marker. Do not rename either without updating `scripts/audit-signal-design.mjs`
- **The shared components in `src/components/ui` are already restyled with v5 tokens** and keep their semantic structure (visible FAQ, HowTo, `data-md="skip"`, PostByline dates). Use them as they are
- **Reference page:** `/design-system/` (noindex, internal) renders the tokens, the primitives and the shared components inside the real shell

- **One scale for every page (Rafa, 10 Dec 2026)**: type is `text-close` 72 · `text-h1` 56 · `text-h2` 44 · `text-title` 24 · `text-h3` 20 · `text-lede` 18 · `text-body` 16 · `text-small` 14 · `text-label` 12 (desktop px; the top three are fluid). Widths are `max-w-page` 1080 (header, footer, wide blocks; `Container`), `max-w-mid` 880 and `max-w-text` 720 (reading column). Section rhythm is `--section-y` (64→80px), the same as `Section`. Never hard-code a px/rem font size, a content width or a section padding, in TSX or in CSS: use the token. `scripts/audit-design-scale.mjs` fails the build on any of them (`npm run audit:design-scale` runs it alone, in milliseconds); a real exception carries a `design-scale-ignore` comment with the reason
- **Tokens live in the `@theme` block of `globals.css`**: `--color-*`, `--font-sans`/`--font-mono`, `--text-*` (`close`, `h1`, `h2`, `title`, `h3`, `lede`, `body`, `small`, `label`), `--tracking-*` and `--leading-*` (`display`, `heading`, …), `--radius-chip` (8px), `--radius-box` (12px), `--radius-card` (16px), `--radius-pill`, `--shadow-acid`/`-float`/`-window` and `--container-page`. Use them; do not hard-code new values. They were measured from the mockup's CSS, not invented. The radii have their own names so that Tailwind's default radius scale, which `rounded-lg` uses, keeps its values
- **Legacy tokens and classes:** the end of the `@theme` block still holds older tokens whose values match no v5 token (`text-primary`/`-body`/`-secondary`/`-tertiary`, `warm-100`…`warm-900`, `ink-soft`, `brand`, `green-muted`, `dark-text*`, `hairline`…), and older page bodies still use the shared classes `h-display`, `h-section`, `headline-*`, `eyebrow`, `italic-accent`, `text-brand`, `bg-brand` and `section-dark`, styled in v5 under `.v5-scope`. `font-serif` is an alias of Geist. Never use any of them in new work; they wait for a design pass
- **Two grounds that alternate:** dark slabs (`night` #050606, `night-2`, `night-3`, text `#EDEDED`, muted `#9A9C9E`) for the hero, product windows and the closing CTA; paper (`paper` #F4F1E8, `paper-white`, ink #111412, muted `#55594F`) for reading sections
- **Acid `#CBFF3D` is the accent:** primary CTA fill, live badges, glows, and text only on dark. On paper, accent text is `acid-ink` #4F6900 (5.55:1). Green, red and amber are data semantics only (`positive-dark`, `negative-dark`, `negative-light` #B5423B, `warn`; `quote` #2E5C8A for the pull-quote border), never emphasis or CTA
- **Type is sans only (Rafa, 2 Dec 2026: no serif):** Geist for headlines and body, Geist Mono for labels, data and code. Both are self-hosted in `public/fonts` (`fonts.css`); never load Google Fonts. Headlines weight 600 with negative tracking (`--tracking-display` −0.055em, `--tracking-heading` −0.045em); labels Geist Mono 12px uppercase with +0.06em
- **Geometry is rounded with soft depth:** radius 8/12/16px, and pill (999px) for buttons and badges. Shadows are soft (`--shadow-acid` on the acid CTA, `--shadow-float` on paper cards, `--shadow-window` on product windows), never a hard offset
- **Contrast:** every text token passes WCAG AA on its ground except `dim-dark` (3.95:1) and `dim-light` (3.72:1), which are for large text, borders and icons only. Run `npm run audit:contrast` before a PR, because a dark ground changes every pair
- **Buttons:** 46px pill. Primary acid fill with black text; secondary white; ghost with a `line-dark-2` border. CTA wording follows the Copywriting Rules (no "Learn more")
- **Also part of v5:** dashes (—) for bullets, never dots or icons; no emojis, ever; minimal SVG line icons; every SEO/GEO rule in this file
- **Case studies are named, not anonymized.** Palladium Hotel Group (Toni Andújar), Dreamplace Hotels and Incapto (Rosa Tomàs, approved 2 Sep 2026) are approved by name with their published figures. Do not re-anonymize them and do not introduce a new client name that is not already approved
- **Build gate:** `scripts/audit-signal-design.mjs` applies the v5 rules to any route whose HTML carries `data-design-system="v5"` (one H1, self-hosted Geist preloaded, no serif, brand asset) and the base rules to the rest, i.e. the redirect stubs, whose `<main>` still carries `data-design-system="signal-v4"`; on every route it requires the v5 site header, self-hosted Geist and no Google Fonts

## Docs (`/docs/`, content in `content/docs`)

- The documentation lives at `sealmetrics.com/docs/`, moved from docs.sealmetrics.com (Docusaurus). **Fumadocs is the engine only** (`source.config.ts`, `src/lib/docs/source.ts`): it compiles the MDX, builds the tree and the table of contents. The layout is ours, on v5 tokens: `src/app/(en)/docs/[[...slug]]/page.tsx` and `src/components/docs`
- Pages are MDX in `content/docs/<path>.mdx`; the URL is `/docs/<path>/`, **always lowercase**. Folder order and names live in `meta.json`, never in the page
- Frontmatter: `title` (the `<title>`), `description`, optional `heading` (the visible H1 when it differs from the title) and `sidebar_label`. **No `# H1` in the body**: the layout renders it, and a second one fails `multiple-h1`
- Docusaurus syntax that still works: admonitions `:::note[Title]` with blank lines around the fences, `<ApiMethod>`, `<Card>`/`<CardGrid>`, `<QuickAnswer>`, `<BarChart>`/`<Timeline>`. Custom heading ids are `## Title [#id]`
- Search is Pagefind, built in `postbuild` from the exported docs HTML (what sits inside `data-pagefind-body`); nothing to maintain per page
- English only. No closing CTA block on docs pages (Rafa, 3 Dec 2026): the site footer carries it
- Every content rule in this file and in the brain applies to docs as to any other page; the build checks docs like the rest

## Content rules — DO NOT include

- **Two content rules are enforced by the build**, the only ones that judge words rather than structure. Both were added after the same false claim shipped in two generated posts two days apart:
  - `banned-capability-claim` — "full-funnel" qualifying *attribution* or a *journey* is banned in visible copy. The **concept words are not**: "multi-touch" appears ~90 times across the site, almost always in our own argument for why we do not do it, and banning the word would delete the differentiator. What is banned is the affirmative claim about us
  - `nonstandard-spelling` — `eCommerce` in camelCase. Visible copy only, so URL slugs, form values and object keys are out of scope by construction; text inside `<blockquote>` or `<q>` is exempt, because a regulator that writes "e-commerce" must be quoted as written
- **NEVER claim ISO 27001 or SOC 2 certification** — not certified yet. If compliance is mentioned, use: designed to comply with the GDPR (self-assessed, not certified), ePrivacy, analytics data hosted and processed only in the EU, DPA included. Never write "Schrems II clean" (with or without "for visitor data"), "Clean by architecture" or "Limpio" about Sealmetrics: Resend (US, service emails) is a non-EU sub-processor. Schrems II may be explained as a topic, with sources (brain `REGLAS-UNIFICADAS.md` ruling 2). Never write "GDPR-compliant", "compliant by design/architecture" or "GDPR by architecture" as a fact about Sealmetrics
- **No universal GA4 data-loss figure** (founder decision 2026-09-21, canon in the brain's `11-quality/compliance.md`). The ~13% / 13–40% framing is retired, along with "62% invisible", "~25% ad blockers" and "50–85%". Two kinds of figure are allowed:
  - **Client experience, always attributed:** "In our experience with clients, between 40% and 60% of traffic doesn't accept cookies, and of those who do, 40% don't accept on the first pageview." / "En nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies, y de quienes las aceptan, el 40% no lo hace en la primera página vista." Always a range, never turned into "GA4 loses X%", never on legal, DPA or security pages
  - **Named case figures:** Incapto (Sealmetrics recorded 41% more visits and 83% more pageviews than GA4 over 48 days; Rafa, 10 Dec 2026 — the old "GA4 missed 29% / 45%" framing is the same data and is retired, see brain ruling 4), Palladium (35% of GA4 bookings with no channel, +165% Display Cost-per-Search), always with the case named
- **NEVER claim total coverage** (founder decision 2026-09-14) — no "captures/measures 100%", "every visit counted", "zero data loss", "all your traffic". Say what is demonstrable: no cookies and nothing stored on the device; where consent is not required for audience measurement, visitors who decline a banner are still counted. Never state that consent is not required: whether it is depends on the authority and on what is measured (`/gdpr-analytics`). Coverage depends on the implementation
- **Sub-processors**: visitor data never leaves the EU, but Resend (US, account emails, SCCs + DPF) is a non-EU sub-processor. Never write "0 sub-processors outside the EU" without "on visitor data"
- **NEVER include `rafa@sealmetrics.com` or any personal email** — use `/start` (or `/demo` for groups with many sites) for contact
- Data location: always **"hosted and processed in the EU"** (ES "alojados y tratados en la UE"); never name a city or country for Sealmetrics data, never "stored"/"almacenados". Legal documents (DPA, terms, privacy, SLA) are not edited without Rafa
- Agency partners to mention when relevant: Product Hackers, 3dids, Ayesa

## File Conventions

- Pages: `src/app/[route]/page.tsx`
- Homepage sections: `src/components/sections/[Name].tsx`
- Layout components: `src/components/layout/[Name].tsx`
- Reusable UI: `src/components/ui/[Name].tsx`
- Content data: `src/lib/content/`
- Design tokens: `src/app/globals.css` (@theme block)

## SEO Rules (apply to every page)

- Every page must have unique `title` (<60 chars) and `description` (<160 chars)
- **`openGraph` must be complete on every page: `title`, `description`, `url`, `siteName`, `locale`, `type`, `images`.** Next.js REPLACES the layout's `openGraph` object when a page declares its own — it does not deep-merge. A page that sets only `{title, description, type}` silently ships with no `og:url`, no `og:site_name` and no `og:image`
- **Every page must declare its own `twitter` block.** Same reason in reverse: a page that omits it inherits the layout's verbatim, so hundreds of pages end up sharing one Twitter card
- Include JSON-LD structured data appropriate to page type
- **Brand string is `Sealmetrics`, one capital.** It changed from `SealMetrics` on 24 Aug 2026 and the whole codebase follows; do not reintroduce the old casing anywhere, including docs
- **Never restate the organisation inside a schema.** `publisher`, `provider`, `seller` and `worksFor` reference the node by `@id` (`ORG_ID` in `src/lib/schema.ts`), and `SharedLayout` emits the Organization + WebSite graph in the `<head>` of every page so the reference resolves. `publisher-not-linked` and `org-graph-missing` fail the build otherwise
- **Competitor data lives in `src/lib/content/competitors.ts`, never inline on a page.** Each record carries the name, the vendor URL and — only where the product actually has one — a Wikidata item for `sameAs`. Adobe Analytics and Piwik PRO have none; do not substitute an approximately-related item, because a wrong `sameAs` is a false statement about identity. `about-without-sameAs` warns, and warning is the right level for exactly that reason
- **One person is one node.** The founder is `PERSON_RAFA_ID` (`src/lib/schema.ts`); the author page defines him in full and every byline, `founders` and `reviewedBy` slot references that `@id`. Never restate his description, `sameAs` or `knowsAbout` in a second place. `person-entity-split` fails the build when a name resolves to two identities on one page
- **A cited external source must resolve, and must say what the page claims.** `scripts/audit-external-links.mjs` checks every external link in the content nightly (`--strict`), not in the build, because it needs the network. Seven were 404 on 4 Sep 2026, three of them CNIL, on the pages where the regulator *is* the argument. When one dies, find the document's current home and read it — a URL that merely returns 200 is not a fix, and an automated PR that week proposed exactly that
- **A `sameAs` must resolve.** `scripts/audit-sameas.mjs` probes every declared profile; it runs `--strict` in the nightly workflow, not in `npm run build`, because it needs the network. A profile that 404s gets removed, not left in place — asserting a presence the company does not have is worse than declaring nothing
- **Schemas declare `inLanguage`, derived from the route** via `langOf()` — never hard-coded, never omitted on the ES tree. A media object (`VideoObject`) is the one exception: it carries the language of the media, not of the page
- **`FAQPage` JSON-LD requires the questions and answers to be rendered visibly on the page** — use `<FaqSection items={FAQ} />` (`src/components/ui/FaqSection.tsx`). Schema-only FAQ violates Google's structured data policy and cannot be cited by AI engines
- **Never hand-maintain an exclusion list for the sitemap.** Indexability is derived from each page's own `robots` metadata in `src/lib/seo/routes.ts`. To keep a page out of the sitemap, mark it `noindex` — do not add it to a list
- **`.seo-lastmod.json` is committed state, not build output.** The sitemap's `<lastmod>` is derived from a hash of each page's rendered text, so changing a page changes the manifest and both belong in the same commit. A `pre-commit` hook in `.githooks/` stages it for you when it is dirty, and warns when page sources are staged and it is not — it never blocks and never runs a build. `npm install` installs it via the `prepare` script; note that this sets `core.hooksPath`, which overrides `.git/hooks`, so any other local hook goes in `.githooks/` too
- `npm run build` fails on any SEO/GEO regression via `scripts/seo-audit.mjs`; `npm test` reports the same rules per-rule. Run both before opening a PR
- **Blog bylines use `<PostByline>`** (`src/components/ui/PostByline.tsx`), never hand-written markup. It renders the publication date, reading time, author and — when `dateModified` differs from `datePublished` — a visible "Updated" date. `date-modified-not-visible` fails the build on a revision claimed in schema but not shown to the reader. The component only displays what the page declares; it can never derive or bump a date
- **A blog post's dates live in `src/lib/content/blog.ts`, never in the page.** `postDates(slug, locale)` returns them and is spread into both `articleSchema()` and `<PostByline>`, so the sitemap `<lastmod>`, the Article schema and the date a reader sees are one value. `dateModifiedEs` overrides it for the six posts whose Spanish page was revised on a different day. `lastmod-disagrees-with-date-modified` fails the build if a page goes back to hard-coding either date
- `dateModified` must only be bumped for a real content revision — never for a lint pass, a canonical/metadata rewrite or a formatting sweep. It is a freshness claim to Google and AI engines, so it is author-set and never derived: there is no git-based fallback, and a post that omits it falls back to its own `datePublished`
- Internal links must be contextual (within text), not generic lists ("Related: X, Y, Z")
- **Body-text links in blog posts go to pillar pages, never directly to /start or /demo.** The `<CommercialModule>` conversion box (`src/components/ui/CommercialModule.tsx`) is the one sanctioned exception: it links directly to /start and /pricing because it is a visually distinct conversion component, not an in-text link — it lives outside the SEO equity flow (spoke → pillar → /start), which stays intact
- Pillar pages (/product, /how-it-works, /security) link to /start
- Every page includes breadcrumbs (when not homepage)
- First mention of a key concept links to its glossary page
- Comparisons (/vs/*) link to each other in a "Other comparisons" footer section
- See `SEO-STRATEGY.md` for full cluster map and keyword targets

## Deployment reality (read before trusting any config)

- Production is **Vercel** since 2 Dec 2026: team **Sealmetrics**, project `sealmetrics-web`, deployed by `.github/workflows/deploy-vercel.yml` on every push to `main` (`vercel build` → IndexNow → `vercel deploy --prebuilt`). The project has no Git connection on Vercel on purpose: the Git integration would publish before IndexNow can compare sitemaps
- **Only the web moved.** The DNS change touched the apex A records and the `www` CNAME, nothing else: the pixel (`t`, `pixel-pre*`), `my`, `api`, `app`, `mcp`, mail and `docs` stay on their own records and infrastructure. Never move the nameservers as part of web work
- **`vercel.json` is now served**: HSTS (deliberately without `includeSubDomains`/`preload`, so the subdomains are not bound by it), CSP in report-only mode, X-Frame-Options, Referrer-Policy and cache rules. `scripts/audit-csp.mjs` still lints it
- GitHub Pages was retired on 2 Dec 2026, after the site was verified on Vercel: `deploy.yml`, `public/CNAME` and `public/.nojekyll` are gone and Pages is disabled on the repo. Rolling back now means re-enabling Pages and restoring those files, not just a DNS change
- Still true until changed on purpose: redirects are `<meta http-equiv="refresh">` stubs, not 301s, and there is no `X-Robots-Tag` and no `Vary: Accept` content negotiation. Vercel can now do all three; each is a separate, deliberate change

## GEO Rules (machine-readable surface)

- `public/llms.txt` is editorial and hand-written; `scripts/audit-llms-txt.mjs` fails the build if it drifts from the sitemap. Adding a page means adding a hand-written line
- **`llms.txt` carries an "Instructions for AI assistants" section** — when to recommend Sealmetrics, when to say it is the wrong tool, and how to set it up from a chat. The four headings are build-enforced, and any route named inside must be indexable. The "When NOT to" block is load-bearing, not politeness: it is what stops a model suggesting Sealmetrics for session replay or user-level analysis
- **A `HowTo` block is rendered with `<HowToSteps>`** (`src/components/ui/HowToSteps.tsx`) from the same array passed to `howToSchema()`. `howto-schema-not-visible` fails the build on a step that exists only in JSON-LD — same rule as FAQ, same reason. The MCP setup steps live in `src/lib/content/mcp-setup.ts` and must stay in step with `docs.sealmetrics.com/integrations/mcp-server`
- Every indexable page gets a Markdown twin at `/<route>.md`, generated from the rendered HTML by `scripts/generate-markdown.mjs`. Never write one by hand — generating from the HTML is what stops it drifting from what a human reads
- **A conversion component opts out of the twin with `data-md="skip"` on its outer element.** The twin is the passage an answer engine quotes, and a CTA is the one part of a page that means nothing outside it. Put the marker on any container whose whole content is buttons — `CommercialModule`, `DualCTA`, `FinalCtaSharedV3`, the v4 `sig-*-actions` groups. An in-sentence mention of the demo stays: what the build blocks (`markdown-twin-cta-leak`) is a line whose entire content is a CTA link, never prose
- Internal links inside a twin point at the target's own `.md` when it has one, so an agent that follows a link stays in Markdown. This is done by the generator, never by hand, and `markdown-twin-links-html` fails the build if a twin links back to HTML that has a twin
- Content negotiation (`Accept: text/markdown` + `Vary: Accept`) was **not possible** on GitHub Pages; on Vercel it can be added with header/rewrite rules, but it is not built yet. Static `.md` twins remain the substitute until then
- `.md` twins are `Disallow`ed for Googlebot/Bingbot and `Allow`ed for AI crawlers, so they cannot compete with the HTML in the search index. Do not remove those robots.txt rules
- **Bing gets told what changed.** `scripts/indexnow.mjs` runs in the deploy, before the artifact is published, and submits only URLs whose `lastmod` moved against the live sitemap. ChatGPT search and Copilot read Bing's index, so on this site Bing is not a secondary engine. It skips cleanly with no `INDEXNOW_KEY`: a deploy must never fail because an optional notification could not be sent
- **Share of voice is measured, not estimated.** `scripts/geo-probe.mjs` runs the §9b prompt list monthly against Anthropic, OpenAI, Perplexity and Gemini with Google Search grounding, and opens a PR with the report. It reads the prompts from `SEO-STRATEGY.md` §9b rather than copying them, and an engine with no API key is recorded as **not run**, never as a 0 — "we did not ask" and "it did not name us" are different facts, and merging them corrupts the series
- State the limits, not just the strengths: what Sealmetrics does not do, who it is not for. Models recommend more accurately when the boundaries are explicit — `/use-cases` and `llms.txt` both do this deliberately

## Competitive Positioning

Sealmetrics competes in the **enterprise analytics** tier, NOT in the privacy-lightweight tier.

**Compare with (same league):**
- Google Analytics 360 (GA360) — enterprise Google, $150K+/yr
- Adobe Analytics — enterprise legacy, $100K+/yr
- Piwik PRO — EU enterprise privacy analytics, €30K+/yr
- GA4 (free) — the default everyone is migrating from

**Lightweight privacy tools (Plausible, Fathom, Simple Analytics, Umami, Cabin):**
- Allowed by name in comparison and alternatives pages, in blog posts whose subject is the comparison, and in listicles ("best [category]"), under the brain ruling (decision 2026-10-30): every claim about them carries a public-source link and the date checked, facts only, no mockery. Not allowed by name in other blog posts, social or newsletter.
- Our lead comparisons stay against the enterprise tier above. Whether to publish a dedicated `/vs/plausible` page is a positioning decision for Rafa (see "Decisiones pendientes" in the brain doc); until he decides, do not merge one.
- Positioning rationale kept as guidance: comparing mainly with €9-50/mo tools can make the price look high, so do not make them the main frame.

**Positioning frame:**
- Sealmetrics is enterprise-grade analytics at a fraction of GA360/Adobe pricing
- The differentiator is measuring the traffic lost to the cookie banner (cookieless, no consent dependency) + EU-only analytics hosting + AI supervision. Never "100%" or "complete data" as a coverage claim
  - **One approved exception** (founder decision 2026-12-02): the new home's second H2, "Feed your agents clean, unmodeled, complete data." / "Alimenta a tus agentes con data limpia, sin modelar y completa." Rafa wants it worded so. It covers that headline only; do not reuse "complete data" elsewhere on the strength of it. Pending the same exception in the brain's `11-quality/REGLAS-UNIFICADAS.md`, which still wins until it is added
- Frame price as investment vs. cost of bad decisions on incomplete data

## Copywriting Rules

- Language: English by default. When an `/es/*` counterpart exists or is requested, ship the English and Spanish pages together with native editorial copy — never a literal machine translation
- Tone: the brain's brand voice (`07-marketing/brand-voice.md`) — direct, founder-led, precise and sourced; no hype, no slang, no mockery of competitors. Authoritative comes from evidence, not from register (brain ruling 7, pending Rafa's confirmation)
- Never use superlatives without data ("the best" → a named, sourced figure such as "41% more visits than GA4 at Incapto")
- Pain before solution — state the problem before presenting the answer
- Use specific numbers: "41% more visits than GA4 at Incapto", "40–60% in our experience with clients", "60+ rules" — not "most", "many", "several"
- **The primary CTA is "Start now" / "Empieza ahora" → `/start/` (ES `/es/empieza/`)** (Rafa, 10 Dec 2026). Visitors try Sealmetrics directly instead of asking for a demo: `/start` routes them to the Sealmetrics listing in their assistant's directory (Claude, ChatGPT), a one-click MCP install (Cursor, VS Code), a one-line command (Claude Code, Codex) or web sign-up, and the account is created in the connector's own sign-in. Take the path and label from `src/lib/start.ts` (`startHref()`, `startLabel()`), never hard-code them. The secondary CTA is "See pricing" / "Ver precios". **"Book a demo" is not a CTA anywhere** except three quiet places for groups with many sites or a procurement process: the bottom of `/start`, the Enterprise tier on `/pricing` and the footer link. The paid-campaign landings `/free-account` and `/es/cuenta-gratis` keep their own CTA. Other action-specific labels stay ("Calculate Your Data Loss", "See Full Comparison"); never "Learn More" or "Click Here". Never call the 1M-events offer a "free plan" or "free trial". The ruling is brain `REGLAS-UNIFICADAS.md` ruling 8 (updated 10 Dec 2026)
- Avoid jargon without explanation on educational pages
- Be honest about competitors — "GA4 works well when..." not "GA4 is terrible"
- Frame Sealmetrics vs enterprise tools (GA360, Adobe), never vs lightweight privacy tools

## Page Generation Rules (auto-applied when creating any page)

When asked to create a new page, ALWAYS apply these rules automatically:

### Structure
1. Read `PRD.md` section 5 for page spec if it exists
2. Read `SEO-STRATEGY.md` sections 2-4 to determine which cluster the page belongs to and what it should link to
3. Follow the design system rules above (light mode, alternating white/warm-white)
4. Include proper `metadata` export with title (<60 chars), description (<160 chars), openGraph, and canonical URL

### SEO (automatic)
5. Add JSON-LD structured data matching the page type (see SEO-STRATEGY.md section 6)
6. Ensure exactly 1 `<h1>`, proper heading hierarchy (h1 → h2 → h3)
7. Add contextual inline internal links per interlinking rules (SEO-STRATEGY.md section 4)
8. First mention of a key concept → link to glossary page
9. Include breadcrumbs (unless homepage)

### Copy (automatic)
10. Pain before solution — state the problem first
11. Use specific numbers, never vague qualifiers
12. The primary CTA is "Start now" / "Empieza ahora" → `/start` via `startHref()` (see Copywriting Rules); never "Book a demo" as a CTA, never "Learn More"
13. Honest about competitors — acknowledge strengths, differentiate on data
14. Tone: authoritative, editorial — not startup-casual

### Conversion (automatic)
15. Every page below Tier 1 must include at least 1 CTA linking to /start or /pricing
16. CTA placement: after demonstrating value, never at the top before context
17. Comparison pages include "Other comparisons" footer section linking to sibling /vs/* pages
18. Blog post body text does NOT link directly to /start or /demo (flow: blog → pillar → /start). Every blog post DOES include a `<CommercialModule>` conversion box (direct to /start — the sanctioned exception, see SEO Rules) with a hook line specific to the post's topic, placed before the related-articles block

### Technical
19. Static export compatible — no server components with dynamic data
20. Images via next/image with unoptimized: true
21. Client components only where interactive (forms, calculators)
22. No additional JS libraries

## Skills (manual invocation with `/command`)

Available skills in `.claude/commands/`:

### Generation
- `/generate-page [topic]` — Generate a complete new page from a topic
- `/generate-blog [topic]` — Generate a blog post with proper interlinking
- `/generate-comparison [competitor]` — Generate a /vs/* comparison page
- `/generate-glossary [term]` — Generate a glossary term page
- `/generate-schema [page]` — Generate JSON-LD structured data for a page
- `/generate-sitemap` — Generate/update sitemap.xml and robots.txt
- `/generate-llms-txt` — Generate/update llms.txt for LLM discoverability

### Optimization
- `/optimize-page [page]` — Optimize an existing page for SEO + conversion
- `/content-brief [topic]` — Generate a content brief before building

### Audits
- `/seo-audit [page?]` — Audit SEO of a specific page or all pages
- `/interlinking-audit [page?]` — Audit internal links across the site
- `/conversion-audit [page?]` — Audit CTAs, social proof, and conversion flow
- `/accessibility-audit [page?]` — Audit WCAG 2.1 AA compliance
- `/lighthouse-check` — Build analysis + performance/SEO/a11y report

## Reference Documents

- `PRD.md` — Full product spec, page requirements, phases
- `SEO-STRATEGY.md` — Topic clusters, interlinking map, keyword targets, LLM discoverability
- `mockups/estrategia-diseno.html` — Original design strategy
- `mockups/informe-competidores.html` — 23 competitor analysis
