/* ============================================================
   Home copy, EN and ES, from the mockup v44 (redesign-kit/mockup/home.html).
   The mockup is one bilingual document; here each locale is its own page.

   What was left out on purpose, per the brief:
   - the "real-time analytics … guaranteed by SLA" tile (no such SLA exists);
   - every review note and data-note of the mockup.

   Internal links sit on words already in the mockup copy: they never add or
   change visible text. FAQ answers and HowTo steps are plain strings because
   the same strings feed faqPageSchema() and howToSchema().
   ============================================================ */
import Link from "next/link";
import type { ReactNode } from "react";

export type Locale = "en" | "es";

export const REGISTER_URL = "https://my.sealmetrics.com/register";

/** Route in the page's own language. Every path used here exists in both trees. */
export const href = (l: Locale, path: string) => (l === "es" ? `/es${path}` : path);

const A = ({ to, children }: { to: string; children: ReactNode }) => <Link href={to}>{children}</Link>;

export type FaqItem = { question: string; answer: string; id?: string; open?: boolean; linked?: ReactNode };
export type Step = { name: string; text: string };

export function homeCopy(l: Locale) {
  const h = (p: string) => href(l, p);
  if (l === "es") {
    return {
      hero: {
        announce: "Nuevo · Conecta Sealmetrics a Claude o ChatGPT",
        h1: "Analítica verificada ",
        h1Glow: "para agentes de IA.",
        sub: "Sealmetrics mide a tus visitantes acepten o no las cookies, se actualiza en tiempo real y lo compruebas contra tus ventas. Los datos que tus agentes de IA necesitan para decidir, en tiendas online y hoteles.",
        proof: (
          <>
            Caso medido: en Incapto, Sealmetrics registró en 48 días un 41 % más de visitas que GA4, y las conversiones que llegaron con ellas.{" "}
            <A to={h("/for/ecommerce/")}>Para eCommerce</A> · <A to={h("/for/hotels/")}>Para hoteles</A>
          </>
        ),
        use: "Conecta Claude, ChatGPT o tu propio agente a los datos de tu negocio.",
        cta: "Empieza ahora",
        ghost: "Ver un agente en acción",
        offer: "Primer millón de eventos gratis, en total y sin caducidad. Sin tarjeta de crédito.",
        have: "Ya tengo cuenta: conectar mi agente →",
      },
      logos: "Marcas que miden con Sealmetrics",
      logosCases: "Lee sus casos: Incapto, Palladium y Dreamplace",
      source: {
        eyebrow: "Por qué importa la fuente",
        h2: "Alimenta a tus agentes con ",
        h2Glow: "datos limpios, propios (first-party), sin modelar y completos.",
        big: "Tus agentes serán tan buenos como los datos con los que los alimentes.",
        b1: (
          <>
            Cada fuente cuenta a su manera. Las plataformas de anuncios y el SEO, sumados,{" "}
            <A to={h("/glossary/revenue-attribution/")}>pueden atribuirse más ventas de las que hubo</A>;{" "}
            <A to={h("/glossary/data-loss-in-analytics/")}>la analítica con cookies no ve las visitas que no aceptan</A>. La
            fuente que consulta tu agente condiciona su análisis.
          </>
        ),
        b2: (
          <>
            <b>Dale una base que puedas contrastar con tus ventas.</b> Sealmetrics{" "}
            <A to={h("/cookieless-analytics/")}>mide sin cookies de analítica</A> y te deja{" "}
            <A to={h("/how-it-works/")}>comparar sus cifras con lo que registró tu tienda</A>.
          </>
        ),
      },
      roas: {
        eyebrow: "Ingresos por campaña",
        h2: "Contrasta lo que cada plataforma se atribuye ",
        h2Soft: "con lo que registra tu tienda.",
        sub: (
          <>
            Cada plataforma informa de los ingresos que atribuye a cada campaña. Sealmetrics{" "}
            <A to={h("/use-cases/revenue-attribution/")}>cuenta los ingresos de cada campaña tal como se miden en tu tienda</A>. Compara las dos cifras,
            campaña a campaña, a último clic. El coste lo pone tu plataforma de anuncios; Sealmetrics pone los ingresos
            medidos, y la división para obtener el ROAS la haces tú o tu asistente.
          </>
        ),
        note: (
          <>
            Datos de ejemplo. Diferencia = ingresos según Sealmetrics − ingresos según la plataforma. Rojo: la plataforma
            atribuye más de lo que registra tu tienda. Verde: atribuye menos. Los ingresos de plataforma salen de los
            informes de <A to={h("/integrations/google-ads/")}>Google Ads</A> y{" "}
            <A to={h("/integrations/meta-ads/")}>Meta Ads</A>. Sealmetrics no importa costes: para obtener el ROAS,
            divide los ingresos de Sealmetrics entre el gasto que
            informa cada plataforma.
          </>
        ),
      },
      proof: {
        eyebrow: "Caso real · Incapto",
        h2: "Tus datos, listos para contrastar con tu negocio.",
        sub: "En Incapto, contrastamos con Shopify los ingresos y pedidos que registró Sealmetrics durante 48 días.",
        revenue: "96,53 %",
        revenueL: "de los ingresos que registró Shopify",
        orders: "95,71 %",
        ordersL: "de los pedidos que registró Shopify",
        barRevenue: "Ingresos",
        barOrders: "Pedidos",
        gapRevenue: "−3,47 %",
        gapOrders: "−4,29 %",
        legendRec: "Registrado por Sealmetrics",
        legendGap: "Diferencia que queda",
        compared: "Qué se compara",
        dl: [
          ["Fuente", "Shopify, canal Online Store"],
          ["Periodo", "Del 14 de junio al 31 de julio de 2026 (48 días)"],
          ["Excluye", "Suscripciones recurrentes, tienda física y pedidos creados a mano en el admin"],
        ] as [string, string][],
        ga: (
          <>
            En los mismos 48 días, Sealmetrics registró un <b>41 % más</b> de visitas y un <b>83 % más</b> de páginas vistas
            que <A to={h("/vs-ga4/")}>GA4</A>.
          </>
        ),
        nt: "48 días, cara a cara con Shopify. Haz la misma comprobación con tu tienda.",
        caseLink: "Lee el caso de Incapto →",
        ev: "Experiencia analítica en grupos hoteleros",
        palladium: {
          big: "2,65×",
          bigL: "mejor Coste por Búsqueda en Display (+165 %) tras cambiar el modelo de medición e inversión en DV360",
          f2L: "de las reservas de GA4 no tenían canal",
          f3L: "del tráfico entrante no tenía atribución",
          cv: "Revisión interna de atribución y DV360, abril de 2026. Eventos de reserva de GA4.",
          link: "Lee el caso →",
        },
        dreamplace: {
          bigL: "más ventas atribuidas que con la herramienta anterior, suficiente para cambiar presupuestos por canal",
          f2L: "más tráfico medido que GA",
          cv: "Cifras publicadas en el caso de Dreamplace Hotels.",
          link: "Lee el caso →",
        },
        quote: "«Los datos que da Sealmetrics son agnósticos, no están sesgados y son neutrales. No hay caja negra.»",
        ctaB: "Dale a tu agente la misma base.",
        ctaP: "Primer millón de eventos gratis, en total y sin caducidad. Sin tarjeta de crédito.",
      },
      why: {
        bigcat: "Analítica verificada",
        h2: "La realidad de tu negocio, ",
        h2Glow: "en datos.",
        sub: "Por qué tus agentes de IA deciden mejor con Sealmetrics.",
        tiles: [
          {
            icon: "users",
            h: "Todos tus visitantes, con o sin cookies",
            p: (
              <>
                Acepten o rechacen el banner, los medimos: Sealmetrics no usa cookies. En Incapto registramos un 41 % más
                de visitas que GA4. <A to="/es/cuando-hace-falta-consentimiento/">Cuándo se aplica el consentimiento</A>.
              </>
            ),
          },
          {
            icon: "shield",
            h: "Comprobado contra tus ventas",
            p: (
              <>
                En Incapto, Sealmetrics registró el 96,5 % de los ingresos de la tienda online en 48 días. Compara
                cualquier cifra con <A to={h("/use-cases/single-source-of-truth/")}>tu backend</A>.
              </>
            ),
          },
          {
            icon: "clock",
            h: "Tiempo real",
            p: (
              <>
                Una visita nueva llega a tus informes y a tu agente en menos de 2 minutos, normalmente. Aguantó{" "}
                <A to={h("/blog/real-time-data-black-friday/")}>el Black Friday de 2026</A>.
              </>
            ),
          },
          {
            icon: "flask",
            h: "Sin muestreo y sin modelado",
            p: (
              <>
                Tu agente lee lo que pasó, no{" "}
                <A to={h("/glossary/data-sampling/")}>una estimación a partir de una muestra</A>.
              </>
            ),
          },
          {
            icon: "server",
            h: "Hecho para agentes",
            p: (
              <>
                <A to={h("/ai-analytics/")}>Conecta Claude, ChatGPT, Cursor, Codex o VS Code</A>. 42 herramientas MCP de
                solo lectura, con consultas que devuelven la respuesta, no un volcado de datos.
              </>
            ),
          },
          {
            icon: "eyeOff",
            h: "Protegemos a las personas, por eso no pierdes datos",
            p: (
              <>
                Sin cookies, sin perfiles, nada guardado en el dispositivo, sin IPs guardadas. El identificador de visita se
                recifra cada día con una clave que se destruye, así que las visitas no se enlazan de un día a otro.{" "}
                <A to={h("/glossary/gdpr-analytics-compliance/")}>Datos seudonimizados</A>,{" "}
                <A to={h("/security/")}>alojados y tratados solo en la UE</A>.
              </>
            ),
          },
        ],
      },
      act: {
        eyebrow: "Activación",
        h2: "De tu web ",
        h2Warm: "a tu agente.",
        steps: [
          { name: "Abre la cuenta", text: "En la web. Sin tarjeta de crédito." },
          {
            name: "Configura la medición",
            text: "El script lleva de 5 a 30 minutos, según tu plataforma. Las conversiones y los ingresos necesitan su propia configuración, que depende de tu integración.",
          },
          { name: "Conecta tu asistente", text: "Añade la URL en tu asistente y completa el paso Conectar si te lo pide." },
          {
            name: "Haz la primera pregunta",
            text: "Comprueba la conexión con «Lista mis sitios de Sealmetrics» y empieza por un briefing que contrastes con el panel.",
          },
        ] as Step[],
        howToName: "Cómo conectar Sealmetrics a tu agente de IA",
        howToDescription: "De tu web a tu agente en cuatro pasos: abre la cuenta, configura la medición, conecta tu asistente al servidor MCP de solo lectura y haz la primera pregunta.",
        pickH: "Elige tu asistente",
        pickSub: (
          <>
            Los asistentes se conectan al servidor MCP de solo lectura. Tus propios agentes usan{" "}
            <A to={h("/integrations/")}>la API</A> o <A to={h("/integrations/bigquery/")}>BigQuery</A>.
          </>
        ),
      },
      faq: {
        h2: "Oferta y preguntas.",
        offerK: "La oferta",
        offer: "Primer millón de eventos gratis, en total y sin caducidad. Sin tarjeta de crédito.",
        plans: "Ver planes →",
        qk: "Qué es Sealmetrics",
        what: (
          <>
            <b>Sealmetrics es analítica web sin cookies, verificada para agentes de IA:</b> mide el tráfico, las campañas y
            las ventas de una <A to={h("/for/ecommerce/")}>tienda online</A> o de un{" "}
            <A to={h("/for/hotels/")}>hotel</A> sin cookies de analítica, permite comparar sus cifras con las ventas que
            registra tu backend y entrega esos datos a asistentes como Claude o ChatGPT mediante un servidor MCP remoto de
            solo lectura, y a tus propios flujos mediante la API y BigQuery. En{" "}
            <A to={h("/case-studies/incapto/")}>la tienda Shopify de Incapto</A> (canal Online Store, junio y julio de
            2026) registró el 96,5 % de los ingresos y el 95,7 % de los pedidos que registró Shopify. Los datos de analítica
            se alojan y procesan solo en la UE. No es una herramienta para seguir a personas: sin perfiles, sin
            cohortes, sin grabación de sesiones.
          </>
        ),
      },
      close: {
        eyebrow: "Comprueba. No creas.",
        h2: "Que tu agente decida con ",
        h2Glow: "cifras contrastadas.",
        have: "Ya tengo cuenta: conectar mi agente →",
      },
    };
  }
  return {
    hero: {
      announce: "New · Connect Sealmetrics to Claude or ChatGPT",
      h1: "Verified analytics ",
      h1Glow: "for AI agents.",
      sub: "Sealmetrics measures your visitors whether or not they accept cookies, updates in real time and checks out against your sales. The data your AI agents need to decide, for online stores and hotels.",
      proof: (
        <>
          Measured case: at Incapto, Sealmetrics recorded 41% more visits than GA4 over 48 days, and the conversions that came with them.{" "}
          <A to={h("/for/ecommerce/")}>For eCommerce</A> · <A to={h("/for/hotels/")}>For hotels</A>
        </>
      ),
      use: "Connect Claude, ChatGPT or your own agent to your business data.",
      cta: "Start now",
      ghost: "See an agent at work",
      offer: "First million events free, in total and with no expiry. No credit card.",
      have: "I already have an account: connect my agent →",
    },
    logos: "Brands measuring with Sealmetrics",
    logosCases: "Read their cases: Incapto, Palladium and Dreamplace",
    source: {
      eyebrow: "Why the source matters",
      h2: "Feed your agents ",
      h2Glow: "clean, unmodeled, first-party, complete data.",
      big: "Your agents will be only as good as the data you feed them.",
      b1: (
        <>
          Each source counts its own way. Ad platforms and SEO, added up,{" "}
          <A to={h("/glossary/revenue-attribution/")}>can claim more sales than there were</A>;{" "}
          <A to={h("/glossary/data-loss-in-analytics/")}>cookie analytics misses the visits that don&apos;t accept</A>. The
          source your agent queries shapes its analysis.
        </>
      ),
      b2: (
        <>
          <b>Give it a base you can check against your sales.</b> Sealmetrics{" "}
          <A to={h("/cookieless-analytics/")}>measures without analytics cookies</A> and lets you{" "}
          <A to={h("/how-it-works/")}>compare its figures with what your store recorded</A>.
        </>
      ),
    },
    roas: {
      eyebrow: "Revenue by campaign",
      h2: "Check what each platform claims ",
      h2Soft: "against what your store records.",
      sub: (
        <>
          Your platforms report the revenue they credit to each campaign. Sealmetrics{" "}
          <A to={h("/use-cases/revenue-attribution/")}>counts the revenue of each campaign as measured on your store</A>. Compare the two figures,
          campaign by campaign, last-click. Your ad platform supplies the cost; Sealmetrics supplies the measured
          revenue, and you or your assistant do the division to get ROAS.
        </>
      ),
      note: (
        <>
          Example data. Difference = revenue per Sealmetrics − revenue per platform. Red: the platform credits more than
          your store records. Green: it credits less. Platform revenue comes from the{" "}
          <A to={h("/integrations/google-ads/")}>Google Ads</A> and <A to={h("/integrations/meta-ads/")}>Meta Ads</A>{" "}
          reports. Sealmetrics does not import ad costs: to get{" "}
          <A to={h("/glossary/return-on-ad-spend/")}>ROAS</A>, divide Sealmetrics revenue by the spend each platform
          reports.
        </>
      ),
    },
    proof: {
      eyebrow: "Real case · Incapto",
      h2: "Your data, ready to check against your business.",
      sub: "At Incapto, we set the revenue and orders Sealmetrics recorded against Shopify over 48 days.",
      revenue: "96.53%",
      revenueL: "of the revenue Shopify recorded",
      orders: "95.71%",
      ordersL: "of the orders Shopify recorded",
      barRevenue: "Revenue",
      barOrders: "Orders",
      gapRevenue: "−3.47%",
      gapOrders: "−4.29%",
      legendRec: "Recorded by Sealmetrics",
      legendGap: "Remaining gap",
      compared: "What is compared",
      dl: [
        ["Source", "Shopify, Online Store channel"],
        ["Period", "14 June to 31 July 2026 (48 days)"],
        ["Excluded", "Recurring subscriptions, physical retail and orders created by hand in the admin"],
      ] as [string, string][],
      ga: (
        <>
          In the same 48 days, Sealmetrics recorded <b>41% more</b> visits and <b>83% more</b> pageviews than <A to={h("/vs-ga4/")}>GA4</A>.
        </>
      ),
      nt: "48 days, side by side with Shopify. Run the same check on your store.",
      caseLink: "Read the Incapto case →",
      ev: "Analytics experience at hotel groups",
      palladium: {
        big: "2.65×",
        bigL: "better Display Cost-per-Search (+165%) after changing the DV360 measurement and investment model",
        f2L: "of GA4 bookings had no channel",
        f3L: "of inbound traffic had no attribution",
        cv: "Internal attribution and DV360 review, April 2026. GA4 booking events.",
        link: "Read the case →",
      },
      dreamplace: {
        bigL: "more attributed sales than with the previous tool, enough to change channel budgets",
        f2L: "more measured traffic than GA",
        cv: "Figures published in the Dreamplace Hotels case.",
        link: "Read the case →",
      },
      quote: "“The data Sealmetrics delivers is agnostic, unbiased and neutral. There’s no black box.”",
      ctaB: "Give your agent the same base.",
      ctaP: "First million events free, in total and with no expiry. No credit card.",
    },
    why: {
      bigcat: "Verified Analytics",
      h2: "The reality of your business, ",
      h2Glow: "in data.",
      sub: "Why your AI agents decide better with Sealmetrics.",
      tiles: [
        {
          icon: "users",
          h: "Every visitor, cookies or not",
          p: (
            <>
              Accept or reject the banner, we measure them: Sealmetrics uses no cookies. At Incapto we recorded 41% more
              visits than GA4. <A to={h("/when-is-consent-required/")}>When consent applies</A>.
            </>
          ),
        },
        {
          icon: "shield",
          h: "Checked against your sales",
          p: (
            <>
              At Incapto, Sealmetrics recorded 96.5% of the online store&apos;s revenue over 48 days. Compare any figure
              with <A to={h("/use-cases/single-source-of-truth/")}>your backend</A>.
            </>
          ),
        },
        {
          icon: "clock",
          h: "Real time",
          p: (
            <>
              A new visit reaches your reports and your agent in under 2 minutes, normally. It held up on{" "}
              <A to={h("/blog/real-time-data-black-friday/")}>Black Friday 2026</A>.
            </>
          ),
        },
        {
          icon: "flask",
          h: "No sampling, no modeling",
          p: (
            <>
              Your agent reads what happened, not <A to={h("/glossary/data-sampling/")}>an estimate from a slice</A>.
            </>
          ),
        },
        {
          icon: "server",
          h: "Built for agents",
          p: (
            <>
              <A to={h("/docs/mcp/")}>Connect Claude, ChatGPT, Cursor, Codex or VS Code</A>. 42 read-only MCP tools,
              with queries that return the answer, not a data dump.
            </>
          ),
        },
        {
          icon: "eyeOff",
          h: "We protect people, so you keep the data",
          p: (
            <>
              No cookies, no profiles, nothing stored on the device, no stored IPs. The visit identifier is re-keyed every
              day with a key that is then destroyed, so visits cannot be linked from one day to the next.{" "}
              <A to={h("/glossary/personal-data-in-analytics/")}>Pseudonymized data</A>,{" "}
              <A to={h("/security/")}>hosted and processed only in the EU</A>.
            </>
          ),
        },
      ],
    },
    act: {
      eyebrow: "Activation",
      h2: "From your site ",
      h2Warm: "to your agent.",
      steps: [
        { name: "Open the account", text: "On the web. No credit card." },
        {
          name: "Set up measurement",
          text: "The script takes 5 to 30 minutes, depending on your platform. Conversions and revenue need their own setup, which depends on your integration.",
        },
        { name: "Connect your assistant", text: "Add the URL in your assistant and complete the Connect step if it asks." },
        {
          name: "Ask the first question",
          text: "Check the connection with “List my Sealmetrics sites”, then start with a briefing and compare it with the dashboard.",
        },
      ] as Step[],
      howToName: "How to connect Sealmetrics to your AI agent",
      howToDescription: "From your site to your agent in four steps: open the account, set up measurement, connect your assistant to the read-only MCP server and ask the first question.",
      pickH: "Choose your assistant",
      pickSub: (
        <>
          Assistants connect to the read-only MCP server. Your own agents use <A to={h("/integrations/")}>the API</A> or{" "}
          <A to={h("/integrations/bigquery/")}>BigQuery</A>.
        </>
      ),
    },
    faq: {
      h2: "Offer and questions.",
      offerK: "The offer",
      offer: "First million events free, in total and with no expiry. No credit card.",
      plans: "See plans →",
      qk: "What Sealmetrics is",
      what: (
        <>
          <b>Sealmetrics is cookieless web analytics, verified for AI agents:</b> it measures the traffic, campaigns and
          sales of an <A to={h("/for/ecommerce/")}>online store</A> or a <A to={h("/for/hotels/")}>hotel</A> without
          analytics cookies, lets you compare its figures with the sales recorded in your backend, and serves that data to
          assistants such as Claude or ChatGPT through a read-only remote MCP server, and to your own flows through the API
          and BigQuery. On <A to={h("/case-studies/incapto/")}>Incapto&apos;s Shopify store</A> (Online Store channel, June
          to July 2026) it recorded 96.5% of the revenue and 95.7% of the orders Shopify recorded. Analytics data is hosted
          and processed only in the EU. It is not a tool for following people: no profiles, no cohorts,{" "}
          <A to={h("/use-cases/")}>no session replay</A>.
        </>
      ),
    },
    close: {
      eyebrow: "Check it. Don’t believe it.",
      h2: "Let your agent decide on ",
      h2Glow: "checked numbers.",
      have: "I already have an account: connect my agent →",
    },
  };
}

