import type { ReactNode } from "react";

/**
 * The answer-first passage for each commercial pillar.
 *
 * These four pages were the ones an answer engine had nothing to lift from:
 * `markdown-twin-without-summary` flagged them, and they are exactly the pages
 * the September GEO run found missing from queries about their own subject.
 *
 * Every claim here is already made elsewhere on the site. Nothing is new, and
 * nothing may be new — this is the passage most likely to be quoted out of
 * context, so it is the worst possible place to introduce an unverified figure.
 *
 * Each one closes on a limit or a plain fact rather than a call to action.
 * A CTA means nothing once the passage is quoted somewhere else, and
 * `markdown-twin-cta-leak` rejects one.
 */

type Locale = "en" | "es";

export const pillarAnswerLabel: Record<Locale, string> = {
  en: "Quick answer",
  es: "Respuesta rápida",
};

export const productAnswer: Record<Locale, ReactNode> = {
  en: (
    <p>
      Sealmetrics is verified analytics for AI agents and the teams that run
      them: web analytics for eCommerce, measured and not modeled, with no
      cookies and nothing stored on the device, so a visitor who rejects the
      cookie banner is still measured (<a href="/when-is-consent-required/">when consent
      applies</a>). No persistent identifier is stored: the device hash computed in
      the browser is re-keyed on our servers with a daily key that is then
      destroyed, so visits cannot be linked across days. On Incapto&apos;s Shopify store,
      over 48 days, Sealmetrics recorded 96.53% of real revenue, and GA4 did
      not record 29% of the visits Sealmetrics measured. Reports update in
      minutes, with no sampling. Revenue is attributed on last
      click, under one declared model your team can name and defend.
      Four layers run on the same defined inputs: collection, attribution, nine
      reporting surfaces, and activation through the REST API, the MCP server
      and BigQuery. Visitor data is hosted and processed only in the EU. What
      the platform does not do is equally definite: no per-user profiles, no
      cohorts, no session replay, no multi-touch attribution.
    </p>
  ),
  es: (
    <p>
      Sealmetrics es analítica verificada para agentes de IA y para los
      equipos que los dirigen: analítica web para eCommerce, medida y no
      modelada, sin cookies y sin guardar nada en el dispositivo, así que un
      visitante que rechaza el banner de cookies se sigue midiendo (<a
      href="/es/cuando-hace-falta-consentimiento/">cuándo se aplica el consentimiento</a>). No se guarda ningún identificador persistente: el
      hash del dispositivo que calcula el navegador se vuelve a cifrar en
      nuestros servidores con una clave diaria que después se destruye, así que
      no se pueden enlazar visitas de días distintos. En la tienda
      Shopify de Incapto, en 48 días, Sealmetrics registró el 96,53 % de la
      facturación real, y GA4 no registró el 29 % de las visitas que midió
      Sealmetrics. Los informes se actualizan en minutos, sin muestreo. Los
      ingresos se atribuyen a último clic, bajo un modelo declarado que tu
      equipo puede nombrar y defender. Cuatro capas trabajan sobre las mismas
      entradas definidas: recogida, atribución, nueve superficies de reporting y
      activación por API REST, servidor MCP y BigQuery. El dato de visitante se
      aloja y procesa solo en la UE. Lo que la plataforma no hace es igual
      de taxativo: sin perfiles por usuario, sin cohortes, sin session replay y
      sin atribución multi-touch.
    </p>
  ),
};

export const pricingAnswer: Record<Locale, ReactNode> = {
  en: (
    <p>
      Every Sealmetrics plan gets the same verified data, measured and not
      modeled, with no sampling, and the MCP server for your agents. Pricing is
      a fixed allowance, not a metered event bill: the price moves with
      sustained human-event volume, governance and support, never with the
      quality of the data. The Agentic tier is €0 for up to 1M human events in
      total and takes no card — an MCP-capable assistant can provision it from a
      chat. Growth is €499/month billed annually, €599 monthly, for 5M events;
      Scale is €899/month annually, €1,079 monthly, for 15M; Enterprise is a
      tailored annual contract. Every paid plan carries the same collection,
      attribution and activation layers, unlimited sites and users, 24-month
      retention, the REST API, MCP, BigQuery export and a DPA. There is no
      per-event overage invoice. There is no time-limited trial: every account
      starts with 1M events free in total, with no card, and billing starts only
      once that million is used — whether it takes a week or a year.
    </p>
  ),
  es: (
    <p>
      Todos los planes de Sealmetrics tienen el mismo dato verificado, medido
      y no modelado, sin muestreo, y el servidor MCP para tus agentes. El precio
      es una asignación fija, no una factura por evento: se mueve con el
      volumen sostenido de eventos humanos, la gobernanza y el soporte, nunca
      con la calidad del dato. El inicio Agentic cuesta
      €0 hasta 1M de eventos humanos en total y no pide tarjeta — un asistente
      compatible con MCP puede darlo de alta desde el chat. Growth son €499/mes
      facturados anualmente, €599 mensual, para 5M de eventos; Scale son
      €899/mes anual, €1.079 mensual, para 15M; Enterprise es un contrato anual
      a medida. Todos los planes de pago llevan las mismas capas de recogida,
      atribución y activación, sites y usuarios ilimitados, 24 meses de
      retención, API REST, MCP, exportación a BigQuery y DPA. No hay factura por
      exceso de eventos. No hay prueba con fecha de caducidad: cada cuenta
      empieza con 1M de eventos gratis en total, sin tarjeta, y la facturación
      solo empieza cuando se consume ese millón, tarde una semana o un año.
    </p>
  ),
};

