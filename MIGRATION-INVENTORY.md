# Inventario de migración al diseño nuevo

Estado a 2 de diciembre de 2026, tomado de `main` (`ae1e5761`). Diseño de destino: el mockup de la home `v42.html` (fondo oscuro, Geist e Instrument Serif, esquinas redondeadas), que sustituye a Signal v4.

## Resumen

- **366 archivos `page.tsx`**: 225 EN, 134 ES y 7 landings de campaña. `/open/[slug]` genera además un capítulo por slug.
- **293 páginas indexables** sin contar redirecciones; el sitemap en producción lista 300 URLs.
- **48 páginas no se migran**: 44 redirecciones (meta refresh, sin diseño) y 4 páginas `/preview/` noindex, candidatas a borrarse.
- **Tres plantillas cubren 196 páginas**: blog (103), glosario (43) y landing de problema (50). Ahí está casi todo el volumen con poco trabajo.
- **Parte del sitio sigue en v3** y nunca se rehízo en Signal: comparativas, editorial largo, hubs y algunas de conversión dependen de `sections/v3/*` (`HomeV3`, `FinalCtaSharedV3`, `VsComparisonV3`…). Al migrar, esos componentes se sustituyen, no se adaptan.

| Fase | Familia | Páginas | Plantillas a construir |
|---|---|---|---|
| 0 | Decisiones y base del sistema | — | tokens, fuentes, reglas, gate de diseño, OG |
| 1 | Estructura común y UI compartida | las 366 | `SharedLayout` (header, footer, barra de aviso), 404 y 19 componentes de `ui/` |
| 2 | Home | 2 | home nueva desde v42 |
| 3 | Blog | 103 | artículo + índice |
| 3 | Glosario | 43 | término |
| 3 | Landing de problema | 50 | `ProblemLandingSignal` |
| 4 | Pilares | 8 | product, how-it-works, pricing, security |
| 4 | Casos de cliente | 8 | `CaseStudySignal` + índice |
| 5 | Comparativas | 16 | comparativa (sustituye v3) |
| 5 | Hubs de sección | 7 | índice de sección |
| 5 | Editorial largo en v3 | 22 | página editorial larga |
| 6 | IA y marca | 18 | 6 componentes propios |
| 6 | Open | 2 + capítulos | índice + capítulo |
| 6 | Conversión y formularios | 18 | formularios, calculadoras, checkout |
| 6 | Legal y confianza | 14 | página de texto legal (sin componentes hoy) |
| 7 | Landings de campaña | 7 | según calendario de campañas |
| — | Redirecciones | 44 | ninguna |
| — | Preview | 4 | ninguna; borrar |

## Fase 0 — Lo que bloquea antes de tocar páginas

1. **Tipografía** (decisión de Rafa, pendiente). Sin ella no hay tokens. Si es Geist + Instrument Serif, hay que autoalojarlas en `src/app/fonts.css`; hoy el mockup las pide a Google Fonts.
2. **Tokens del sistema** en el bloque `@theme` de `src/app/globals.css`: colores, radios, sombras, tipos. Hoy CLAUDE.md prohíbe borrar los tokens v3 hasta acabar la migración; con un sistema nuevo conviven tres juegos (v3, v4 y el nuevo) durante la transición.
3. **Reglas del repo**: reescribir la sección "Design System Rules (v4 — Signal)" de CLAUDE.md. Mientras diga lo contrario, cualquier agente devolverá las páginas a Signal.
4. **Gate de diseño**: `scripts/audit-signal-design.mjs` corre en cada `postbuild` y exige la marca `signal-v4` en cada ruta exportada. Hay que sustituirlo por uno del sistema nuevo, o el build falla desde la primera página migrada.
5. **Imágenes OG**: `scripts/generate-og-images.mjs` (prebuild) genera las de todas las páginas con el estilo actual. Rediseñarlo regenera 300 imágenes a la vez.
6. **Copy pendiente de decisión**: logos sin permiso escrito, garantía del 95 %, destino del CTA, la excepción de "completa" en `REGLAS-UNIFICADAS.md` del brain y el bloque de tiempo real con SLA (no se porta hasta publicar el SLA en `/sla`).
7. **Posicionamiento para GEO**: si la home pasa a "analítica verificada para agentes de IA", cambiar a la vez `public/llms.txt` ("What is Sealmetrics", "Key facts"), la descripción del Organization en `src/lib/schema.ts` y las preguntas de `SEO-STRATEGY.md` §9b que lee `geo-probe.mjs`.

