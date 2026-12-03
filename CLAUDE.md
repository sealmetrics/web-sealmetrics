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

> v5 is the site's design system since December 2026, built from the home mockup (v42–v44); `MIGRATION-INVENTORY.md` records how the 318 pages were migrated. **Every page body is wrapped in `<V5Page>`**; only the 44 redirect stubs and the four noindex `/preview/` pages are not. New and edited pages use v5 only. The Signal v4 section below is kept until the legacy tokens, the compatibility layer and the `v5-` prefix are removed in a cleanup PR; do not use it for new work.

- **The contract is `src/components/v5` (orchestrator-owned):** `V5Page` (one per page, outermost element of the page body), `Section` (ground: `night`, `night-2`, `paper`, `paper-white`), `Container`, `Eyebrow`, `H1`/`H2`/`H3`, `Lede`, `Button` (`acid`, `white`, `ghost-dark`, `ghost-light`), `Actions` (carries `data-md="skip"`), `Badge`, `Card`. Use them instead of re-creating styles; if a page needs something new, ask for it rather than forking a local copy
- **`<V5Page>` switches the page off the Signal compatibility layer:** every rule of that layer in `globals.css` is scoped to `#main-content:not(:has(.v5-scope))`, so a migrated page escapes square corners, hard shadows and forced colours while unmigrated pages look exactly as before
- **The shared components in `src/components/ui` are already restyled with v5 tokens** and keep their semantic structure (visible FAQ, HowTo, `data-md="skip"`, PostByline dates). Use them as they are
- **Reference page:** `/design-system/` (noindex, internal) renders the tokens, the primitives and the shared components inside the real shell