export type HomeCopy = ReturnType<typeof homeCopy>;

/* Revenue-by-campaign table: example data, same revenue figures as the mockup (no cost or ROAS: Sealmetrics does not import ad costs). */
export const ROAS_TABLE: Record<Locale, { head: string[]; rows: { cells: string[]; delta: "up" | "dn" }[] }> = {
  en: {
    head: ["Source", "Revenue per platform", "Revenue per Sealmetrics", "Difference"],
    rows: [
      { cells: ["Google Ads › Shopping", "€24,800", "€19,100", "−€5,700"], delta: "dn" },
      { cells: ["Meta Ads › TOFU", "€9,520", "€10,880", "+€1,360"], delta: "up" },
      { cells: ["TikTok Ads › Brand Awareness", "€3,600", "€2,250", "−€1,350"], delta: "dn" },
      { cells: ["Total", "€37,920", "€32,230", "−€5,690"], delta: "dn" },
    ],
  },
  es: {
    head: ["Fuente", "Ingresos según plataforma", "Ingresos según Sealmetrics", "Diferencia"],
    rows: [
      { cells: ["Google Ads › Shopping", "24.800 €", "19.100 €", "−5.700 €"], delta: "dn" },
      { cells: ["Meta Ads › TOFU", "9.520 €", "10.880 €", "+1.360 €"], delta: "up" },
      { cells: ["TikTok Ads › Brand Awareness", "3.600 €", "2.250 €", "−1.350 €"], delta: "dn" },
      { cells: ["Total", "37.920 €", "32.230 €", "−5.690 €"], delta: "dn" },
    ],
  },
};