## Fase 1 — Estructura común y componentes compartidos

Afecta a las 366 páginas a la vez, así que va en un PR propio, revisado en las plantillas de mayor tráfico antes de seguir.

| Componente | Páginas | Regla de build que protege |
|---|---|---|
| `layout/SharedLayout` (header, footer, `AnnouncementBar`) | todas | `org-graph-missing` (emite Organization + WebSite) |
| `ui/Breadcrumbs` | 223 | breadcrumbs obligatorias fuera de la home |
| `ui/CommercialModule` | 143 | `markdown-twin-cta-leak` (`data-md="skip"`) |
| `ui/PostByline` | 101 | `date-modified-not-visible`, `lastmod-disagrees-with-date-modified` |
| `ui/RelatedReading` | 59 | enlazado contextual |
| `ui/FaqSection` | 57 | `faq-schema-not-visible` |
| `ui/QuickAnswer` | 46 | pasaje citable para GEO |
| `ui/RelatedGlossaryTerms` | 36 | enlazado al glosario |
| `ui/TldrBlock` | 20 | pasaje citable para GEO |
| `ui/HowToSteps` | 4 | `howto-schema-not-visible` |
| `ui/Redirect` | 44 | solo el stub; sin diseño |

Condición para cerrar la fase: la estructura semántica de estos componentes no cambia (mismos encabezados, `<details>` en la FAQ, `data-md="skip"` en los CTA, tablas con `th scope`), solo su aspecto. Así las reglas del build siguen valiendo como red de seguridad.

## Fases 2 a 7 — Orden y por qué

- **Fase 2, home**: es la que ya tiene diseño. Hay que separar `/` y `/es/` en dos documentos con hreflang, añadir el JSON-LD de FAQ y HowTo desde el contenido visible y recuperar el enlazado interno (16 destinos en v42 frente a 52 en la home actual).
- **Fase 3, plantillas de volumen**: 196 páginas con tres plantillas. Primero el glosario (43 páginas de unas 108 líneas, la plantilla más simple), luego la landing de problema y por último el blog, que concentra las reglas de fechas.
- **Fase 4, pilares y casos**: ya son componentes v4 por página; se rehacen uno a uno. Los pilares deben seguir enlazando a `/demo`.
- **Fase 5, v3 restante**: comparativas, hubs y editorial largo. Es donde más código hay que reescribir, porque dependen de `sections/v3/*`. Las comparativas mantienen el bloque "Other comparisons".
- **Fase 6, componentes propios**: IA y marca, Open, conversión y legal. Los formularios conservan su lógica (proxy propio, Turnstile); solo cambia el aspecto. Las páginas legales tienen 400–800 líneas de marcado escrito en la propia página y piden una plantilla de texto largo.
- **Fase 7, landings de campaña**: noindex y ligadas a la campaña de pago del Q4; se migran cuando lo permita el calendario de campañas, no antes.

## Reglas para toda la migración

- **Ninguna URL cambia.** En GitHub Pages las redirecciones son meta refresh, no 301.
- **`dateModified` no se toca** por un cambio de diseño: es una afirmación de frescura y solo cambia con una revisión real de contenido.
- `.seo-lastmod.json` cambiará en cada página cuyo texto renderizado cambie; va en el mismo commit que la página.
- `npm run build` y `npm test` en cada PR; `audit:contrast` corre solo en los checks del PR y conviene correrlo en local, porque un fondo oscuro cambia todos los contrastes.

## Páginas por familia

### Home — 2 páginas

1 EN · 1 ES · 2 indexables · componentes: `v4/SignalHome` (1), `ui/QuickAnswer` (1), `sections/v3/HomeV3EsPart2` (1), `sections/v3/FaqV3Es` (1), `sections/v3/HomeDSections` (1), `sections/v3/HomeV3Es` (1)

<details><summary>Rutas</summary>

- `/` — 91 líneas
- `/es/` — 131 líneas

</details>

### Blog (artículos + índice) — 103 páginas

63 EN · 40 ES · 99 indexables · componentes: `ui/PostByline` (101), `ui/CommercialModule` (100), `ui/RelatedReading` (59), `ui/FaqSection` (54), `ui/QuickAnswer` (8), `v4/BlogIndexSignal` (2)

<details><summary>Rutas</summary>