- **Tokens live in `globals.css` with a `v5-` prefix** (`--color-v5-*`, `--font-v5-*`, `--text-v5-*`, `--radius-v5*`, `--shadow-v5-*`, `--container-v5`). Use them; do not hard-code new values. They were measured from the mockup's CSS, not invented
- **Two grounds that alternate:** dark slabs (`v5-night` #050606, `night-2`, `night-3`, text `#EDEDED`, muted `#9A9C9E`) for the hero, product windows and the closing CTA; paper (`v5-paper` #F4F1E8, `paper-white`, ink #111412, muted `#55594F`) for reading sections
- **Acid `#CBFF3D` is the accent:** primary CTA fill, live badges, glows, and text only on dark. On paper, accent text is `v5-acid-ink` #4F6900 (5.55:1). Green, red and amber are data semantics only, never emphasis or CTA
- **Type is sans only (Rafa, 2 Dec 2026: no serif):** Geist for headlines and body, Geist Mono for labels, data and code. Both are self-hosted in `public/fonts` (`fonts.css`); never load Google Fonts. Headlines weight 600 with negative tracking (`--tracking-v5-display` −0.055em, `--tracking-v5-heading` −0.045em); labels Geist Mono 12px uppercase with +0.06em
- **Geometry is rounded with soft depth:** radius 8/12/16px, and pill (999px) for buttons and badges. Shadows are soft (`--shadow-v5-acid` on the acid CTA, `--shadow-v5-float` on paper cards, `--shadow-v5-window` on product windows). This is the opposite of Signal's square corners and hard offset shadow, which is why `<V5Page>` turns the Signal compatibility layer off
- **Contrast:** every text token passes WCAG AA on its ground except `v5-dim-dark` (3.95:1) and `v5-dim-light` (3.72:1), which are for large text, borders and icons only. Run `npm run audit:contrast` before a PR, because a dark ground changes every pair
- **Buttons:** 46px pill. Primary acid fill with black text; secondary white; ghost with a `line-dark-2` border. CTA wording follows the Copywriting Rules (no "Learn more")
- **Unchanged from Signal:** dashes (—) for bullets, no emojis, SVG line icons, named case studies only, and every SEO/GEO rule in this file
- **Build gate:** `scripts/audit-signal-design.mjs` applies v5 rules to any route whose HTML carries `data-design-system="v5"` (one H1, self-hosted Geist preloaded, no serif, brand asset) and Signal rules to the rest; on every route it requires the v5 site header, self-hosted Geist and no Google Fonts

## Design System Rules (v4 — Signal, retired)

> Canonical source is this file. `AGENTS.md` is a symlink to it, so the two cannot drift — an earlier untracked copy went stale and reintroduced retired rules.

Ported from the Sites redesign. **v3 tokens still exist in `globals.css` and must not be deleted** until the last page is migrated — see `MIGRATION-MAP.md`. New and ported pages use v4 only.

- **Light mode default** · paper background `#F4F1E8` (`bg-paper`) · alternate with `bg-paper-white` (#FFFDF7) between sections
- **Ink** `#111412` for dark slabs, header rules and the footer
- **Border radius: 0 everywhere.** No rounded cards, no pills, no rounded chips. A rounded corner is the tell that a page has not been migrated
- **Depth is a hard offset shadow, never a blur**: `shadow-hard` (3px 3px 0 ink), `shadow-slab` (20px 20px 0 acid). Buttons lift with `translate(-2px,-2px)` on hover
- **Acid** (`color-acid: #CBFF3D`) is the accent: primary CTA fill, eyebrow chips (ink background + acid text), live indicators, slab shadows. Replaces brand green and amber as the attention colour. Never use it as text on paper: use `color-acid-ink: #4F6900` there (5.55:1 on paper); keep bright acid for dark backgrounds and filled surfaces
- **Emphasis in H1/H2 is outlined text**, not italic: `color: transparent; -webkit-text-stroke: 1.5px currentColor`. The v3 italic + amber highlight is retired
- **Type**: headlines weight 790, `text-display` clamp(62px,7.2vw,112px) / line-height .84 / tracking -.075em. Body 400. Eyebrows and data in JetBrains Mono 650, 10px, tracking .12em, uppercase
- **Fonts unchanged**: Onest (headlines + body), JetBrains Mono (data, eyebrows)
- **Hairline rules** `--color-hairline` separate sections — 1px solid, never a shadow
- **Grid overlay** allowed on hero only: 64px grid at opacity .16, masked to fade horizontally
- **Bullets**: dashes (—), never dots or icons
- **No emojis, ever**
- Icons: minimal, SVG line style only
- **Green and amber survive as data semantics only** — positive delta, warning — never as emphasis or CTA. **Red alert** `#B5423B` for negative data. **Blue quote** `#2E5C8A` for pull-quote left border
- **Case studies are named, not anonymized.** Palladium Hotel Group (Toni Andújar), Dreamplace Hotels and Incapto (Rosa Tomàs, approved 2 Sep 2026) are approved by name with their published figures. Do not re-anonymize them and do not introduce a new client name that is not already approved

## Docs (`/docs/`, content in `content/docs`)

- The documentation lives at `sealmetrics.com/docs/`, moved from docs.sealmetrics.com (Docusaurus). **Fumadocs is the engine only** (`source.config.ts`, `src/lib/docs/source.ts`): it compiles the MDX, builds the tree and the table of contents. The layout is ours, on v5 tokens: `src/app/(en)/docs/[[...slug]]/page.tsx` and `src/components/docs`
- Pages are MDX in `content/docs/<path>.mdx`; the URL is `/docs/<path>/`, **always lowercase**. Folder order and names live in `meta.json`, never in the page
- Frontmatter: `title` (the `<title>`), `description`, optional `heading` (the visible H1 when it differs from the title) and `sidebar_label`. **No `# H1` in the body**: the layout renders it, and a second one fails `multiple-h1`
- Docusaurus syntax that still works: admonitions `:::note[Title]` with blank lines around the fences, `<ApiMethod>`, `<Card>`/`<CardGrid>`, `<QuickAnswer>`, `<BarChart>`/`<Timeline>`. Custom heading ids are `## Title [#id]`
- Search is Pagefind, built in `postbuild` from the exported docs HTML (what sits inside `data-pagefind-body`); nothing to maintain per page
- English only. No closing CTA block on docs pages (Rafa, 3 Dec 2026): the site footer carries it
- Every content rule in this file and in the brain applies to docs as to any other page; the build checks docs like the rest

### Docs migration team rules (temporary, removed when the migration merges)

- Integration branch `docs-migration`. Each agent owns the folders in its brief and nothing else; `source.config.ts`, `src/components/docs`, the docs page, every `meta.json`, `package.json`, `CLAUDE.md` and `.seo-lastmod.json` are the orchestrator's. If you need a change there, ask for it
- Never commit `.seo-lastmod.json`, the `public/og` images or the image manifests that a local build rewrites: restore them with `git checkout --` before committing
- Content fixes are minimal and logged: change only what a rule requires, and record it (file, before, after, rule) in the change log your brief names. URLs never change
- Until the content agents finish, `npm run build` fails on docs content (`seo-audit`). Judge your work by the violations on your own routes: `node scripts/seo-audit.mjs --json`

## Content rules — DO NOT include

- **Two content rules are enforced by the build**, the only ones that judge words rather than structure. Both were added after the same false claim shipped in two generated posts two days apart:
  - `banned-capability-claim` — "full-funnel" qualifying *attribution* or a *journey* is banned in visible copy. The **concept words are not**: "multi-touch" appears ~90 times across the site, almost always in our own argument for why we do not do it, and banning the word would delete the differentiator. What is banned is the affirmative claim about us
  - `nonstandard-spelling` — `eCommerce` in camelCase. Visible copy only, so URL slugs, form values and object keys are out of scope by construction; text inside `<blockquote>` or `<q>` is exempt, because a regulator that writes "e-commerce" must be quoted as written
- **NEVER claim ISO 27001 or SOC 2 certification** — not certified yet. If compliance is mentioned, use: designed to comply with the GDPR (self-assessed, not certified), ePrivacy, analytics data hosted and processed only in the EU (Dublin), DPA included, TPSR package. Never write "Schrems II clean" (with or without "for visitor data"), "Clean by architecture" or "Limpio" about Sealmetrics: Resend (US, service emails) is a non-EU sub-processor. Schrems II may be explained as a topic, with sources (brain `REGLAS-UNIFICADAS.md` ruling 2). Never write "GDPR-compliant", "compliant by design/architecture" or "GDPR by architecture" as a fact about Sealmetrics
- **No universal GA4 data-loss figure** (founder decision 2026-09-21, canon in the brain's `11-quality/compliance.md`). The ~13% / 13–40% framing is retired, along with "62% invisible", "~25% ad blockers" and "50–85%". Two kinds of figure are allowed:
  - **Client experience, always attributed:** "In our experience with clients, between 40% and 60% of traffic doesn't accept cookies, and of those who do, 40% don't accept on the first pageview." / "En nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies, y de quienes las aceptan, el 40% no lo hace en la primera página vista." Always a range, never turned into "GA4 loses X%", never on legal, DPA or security pages
  - **Named case figures:** Incapto (29% of visits and 45% of pageviews missing from GA4 over 48 days), Palladium (35% of GA4 bookings with no channel, +165% Display Cost-per-Search), always with the case named
- **NEVER claim total coverage** (founder decision 2026-09-14) — no "captures/measures 100%", "every visit counted", "zero data loss", "all your traffic". Say what is demonstrable: no visits lost to consent rejection; coverage depends on the implementation
- **Sub-processors**: visitor data never leaves the EU, but Resend (US, account emails, SCCs + DPF) is a non-EU sub-processor. Never write "0 sub-processors outside the EU" without "on visitor data"
- **NEVER include `rafa@sealmetrics.com` or any personal email** — use Cal.com link or `/demo` CTA for contact
- Data centre location: **Dublin, Ireland only** (not Frankfurt, not Germany)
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
- **Body-text links in blog posts go to pillar pages, never directly to /demo.** The `<CommercialModule>` conversion box (`src/components/ui/CommercialModule.tsx`) is the one sanctioned exception: it links directly to /demo and /pricing because it is a visually distinct conversion component, not an in-text link — it lives outside the SEO equity flow (spoke → pillar → demo), which stays intact. See `PRD-CONVERSION-REDESIGN.md` §7
- Pillar pages (/product, /how-it-works, /security) link to /demo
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
- Never use superlatives without data ("the best" → a named, sourced figure such as "29% of visits at Incapto")
- Pain before solution — state the problem before presenting the answer
- Use specific numbers: "29% of visits at Incapto", "40–60% in our experience with clients", "60+ rules" — not "most", "many", "several"
- CTA text should be action-specific. Primary: "Abrir mi cuenta gratis" / "Open my free account" (`/es/cuenta-gratis/`, `/free-account/`); secondary, enterprise: "Book a demo"; also "Calculate Your Data Loss", "See Full Comparison" — not "Learn More" or "Click Here". Never call the 1M-events offer a "free plan" or "free trial" (brain ruling 8). Where CTAs point (the /demo and /pricing rules below) is pending Rafa's decision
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
12. CTA text must be action-specific ("Abrir mi cuenta gratis" / "Book a demo", not "Learn More")
13. Honest about competitors — acknowledge strengths, differentiate on data
14. Tone: authoritative, editorial — not startup-casual

### Conversion (automatic)
15. Every page below Tier 1 must include at least 1 CTA linking to /demo or /pricing
16. CTA placement: after demonstrating value, never at the top before context
17. Comparison pages include "Other comparisons" footer section linking to sibling /vs/* pages
18. Blog post body text does NOT link directly to /demo (flow: blog → pillar → demo). Every blog post DOES include a `<CommercialModule>` conversion box (direct to /demo — the sanctioned exception, see SEO Rules) with a hook line specific to the post's topic, placed before the related-articles block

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
