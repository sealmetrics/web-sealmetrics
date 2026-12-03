# docs.sealmetrics.com · redirect-only Vercel project

The documentation moved to `https://sealmetrics.com/docs/`. This folder is a separate, minimal Vercel project that serves only the old host, `docs.sealmetrics.com`, and answers every old URL with **one 301** to its new address. Nothing in it is served as a page.

Why a project of its own: the web's `vercel.json` has `trailingSlash: true`, and Vercel applies it before any redirect on every host, so an old URL without a slash would take a 308 to the slash form before its 301. This project has no `trailingSlash` and no `cleanUrls`, so there is nothing in front of the 301.

## What is here

- `vercel.json`: generated, do not edit by hand. A static project with no build (`framework: null`, empty build and install commands, output `public/`) and the redirect rules. No host condition is needed: the project serves only this host.
- `public/index.html`: never served (`/` redirects too). It exists because Vercel needs an output directory to deploy.

The rules come from `scripts/data/docs-redirects.csv` (old URL, new URL, kind), via `node scripts/docs-redirects.mjs`, and `tests/docs-redirects.test.mjs` checks every row, with and without the trailing slash: one hop, 301, to an existing, indexable page that sealmetrics.com does not redirect again.

## Setting it up (Rafa)

Run from the web repo root, with the Vercel CLI logged in to the team. Check the team slug first with `vercel teams ls`; below it is `sealmetrics`.

```bash
# 1. Create the project (no Git connection, like the web: deploys come from the CLI)
vercel project add sealmetrics-docs-redirects --scope sealmetrics

# 2. Link this folder to it (writes ops/docs-redirects/.vercel/, which is git-ignored)
cd ops/docs-redirects
vercel link --yes --project sealmetrics-docs-redirects --scope sealmetrics

# 3. Deploy to production
vercel deploy --prod --scope sealmetrics

# 4. Check the deployment before touching DNS (replace with the URL that step 3 prints)
curl -sI https://sealmetrics-docs-redirects.vercel.app/guides/utm-governance | grep -iE '^HTTP|^location'
# HTTP/2 301 · location: https://sealmetrics.com/docs/guides/utm-governance/

# 5. Add the domain to THIS project (not to sealmetrics-web)
vercel domains add docs.sealmetrics.com sealmetrics-docs-redirects --scope sealmetrics
```

Step 5 prints the DNS record Vercel expects; it is also in the dashboard under the project → Settings → Domains. It is a **CNAME for `docs`**. Use the exact value Vercel shows there (for `www` the web uses a project-specific `…vercel-dns-017.com` target); `cname.vercel-dns.com` is the generic value Vercel also accepts. Add the domain **as a normal domain of the production environment, not as a "redirect to another domain"**: a domain-level redirect keeps the path and would skip these rules.

Then the DNS change, the checks and the rollback: `docs-kit/cutover/runbook.md` (outside the repo).

## Changing the map later

```bash
# edit scripts/data/docs-redirects.csv, then:
node scripts/docs-redirects.mjs            # regenerates ops/docs-redirects/vercel.json
node --test tests/docs-redirects.test.mjs  # every row: one 301 to an existing page
git add scripts/data/docs-redirects.csv ops/docs-redirects/vercel.json && git commit
cd ops/docs-redirects && vercel deploy --prod --scope sealmetrics
```

The web's deploy workflow does not deploy this project: a change here goes live only with step 3.

## Notes

- Matching is case-sensitive and a destination cannot be lowercased: old URLs with capitals that are known have their own rule; an unknown one falls to the general rule and ends on a 404 on the web.
- Every path redirects, `/.well-known/` included. Vercel handles the certificate for `docs.sealmetrics.com` on its own; if Settings → Domains does not show a valid certificate a few minutes after the DNS change, check this first.