- `/blog/` — 51 líneas
- `/blog/ai-agent-traffic-analytics/` — 236 líneas
- `/blog/analytics-if-data-privacy-framework-falls/` — 394 líneas
- `/blog/analytics-scripts-costing-you-sales/` — 292 líneas
- `/blog/analytics-tools-ad-blocker-test/` (noindex) — 560 líneas
- `/blog/analytics-tools-cookies-cataloged/` — 652 líneas
- `/blog/analytics-tools-data-sampling/` — 419 líneas
- `/blog/analytics-tools-external-domains/` — 522 líneas
- `/blog/analytics-tools-http-requests/` (noindex) — 451 líneas
- `/blog/analytics-tools-lighthouse-scores/` (noindex) — 532 líneas
- `/blog/audit-your-analytics-ai-privacy/` — 505 líneas
- `/blog/best-enterprise-analytics-platforms/` — 808 líneas
- `/blog/best-llm-for-data-analytics/` — 329 líneas
- `/blog/best-web-analytics-tool/` — 1221 líneas
- `/blog/cnil-self-assessment-published/` — 205 líneas
- `/blog/consent-banner-impact-on-analytics/` — 283 líneas
- `/blog/consent-mode-measured-vs-modelled/` — 311 líneas
- `/blog/consentless-analytics-for-dtc/` — 229 líneas
- `/blog/cookieless-analytics-explained/` — 309 líneas
- `/blog/cookieless-analytics-for-ecommerce/` — 269 líneas
- `/blog/cookieless-analytics-for-hotels/` — 260 líneas
- `/blog/cookieless-analytics-for-saas/` — 238 líneas
- `/blog/data-breach-france-travail-fined-5-million/` — 322 líneas
- `/blog/demdex-analytics-cookies-guide/` — 309 líneas
- `/blog/dpo-rejected-google-analytics-eu-alternatives/` — 326 líneas
- `/blog/eu-ai-act-for-marketers/` — 425 líneas
- `/blog/eu-digital-omnibus-cookie-banners-analytics/` — 385 líneas
- `/blog/eu-digital-omnibus-marketer-guide-2026/` — 507 líneas
- `/blog/ftc-personalized-pricing-enforcement-compliance-guide/` — 322 líneas
- `/blog/ga4-alternatives-enterprise/` — 942 líneas
- `/blog/ga4-data-sampling-problem/` — 255 líneas
- `/blog/ga4-vs-piwik-pro-vs-sealmetrics/` — 312 líneas
- `/blog/gdpr-analytics-spain-faq/` — 177 líneas
- `/blog/gdpr-analytics-without-consent/` — 437 líneas
- `/blog/gdpr-eprivacy-analytics-legal-assessment/` — 406 líneas
- `/blog/grounding-analytics-ai/` — 437 líneas
- `/blog/how-we-benchmark-our-own-ai/` — 493 líneas
- `/blog/is-adobe-analytics-gdpr-compliant/` — 288 líneas
- `/blog/is-matomo-gdpr-compliant/` — 354 líneas
- `/blog/last-click-vs-modelled-attribution/` — 311 líneas
- `/blog/measure-roas-after-cookie-consent/` — 266 líneas
- `/blog/meet-seal-ai/` — 301 líneas
- `/blog/meta-ads-conversions-vs-crm/` — 345 líneas
- `/blog/multi-touch-attribution-complete-data/` — 267 líneas
- `/blog/open-weights-exit-strategy/` — 417 líneas
- `/blog/our-ai-got-it-wrong-in-production/` — 376 líneas
- `/blog/prompt-injection-is-language-dependent/` — 405 líneas
- `/blog/public-llm-benchmarks-vs-your-use-case/` — 530 líneas
- `/blog/residency-is-not-sovereignty/` — 327 líneas
- `/blog/rival-model-as-judge/` — 414 líneas
- `/blog/seal-ai-vs-bring-your-own-key/` — 435 líneas
- `/blog/self-service-analytics-for-marketing-teams/` — 636 líneas
- `/blog/self-service-analytics-lens-ai/` — 419 líneas
- `/blog/server-side-tracking-gdpr/` — 353 líneas
- `/blog/the-prompt-is-born-clean/` — 381 líneas
- `/blog/three-questions-to-ask-seal-ai/` — 385 líneas
- `/blog/uk-pecr-analytics-exemption/` — 238 líneas
- `/blog/we-changed-our-ai-model-twice/` — 403 líneas
- `/blog/we-measured-every-analytics-script/` — 376 líneas
- `/blog/what-is-cookieless-tracking/` — 416 líneas
- `/blog/what-is-data-loss-in-analytics/` — 417 líneas
- `/blog/why-ga4-misses-traffic/` — 418 líneas
- `/blog/why-ga4-shows-direct-none/` — 340 líneas
- `/es/blog/` — 295 líneas
- `/es/blog/analytics-if-data-privacy-framework-falls/` — 455 líneas
- `/es/blog/audit-your-analytics-ai-privacy/` — 563 líneas
- `/es/blog/best-llm-for-data-analytics/` — 367 líneas
- `/es/blog/best-web-analytics-tool/` — 1266 líneas
- `/es/blog/consent-banner-impact-on-analytics/` — 262 líneas
- `/es/blog/consent-mode-measured-vs-modelled/` — 314 líneas
- `/es/blog/consentless-analytics-for-dtc/` — 292 líneas
- `/es/blog/cookieless-analytics-explained/` — 309 líneas
- `/es/blog/cookieless-analytics-for-ecommerce/` — 341 líneas
- `/es/blog/cookieless-analytics-for-hotels/` — 342 líneas
- `/es/blog/eu-ai-act-for-marketers/` — 487 líneas
- `/es/blog/ga4-alternatives-enterprise/` — 927 líneas
- `/es/blog/ga4-data-sampling-problem/` — 239 líneas
- `/es/blog/ga4-google-ads-separation/` (noindex) — 558 líneas
- `/es/blog/ga4-vs-piwik-pro-vs-sealmetrics/` — 317 líneas
- `/es/blog/gdpr-analytics-spain-faq/` — 184 líneas
- `/es/blog/gdpr-analytics-without-consent/` — 415 líneas
- `/es/blog/gdpr-eprivacy-analytics-legal-assessment/` — 412 líneas
- `/es/blog/grounding-analytics-ai/` — 478 líneas
- `/es/blog/how-we-benchmark-our-own-ai/` — 556 líneas
- `/es/blog/is-matomo-gdpr-compliant/` — 382 líneas
- `/es/blog/last-click-vs-modelled-attribution/` — 320 líneas
- `/es/blog/measure-roas-after-cookie-consent/` — 289 líneas
- `/es/blog/meet-seal-ai/` — 345 líneas
- `/es/blog/meta-ads-conversions-vs-crm/` — 353 líneas
- `/es/blog/open-weights-exit-strategy/` — 459 líneas
- `/es/blog/our-ai-got-it-wrong-in-production/` — 432 líneas
- `/es/blog/prompt-injection-is-language-dependent/` — 464 líneas
- `/es/blog/public-llm-benchmarks-vs-your-use-case/` — 601 líneas
- `/es/blog/residency-is-not-sovereignty/` — 371 líneas
- `/es/blog/rival-model-as-judge/` — 472 líneas
- `/es/blog/seal-ai-vs-bring-your-own-key/` — 473 líneas
- `/es/blog/self-service-analytics-lens-ai/` — 421 líneas
- `/es/blog/server-side-tracking-gdpr/` — 356 líneas
- `/es/blog/the-prompt-is-born-clean/` — 430 líneas
- `/es/blog/three-questions-to-ask-seal-ai/` — 417 líneas
- `/es/blog/we-changed-our-ai-model-twice/` — 461 líneas
- `/es/blog/why-ga4-misses-traffic/` — 417 líneas
- `/es/blog/why-ga4-shows-direct-none/` — 348 líneas