/* FAQ: the visible accordion and faqPageSchema() read this one array. */
export const HOME_FAQ: Record<Locale, FaqItem[]> = {
  en: [
    {
      question: "What does the free million include?",
      answer:
        "The first million events, in total over the life of the account: not per month and with no expiry. You don't need a credit card to open the account. An event is an interaction recorded on your site: a page view, a click on something you measure, an add to cart, a purchase. One visit generates several. The allowance counts human events.",
      open: true,
    },
    { question: "What happens when the million runs out?", answer: "Measurement pauses until you choose a plan. Nothing is charged unless you choose one." },
    {
      question: "What do I need to connect an assistant?",
      answer:
        "A Sealmetrics account with measurement installed, and an assistant that supports remote MCP connectors, such as Claude, ChatGPT (on plans with connectors or in developer mode), Cursor, VS Code or Codex. For your own agents, the API or BigQuery.",
    },
    {
      question: "What can my agent query, and what can it do?",
      answer:
        "Traffic, sources, campaigns, conversions, funnel and properties such as product, for the period you ask. The MCP server is read-only: your agent queries, it does not change your account or your campaigns.",
    },
    {
      question: "Who sends the alerts, and where do I check them?",
      answer:
        "Your assistant checks Sealmetrics when you ask, or periodically if its environment can schedule tasks with MCP connectors. Sealmetrics does not send automatic alerts today: scheduled checks run in your assistant's environment. You check any figure in the Sealmetrics dashboard.",
    },
    {
      question: "Do I have to remove GA4 or my current analytics?",
      answer: "No. Run Sealmetrics beside it and compare both against the same store total before you change anything.",
      linked: (
        <>
          No. Run Sealmetrics beside it and <Link href="/vs-ga4/">compare both</Link> against the same store total before
          you change anything.
        </>
      ),
    },
    {
      question: "What can I compare with my sales?",
      answer:
        "The revenue and orders Sealmetrics records against those your store or booking engine recorded, for the same period and channel. At Incapto the comparison was made with Shopify's Online Store channel, with the exclusions stated in the case. The gap that remains is shown as it is.",
    },
    {
      question: "Where is the data, and what do you store?",
      answer:
        "Analytics data is hosted and processed only in the EU. We store nothing on the device. The IP is used on receipt to filter automated traffic and apply exclusions; it is not stored in the analytics database or sent to processing queues. Data is pseudonymized and reports are always aggregated. Designed to comply with the GDPR (self-assessed, not certified).",
    },
  ],
  es: [
    {
      question: "¿Qué incluye el millón gratis?",
      answer:
        "El primer millón de eventos, en total durante la vida de la cuenta: no es mensual y no caduca. No necesitas tarjeta de crédito para abrir la cuenta. Un evento es una interacción registrada en tu web: una página vista, un clic en algo que midas, un añadir al carrito, una compra. Una visita genera varios. El cupo se cuenta en eventos humanos.",
      open: true,
    },
    { question: "¿Qué pasa cuando se acaba el millón?", answer: "La medición se pausa hasta que eliges un plan. No se cobra nada si no lo eliges." },
    {
      question: "¿Qué necesito para conectar un asistente?",
      answer:
        "Una cuenta de Sealmetrics con la medición instalada y un asistente que admita conectores MCP remotos, como Claude, ChatGPT (en planes con conectores o en modo desarrollador), Cursor, VS Code o Codex. Para tus propios agentes, la API o BigQuery.",
    },
    {
      question: "¿Qué puede consultar mi agente y qué puede hacer?",
      answer:
        "Tráfico, fuentes, campañas, conversiones, embudo y propiedades como el producto, en el periodo que pidas. El servidor MCP es de solo lectura: tu agente consulta, no modifica tu cuenta ni tus campañas.",
    },
    {
      question: "¿Quién envía los avisos y dónde los compruebo?",
      answer:
        "Tu asistente consulta Sealmetrics cuando se lo pides o, si su entorno puede programar tareas con conectores MCP, de forma periódica. Sealmetrics no envía alertas automáticas hoy: las comprobaciones programadas se ejecutan en el entorno de tu asistente. Cualquier cifra la compruebas en el panel de Sealmetrics.",
    },
    {
      question: "¿Tengo que quitar GA4 o mi analítica actual?",
      answer: "No. Instala Sealmetrics en paralelo y compara las dos con el mismo total de tu tienda antes de cambiar nada.",
      linked: (
        <>
          No. Instala Sealmetrics en paralelo y <Link href="/es/vs-ga4/">compara las dos</Link> con el mismo total de tu
          tienda antes de cambiar nada.
        </>
      ),
    },
    {
      question: "¿Qué puedo comparar con mis ventas?",
      answer:
        "Los ingresos y pedidos que registra Sealmetrics frente a los que registró tu tienda o tu motor de reservas, en el mismo periodo y canal. En Incapto se comparó con el canal Online Store de Shopify, con las exclusiones que indica el caso. La diferencia que queda se muestra tal cual.",
    },
    {
      question: "¿Dónde están los datos y qué guardáis?",
      answer:
        "Los datos de analítica se alojan y procesan solo en la UE. No guardamos nada en el dispositivo. La IP se usa al recibir la petición para filtrar tráfico automatizado y aplicar exclusiones; no se guarda en la base de analítica ni se envía a las colas de procesamiento. Los datos están seudonimizados y los informes son siempre agregados. Diseñado para cumplir el RGPD (autoevaluación, no certificación).",
    },
  ],
};