export const securityAnswer: Record<Locale, ReactNode> = {
  en: (
    <p>
      Sealmetrics security starts before encryption: the safest visitor record
      is the one never created. No cookie is set, no identifier is stored on the
      device and no IP address is retained. No persistent identifier is
      stored: the device hash computed in the browser is re-keyed on our
      servers with a daily key that is then destroyed, so visits cannot be
      linked across days and there is no persistent identifier to secure, to
      breach or to hand over. What remains is aggregate
      event data — encrypted in transit (TLS 1.2+), isolated per account and
      deleted on a fixed retention schedule. Visitor data is hosted and processed only in the EU, so no visitor-data transfer leaves the EU, GDPR
      Chapter V is never triggered for it, and there are no Standard Contractual
      Clauses or Transfer Impact Assessment to maintain on visitor data. DPA and Security Overview published; further documentation on request.
      The case rests on architecture rather than on a certificate, and that cuts
      both ways: Sealmetrics holds no ISO 27001 or SOC 2 certification today,
      which is worth knowing before a procurement review rather than after.
    </p>
  ),
  es: (
    <p>
      La seguridad de Sealmetrics empieza antes del cifrado: el registro de
      visitante más seguro es el que nunca se crea. No se escribe ninguna
      cookie, no se guarda ningún identificador en el dispositivo y no se
      retiene ninguna IP. El hash del dispositivo que calcula el navegador se
      vuelve a cifrar en nuestros servidores con una clave diaria que después
      se destruye, así que no se pueden enlazar visitas de días distintos ni
      hay ningún identificador persistente que proteger, que filtrar ni que
      entregar. Lo que queda es dato de evento agregado —
      cifrado en tránsito (TLS 1.2+), aislado por cuenta y borrado según un
      calendario de retención fijo. El dato de visitante se trata y almacena
      solo en la UE, así que ninguna transferencia de ese dato sale de
      la UE, el Capítulo V del RGPD nunca se activa para él y no hay Cláusulas
      Contractuales Tipo ni Transfer Impact Assessment que mantener sobre él. DPA y Security Overview
      publicados; más documentación a petición. El argumento se sostiene en la arquitectura y no en un
      certificado, y eso corta por los dos lados: Sealmetrics no tiene hoy
      certificación ISO 27001 ni SOC 2, y conviene saberlo antes de una revisión
      de compras y no después.
    </p>
  ),
};

export const howItWorksAnswer: Record<Locale, ReactNode> = {
  en: (
    <p>
      Sealmetrics works in four separable stages, each with a defined input, a
      visible output and a boundary your technical team can inspect. Collection
      is first-party and server-side: a script of about 2.2 KB (uncompressed) records the
      event, and no cookie, identifier or IP is stored on the way. Processing
      filters bot traffic and derives channel context from the URL and referrer
      alone. Attribution assigns revenue on last click, under one declared
      model rather than a blend nobody can
      reproduce. Activation moves that same evidence out through the REST API,
      the MCP server and BigQuery export. Keeping collection separate from
      interpretation is what makes a disagreement diagnosable — you can tell
      whether a number is wrong because events are missing, because a commercial
      definition changed, or because of the attribution model. Installation
      takes 5 to 30 minutes depending on the platform.
    </p>
  ),
  es: (
    <p>
      Sealmetrics funciona en cuatro etapas separables, cada una con una entrada
      definida, una salida visible y una frontera que tu equipo técnico puede
      inspeccionar. La recogida es first-party y server-side: un script de unos
      2,2 KB sin comprimir registra el evento, y por el camino no se guarda
      ninguna cookie, ningún identificador ni ninguna IP. El procesado filtra el
      tráfico de bots y deriva el contexto de canal solo a partir de la URL y el
      referrer. La atribución asigna los ingresos a último clic, bajo un modelo
      declarado y no una mezcla que nadie puede
      reproducir. La activación saca esa misma evidencia por API REST, servidor
      MCP y exportación a BigQuery. Mantener separadas la recogida y la
      interpretación es lo que hace diagnosticable un desacuerdo: puedes saber
      si un número está mal porque faltan eventos, porque cambió una definición
      comercial o por el modelo de atribución. La instalación lleva de 5 a 30
      minutos según la plataforma.
    </p>
  ),
};

/**
 * The homepage.
 *
 * EN only, on purpose: `SignalHome` takes no locale because the Spanish home is
 * still on v3 (`HomeV3`), and it already carries a `QuickAnswer`. When the ES
 * home migrates to v4, this is where its copy goes.
 *
 * This is the entity definition an engine reaches for on "what is Sealmetrics",
 * so it stays close to the canonical wording in public/llms.txt rather than
 * inventing a second description of the same company.
 */
export const homeAnswer: ReactNode = (
  <p>
    Sealmetrics is a cookieless web analytics platform for eCommerce
    companies in the EU and UK. It records pageviews, events and conversions
    in aggregate, without setting a cookie or storing anything on the device,
    with no stored persistent identifier (the device hash is re-keyed daily
    on our servers). On Incapto&apos;s Shopify store, measured
    over 48 days, GA4 did not record 29% of visits, and the size of that gap
    depends on the store and the channel.
    Revenue is attributed on last click, and collection is first-party and server-side, hosted and processed only in the EU. It is built to be checked rather than believed: run it beside
    your current analytics and compare both totals against the revenue your
    backend recorded. What it is not is a per-user tool — no profiles, no
    cohorts, no session replay, no multi-touch attribution.
  </p>
);