</details>

### Glosario — 43 páginas

27 EN · 16 ES · 43 indexables · componentes: `ui/CommercialModule` (41), `ui/RelatedGlossaryTerms` (36), `ui/QuickAnswer` (21), `sections/v3/FinalCtaSharedV3` (2), `ui/FaqSection` (2)

<details><summary>Rutas</summary>

- `/glossary/` — 159 líneas
- `/glossary/ad-blocker-analytics-impact/` — 101 líneas
- `/glossary/analytics-data-residency/` — 107 líneas
- `/glossary/attribution-model/` — 140 líneas
- `/glossary/attribution-window/` — 98 líneas
- `/glossary/bounce-rate/` — 103 líneas
- `/glossary/cohort/` — 99 líneas
- `/glossary/consent-management-platform/` — 87 líneas
- `/glossary/consent-mode-v2/` — 240 líneas
- `/glossary/cookieless-analytics/` — 105 líneas
- `/glossary/customer-lifetime-value/` — 99 líneas
- `/glossary/data-loss-in-analytics/` — 80 líneas
- `/glossary/data-sampling/` — 92 líneas
- `/glossary/eprivacy-directive/` — 101 líneas
- `/glossary/event-tracking/` — 116 líneas
- `/glossary/first-party-data-collection/` — 88 líneas
- `/glossary/funnel/` — 97 líneas
- `/glossary/gdpr-analytics-compliance/` — 98 líneas
- `/glossary/intelligent-tracking-prevention/` — 87 líneas
- `/glossary/last-click-attribution/` — 99 líneas
- `/glossary/legitimate-interest-analytics/` — 101 líneas
- `/glossary/multi-touch-attribution/` — 88 líneas
- `/glossary/personal-data-in-analytics/` — 270 líneas
- `/glossary/return-on-ad-spend/` — 97 líneas
- `/glossary/revenue-attribution/` — 81 líneas
- `/glossary/server-side-tracking/` — 87 líneas
- `/glossary/utm-parameters/` — 99 líneas
- `/es/glossary/` — 124 líneas
- `/es/glossary/ad-blocker-analytics-impact/` — 91 líneas
- `/es/glossary/analytics-data-residency/` — 94 líneas
- `/es/glossary/attribution-model/` — 91 líneas
- `/es/glossary/consent-management-platform/` — 95 líneas
- `/es/glossary/consent-mode-v2/` — 218 líneas
- `/es/glossary/cookieless-analytics/` — 91 líneas
- `/es/glossary/data-loss-in-analytics/` — 96 líneas
- `/es/glossary/data-sampling/` — 88 líneas
- `/es/glossary/event-tracking/` — 91 líneas
- `/es/glossary/first-party-data-collection/` — 98 líneas
- `/es/glossary/gdpr-analytics-compliance/` — 94 líneas
- `/es/glossary/intelligent-tracking-prevention/` — 95 líneas
- `/es/glossary/multi-touch-attribution/` — 77 líneas
- `/es/glossary/revenue-attribution/` — 93 líneas
- `/es/glossary/server-side-tracking/` — 95 líneas

</details>

### Landing de problema (`ProblemLandingSignal`) — 50 páginas

25 EN · 25 ES · 50 indexables · componentes: `v4/ProblemLandingSignal` (50)

<details><summary>Rutas</summary>

- `/complete-data/` — 66 líneas
- `/data-studio/` — 68 líneas
- `/for/agencies/` — 66 líneas
- `/for/cmo/` — 66 líneas
- `/for/cto/` — 66 líneas
- `/for/dpo/` — 66 líneas
- `/for/ecommerce/` — 66 líneas
- `/for/education/` — 65 líneas
- `/for/finance/` — 65 líneas
- `/for/healthcare/` — 65 líneas
- `/for/hotels/` — 66 líneas
- `/for/media/` — 65 líneas
- `/for/multi-brand-retailers/` — 66 líneas
- `/for/saas/` — 65 líneas
- `/gdpr-analytics/` — 73 líneas
- `/integrations/bigquery/` — 66 líneas
- `/integrations/google-ads/` — 66 líneas
- `/integrations/meta-ads/` — 66 líneas
- `/platforms/magento/` — 66 líneas
- `/platforms/opencart/` — 66 líneas
- `/platforms/prestashop/` — 66 líneas
- `/platforms/shopify/` — 66 líneas
- `/platforms/woocommerce/` — 66 líneas
- `/use-cases/revenue-attribution/` — 67 líneas
- `/use-cases/single-source-of-truth/` — 63 líneas
- `/es/complete-data/` — 67 líneas
- `/es/data-studio/` — 65 líneas
- `/es/for/agencies/` — 66 líneas
- `/es/for/cmo/` — 66 líneas
- `/es/for/cto/` — 66 líneas
- `/es/for/dpo/` — 66 líneas
- `/es/for/ecommerce/` — 66 líneas
- `/es/for/education/` — 65 líneas
- `/es/for/finance/` — 65 líneas
- `/es/for/healthcare/` — 65 líneas
- `/es/for/hotels/` — 66 líneas
- `/es/for/media/` — 65 líneas
- `/es/for/multi-brand-retailers/` — 66 líneas
- `/es/for/saas/` — 65 líneas
- `/es/gdpr-analytics/` — 73 líneas
- `/es/integrations/bigquery/` — 66 líneas
- `/es/integrations/google-ads/` — 66 líneas
- `/es/integrations/meta-ads/` — 66 líneas
- `/es/platforms/magento/` — 66 líneas
- `/es/platforms/opencart/` — 66 líneas
- `/es/platforms/prestashop/` — 66 líneas
- `/es/platforms/shopify/` — 68 líneas
- `/es/platforms/woocommerce/` — 68 líneas
- `/es/use-cases/revenue-attribution/` — 68 líneas
- `/es/use-cases/single-source-of-truth/` — 63 líneas

</details>

### Pilares (product, how-it-works, pricing, security) — 8 páginas

4 EN · 4 ES · 8 indexables · componentes: `v4/HowItWorksSignal` (2), `v4/PricingSignal` (2), `v4/ProductSignal` (2), `v4/SecuritySignal` (2)

<details><summary>Rutas</summary>

- `/how-it-works/` — 46 líneas
- `/pricing/` — 52 líneas
- `/product/` — 46 líneas
- `/security/` — 20 líneas
- `/es/how-it-works/` — 46 líneas
- `/es/pricing/` — 52 líneas
- `/es/product/` — 46 líneas
- `/es/security/` — 20 líneas

</details>

### Casos de cliente — 8 páginas

4 EN · 4 ES · 8 indexables · componentes: `v4/CaseStudySignal` (8)

<details><summary>Rutas</summary>

- `/case-studies/` — 8 líneas
- `/case-studies/dreamplace-hotels/` — 15 líneas
- `/case-studies/incapto/` — 15 líneas
- `/case-studies/palladium-hotel-group/` — 15 líneas
- `/es/case-studies/` — 8 líneas
- `/es/case-studies/dreamplace-hotels/` — 15 líneas
- `/es/case-studies/incapto/` — 15 líneas
- `/es/case-studies/palladium-hotel-group/` — 15 líneas

</details>

### Comparativas (`/vs/*`, alternativas) — 16 páginas

9 EN · 7 ES · 16 indexables · componentes: `ui/QuickAnswer` (12), `sections/v3/VsComparisonV3` (10), `sections/v3/VsData` (10), `sections/v3/RelatedPagesV3` (8), `sections/v3/HomeV3` (6), `sections/v3/HomeV3Es` (6)

<details><summary>Rutas</summary>

- `/alternatives/adobe-analytics/` — 362 líneas
- `/alternatives/google-analytics/` — 62 líneas
- `/searchmetrics-vs-sealmetrics/` — 282 líneas
- `/vs-ga4/` — 165 líneas
- `/vs/` — 112 líneas
- `/vs/adobe-analytics/` — 88 líneas
- `/vs/ga360/` — 93 líneas
- `/vs/matomo/` — 95 líneas
- `/vs/piwik-pro/` — 103 líneas
- `/es/alternatives/google-analytics/` — 62 líneas
- `/es/vs-ga4/` — 166 líneas
- `/es/vs/` — 95 líneas
- `/es/vs/adobe-analytics/` — 87 líneas
- `/es/vs/ga360/` — 93 líneas
- `/es/vs/matomo/` — 95 líneas
- `/es/vs/piwik-pro/` — 103 líneas

</details>

### Índices de sección (hubs) — 7 páginas

4 EN · 3 ES · 7 indexables · componentes: `sections/v3/FinalCtaSharedV3` (7), `v4/SignalAnswer` (4), `ui/QuickAnswer` (1)

<details><summary>Rutas</summary>

- `/for/` — 116 líneas
- `/integrations/` — 187 líneas
- `/platforms/` — 152 líneas
- `/use-cases/` — 200 líneas
- `/es/for/` — 116 líneas
- `/es/integrations/` — 163 líneas
- `/es/platforms/` — 134 líneas

</details>

### Editorial largo en v3 — 22 páginas

14 EN · 8 ES · 22 indexables · componentes: `sections/v3/FinalCtaSharedV3` (20), `ui/TldrBlock` (16), `sections/v3/HomeV3` (4), `sections/v3/FaqAccordionV3` (4), `sections/v3/HomeV3Es` (4), `sections/v3/ComparisonByline` (3)

<details><summary>Rutas</summary>

- `/about/` — 147 líneas
- `/authors/rafa-jimenez/` — 169 líneas
- `/consentless-analytics/` — 696 líneas
- `/cookieless-analytics/` — 653 líneas
- `/docs/mcp/` — 368 líneas
- `/gdpr-analytics/france/` — 501 líneas
- `/gdpr-analytics/germany/` — 357 líneas
- `/gdpr-analytics/spain/` — 328 líneas
- `/modern-analytics/` — 469 líneas
- `/reg-gap-analysis/` — 374 líneas
- `/use-cases/conversion-tracking/` — 388 líneas
- `/use-cases/ga4-migration/` — 484 líneas
- `/videos/` — 169 líneas
- `/why-sealmetrics/` — 1097 líneas
- `/es/about/` — 125 líneas
- `/es/authors/rafa-jimenez/` — 172 líneas
- `/es/consentless-analytics/` — 515 líneas
- `/es/cookieless-analytics/` — 417 líneas
- `/es/gdpr-analytics/spain/` — 412 líneas
- `/es/modern-analytics/` — 471 líneas
- `/es/reg-gap-analysis/` — 378 líneas
- `/es/why-sealmetrics/` — 1100 líneas

</details>

### IA y marca (brand monitoring, prompts, growth) — 18 páginas

9 EN · 9 ES · 12 indexables · componentes: `ui/HowToSteps` (2), `sections/v3/FinalCtaSharedV3` (2), `sections/v3/FaqAccordionV3` (2), `ui/TldrBlock` (2), `v4/PromptLibrarySignal` (2), `v4/BrandMonitoringSignal` (2)

<details><summary>Rutas</summary>

- `/ai-analytics/` — 518 líneas
- `/ai-analytics/prompts/` — 65 líneas
- `/ai-brand-monitoring/` — 55 líneas
- `/ai-brand-monitoring/report/` (noindex) — 52 líneas
- `/ai-brand-monitoring/sample-report/` (noindex) — 51 líneas
- `/ai-brand-monitoring/thank-you/` (noindex) — 51 líneas
- `/growth/` — 37 líneas
- `/what-ai-says/` — 54 líneas
- `/why-no-consent/` — 64 líneas
- `/es/ai-analytics/` — 517 líneas
- `/es/ai-analytics/prompts/` — 65 líneas
- `/es/ai-brand-monitoring/` — 68 líneas
- `/es/ai-brand-monitoring/hoteles-mallorca/` — 181 líneas
- `/es/ai-brand-monitoring/report/` (noindex) — 52 líneas
- `/es/ai-brand-monitoring/sample-report/` (noindex) — 51 líneas
- `/es/ai-brand-monitoring/thank-you/` (noindex) — 54 líneas
- `/es/por-que-sin-consentimiento/` — 64 líneas
- `/es/que-dicen-las-ia/` — 54 líneas

</details>

### Open — 2 páginas

2 EN · 0 ES · 2 indexables · componentes: `v4/OpenIndexSignal` (1), `open/OpenChapterSidebar` (1), `open/OpenChapterTOC` (1)

<details><summary>Rutas</summary>

- `/open/` — 58 líneas
- `/open/[slug]/` — 3104 líneas

</details>

### Conversión y formularios — 18 páginas

11 EN · 7 ES · 11 indexables · componentes: `sections/v3/FinalCtaSharedV3` (4), `audit/AuditForm` (2), `forms/CareersForm` (2), `ui/CheckoutStatus` (2), `./Calculator` (2), `ui/ThankYouFallback` (2)

<details><summary>Rutas</summary>

- `/audit/` — 162 líneas
- `/careers/` — 333 líneas
- `/checkout/cancel/` (noindex) — 61 líneas
- `/checkout/success/` (noindex) — 61 líneas
- `/data-loss-calculator/` — 111 líneas
- `/demo-access/` (noindex) — 155 líneas
- `/demo/` — 225 líneas
- `/demo/thank-you/` (noindex) — 51 líneas
- `/diagnostic-result/` (noindex) — 41 líneas
- `/free-audit/` — 217 líneas
- `/growth-calculator/` — 68 líneas
- `/es/audit/` — 166 líneas
- `/es/careers/` — 341 líneas
- `/es/data-loss-calculator/` — 71 líneas
- `/es/demo-access/` (noindex) — 153 líneas
- `/es/demo/` — 184 líneas
- `/es/demo/thank-you/` (noindex) — 52 líneas
- `/es/growth-calculator/` — 66 líneas

</details>

### Legal y confianza — 14 páginas

8 EN · 6 ES · 13 indexables · componentes: `ui/NotFoundContent` (1)

<details><summary>Rutas</summary>

- `/404-page/` (noindex) — 43 líneas
- `/changelog/` — 265 líneas
- `/dpa/` — 452 líneas
- `/privacy-end-to-end/` — 158 líneas
- `/privacy/` — 608 líneas
- `/sla/` — 310 líneas
- `/terms/` — 800 líneas
- `/trust/` — 197 líneas
- `/es/changelog/` — 272 líneas
- `/es/dpa/` — 354 líneas
- `/es/privacy/` — 653 líneas
- `/es/sla/` — 312 líneas
- `/es/terms/` — 805 líneas
- `/es/trust/` — 196 líneas

</details>

### Landings de campaña (noindex) — 7 páginas

3 EN · 4 ES · 0 indexables · componentes: `landing/FreeAccountLanding` (2), `landing/RealityLanding` (2), `landing/LandingChrome` (2), `sections/v3/HomeV3` (1), `landing/RoasRealSectionsEn` (1), `landing/BrandReportLanding` (1)

<details><summary>Rutas</summary>

- `/free-account/` (noindex) — 23 líneas
- `/measure-reality/` (noindex) — 19 líneas
- `/real-roas/` (noindex) — 79 líneas
- `/es/analiza-tu-marca-en-ia/` (noindex) — 40 líneas
- `/es/cuenta-gratis/` (noindex) — 23 líneas
- `/es/mide-la-realidad/` (noindex) — 20 líneas
- `/es/roas-real/` (noindex) — 79 líneas

</details>

### Redirecciones — 44 páginas

40 EN · 4 ES · 40 indexables · componentes: `ui/Redirect` (44)

<details><summary>Rutas</summary>

- `/about-us/` — 9 líneas
- `/blog/cookieless-analytics/` — 9 líneas
- `/blog/cookieless-solutions-compliant-with-gdpr/` — 9 líneas
- `/blog/cookieless-tracking-based-on-digital-fingerprinting/` — 9 líneas
- `/blog/cookieless-tracking-guide-to-e-commerce-2025/` — 9 líneas
- `/blog/ga4-data-threshold/` — 9 líneas
- `/blog/gdpr-and-google-analytics-guide/` — 9 líneas
- `/blog/google-ads-implement-consent/` — 9 líneas
- `/blog/google-ads-utm-parameters/` — 9 líneas
- `/blog/google-analytics-cookieless/` — 9 líneas
- `/blog/google-search-analytics/` — 9 líneas
- `/blog/googles-enhanced-safe-browsing-a-comprehensive-guide/` — 7 líneas
- `/blog/how-gdpr-affects-google-analytics/` — 9 líneas
- `/blog/personalization-with-privacy/` — 9 líneas
- `/blog/privacy-sandbox/` — 9 líneas
- `/blog/questions-google-analytics-cookies/` — 9 líneas
- `/blog/single-source-of-truth-analytics/` — 9 líneas
- `/blog/why-ga4-shows-13pct-eu-traffic/` (noindex) — 11 líneas
- `/case-studies/european-hotel-group/` — 7 líneas
- `/case-studies/palladium/` — 7 líneas
- `/comparison/matomo/` — 9 líneas
- `/contact/` — 7 líneas
- `/customers/` — 7 líneas
- `/enhanced-conversions-google-ads/` — 9 líneas
- `/features/` — 7 líneas
- `/google-analytics-alternatives/` — 9 líneas
- `/google-cookieless-future/consent-mode/google-consent-mode-v2-recommendations/` — 9 líneas
- `/marketing-analytics/` — 9 líneas
- `/matomo-alternative/` — 9 líneas
- `/matomo/` — 9 líneas
- `/partners/` — 7 líneas
- `/pricing-plans/` — 7 líneas
- `/product-intelligence/` — 9 líneas
- `/solutions/ecommerce/` — 9 líneas
- `/solutions/education/` — 9 líneas
- `/solutions/healthcare/` — 9 líneas
- `/solutions/saas/` — 9 líneas
- `/terms-of-use/` — 7 líneas
- `/vs/ga4/` (noindex) — 12 líneas
- `/what-is-a-consent-management-platform/` — 9 líneas
- `/es/blog/why-ga4-shows-13pct-eu-traffic/` (noindex) — 11 líneas
- `/es/case-studies/european-hotel-group/` — 7 líneas
- `/es/diagnostic-result/` — 7 líneas
- `/es/vs/ga4/` (noindex) — 10 líneas

</details>

### Preview (noindex) — 4 páginas

4 EN · 0 ES · 0 indexables · componentes: `sections/v3/HomeV3` (4), `homepage/StickyCtaBar` (4), `preview/HomePowerSections` (3), `sections/v3/FaqV3` (2), `sections/v3/HomeDSections` (2), `preview/HomeAmplitudeSections` (1)

<details><summary>Rutas</summary>

- `/preview/home-power-b/` (noindex) — 64 líneas
- `/preview/home-power-c/` (noindex) — 60 líneas
- `/preview/home-power-d/` (noindex) — 60 líneas
- `/preview/home-power/` (noindex) — 65 líneas

</details>
