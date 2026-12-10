import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { getAlternates } from "@/lib/i18n/navigation";
import { LogosStripEs } from "@/components/sections/v3/HomeV3Es";
import { FaqAccordionV3 } from "@/components/sections/v3/FaqAccordionV3";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Análisis de brechas RGPD para la analítica web",
  description:
    "Análisis de brechas de la analítica web bajo RGPD, ePrivacy, AEPD y PECR — dónde fallan los stacks habituales y cómo cerrar cada brecha.",
  openGraph: {
    title: "Análisis de brechas regulatorias para la analítica web — RGPD, ePrivacy, AEPD",
    description:
      "Mapea tu stack de analítica contra cada requisito que debe cumplir, encuentra las brechas y ve cómo las aborda una arquitectura cookieless.",
    type: "website",
    images: [ogImage("/es/reg-gap-analysis/")],
    url: "https://sealmetrics.com/es/reg-gap-analysis/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Análisis de brechas RGPD para la analítica web",
    description: "Dónde tu stack de analítica se sale del cumplimiento — requisito a requisito.",
    images: [ogImage("/es/reg-gap-analysis/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/reg-gap-analysis/",
    languages: getAlternates("/reg-gap-analysis"),
  },
  keywords: [
    "análisis de brechas analítica",
    "auditoría de cumplimiento analítica",
    "análisis de brechas rgpd",
    "cumplimiento eprivacy analítica",
    "aepd analítica",
    "exención pecr analítica",
    "analítica conforme rgpd",
    "evaluación protección de datos analítica",
  ],
};

const requirements = [
  {
    reg: "ePrivacy · Art. 5(3)",
    title: "Consentimiento para el almacenamiento en el dispositivo",
    demand: "Cualquier cookie, entrada de localStorage o fingerprint no esencial necesita consentimiento previo antes de colocarse.",
    gap: "GA4 y Adobe dejan cookies, así que el banner es obligatorio — y en torno a un tercio de los visitantes UE lo rechaza.",
    close: "Sin cookies, sin localStorage — no se almacena nada en el dispositivo. Sin identificador persistente guardado (se vuelve a cifrar cada día). El tracker sí lee propiedades del navegador, así que si hace falta consentimiento depende de tu autoridad y de lo que midas.",
  },
  {
    reg: "RGPD · Art. 6",
    title: "Base jurídica para el dato personal",
    demand: "Tratar una IP o un identificador online necesita una base jurídica válida — consentimiento o un interés legítimo defendible.",
    gap: "Las herramientas basadas en cookies se apoyan en un consentimiento que a menudo se retira, o en un interés legítimo cada vez más cuestionado.",
    close: "Interés legítimo (art. 6(1)(f)) para un identificador de sesión que se vuelve a cifrar cada día en nuestros servidores; es un dato seudonimizado, no anónimo.",
  },
  {
    reg: "RGPD · Art. 5(1)(c)",
    title: "Minimización de datos",
    demand: "Recoger solo el dato necesario para la finalidad — ni uno más.",
    gap: "Los client IDs, los grafos de dispositivo y los perfiles de comportamiento recogen mucho más de lo que la medición requiere.",
    close: "Solo eventos agregados — lo mínimo para contar qué pasó, sin identificador persistente.",
  },
  {
    reg: "RGPD · Capítulo V",
    title: "Transferencias internacionales (Schrems II)",
    demand: "El dato personal no puede transferirse a un tercer país sin protección adecuada.",
    gap: "GA4 y Adobe son encargados de EE. UU.; autoridades UE declararon ilícitos despliegues concretos por las transferencias a EE. UU.",
    close: "Datos de visitantes alojados y procesados en la UE. Sin transferencia de datos de visitantes a EE. UU.",
  },
  {
    reg: "RGPD · Art. 15 y 17",
    title: "Derechos del interesado (acceso, supresión)",
    demand: "Las personas pueden solicitar acceso a su dato personal y su supresión.",
    gap: "El dato analítico por usuario crea una obligación permanente de localizarlo, comunicarlo y borrarlo a petición.",
    close: "No se guarda ningún identificador persistente: el hash del dispositivo que calcula el navegador se vuelve a cifrar en nuestros servidores con una clave diaria que después se destruye, así que, pasado ese día, no hay nada que asociar a una solicitud.",
  },
  {
    reg: "AEPD · guía de cookies",
    title: "UX de consentimiento válido (España)",
    demand: "Rechazar debe ser tan fácil como aceptar, sin muros de cookies y con opciones granulares y desagregadas.",
    gap: "Los banners con dark patterns que empujan a aceptar son una fuente frecuente de reclamaciones y sanciones de la AEPD.",
    close: "Sealmetrics no instala cookies, así que no añade ninguna categoría a tu banner. Si necesitas banner o no depende de tus otras herramientas y de tu autoridad.",
  },
  {
    reg: "RGPD · Art. 28",
    title: "Términos de encargado y DPA",
    demand: "Debe existir un contrato de encargo de tratamiento con cada encargado que trate dato personal.",
    gap: "Analítica, gestor de etiquetas y CMP forman un mosaico de encargados, cada uno con su DPA firmado.",
    close: "Un solo encargado UE, un DPA incluido de serie — una superficie de encargados sensiblemente menor que gobernar.",
  },
  {
    reg: "Reino Unido · PECR / DUAA 2025",
    title: "Exención de consentimiento para analítica",
    demand: "La analítica solo puede funcionar sin consentimiento en Reino Unido si cumple los criterios de la exención DUAA 2025 / PECR.",
    gap: "La analítica basada en cookies, entre sitios o con dato personal no cumple los criterios de la exención.",
    close: "Cookieless, first-party, agregado y sin identificador persistente. Nuestro autoinforme PECR explica cómo se lee frente a los criterios (no es una certificación).",
  },
];

const scoreQuestions = [
  "¿Tu analítica deja alguna cookie o almacena algo en el dispositivo del visitante?",
  "¿Tu analítica reutiliza identificadores entre sitios o para publicidad?",
  "¿Tu herramienta trata direcciones IP o identificadores persistentes?",
  "¿Tu dato analítico se trata en EE. UU., o por una empresa con sede en EE. UU.?",
  "¿Sería difícil atender una solicitud de supresión del dato analítico?",
  "¿Le costaría a tu DPO nombrar a todos los encargados que tocan tus datos de analítica?",
];

const faqs = [
  {
    q: "¿Qué es un análisis de brechas regulatorias para la analítica web?",
    a: "Un análisis de brechas es una auditoría estructurada que mapea tu configuración de analítica actual contra cada requisito legal que debe cumplir —bajo RGPD, la Directiva ePrivacy, la guía nacional como la de la AEPD en España, y el régimen PECR/DUAA del Reino Unido— e identifica cada punto donde la configuración se queda corta. Para la analítica en concreto, las brechas recurrentes son: cookies que activan el consentimiento bajo ePrivacy, dato personal (IP, identificadores) que necesita base jurídica bajo RGPD, transferencias a EE. UU. que plantean problemas de Schrems II, y una UX de banner que los reguladores sancionan. El resultado es una lista de brechas y el cambio que cierra cada una.",
  },
  {
    q: "¿Qué regulaciones debe cubrir una auditoría de cumplimiento de analítica?",
    a: "Como mínimo: la Directiva ePrivacy (artículo 5(3), el disparador de consentimiento para el almacenamiento en el dispositivo); el RGPD (base jurídica, minimización de datos, transferencias internacionales y derechos del interesado); la guía de la autoridad de control donde operes —para España, la guía de cookies de la AEPD—; y, para tráfico del Reino Unido, PECR modificada por la Data (Use and Access) Act 2025. La analítica basada en cookies suele tener que superar todas; la analítica cookieless y first-party sin identificador persistente tiene menos que superar, aunque si necesita consentimiento sigue dependiendo de la autoridad y de lo que mida.",
  },
  {
    q: "¿GA4 pasa un análisis de brechas RGPD y ePrivacy?",
    a: "No sin un banner de consentimiento. GA4 deja cookies (activando el artículo 5(3) de ePrivacy) y trata dato personal como la localización por IP y un client ID (activando el RGPD), y Google es una empresa de EE. UU., lo que planteó preguntas de transferencia Schrems II que llevaron a varias autoridades UE a declarar ilícitos despliegues concretos de GA en 2022. Google añadió después opciones de dato en la UE y Consent Mode, pero la arquitectura sigue siendo basada en cookies y dependiente del consentimiento — así que en un análisis de brechas UE muestra brechas abiertas en almacenamiento en el dispositivo, base jurídica y transferencias.",
  },
  {
    q: "¿Cómo aborda Sealmetrics las brechas de cumplimiento habituales de la analítica?",
    a: "Por cómo está construido. Sealmetrics es cookieless y no almacena nada en el dispositivo, no guarda ningún identificador persistente (el hash del dispositivo se vuelve a cifrar cada día en nuestros servidores con una clave que después se destruye; es un dato seudonimizado, no anónimo), informa solo con eventos agregados y aloja y procesa los datos de visitantes en la UE. Se incluye un DPA, y la atribución es a último clic. Si hace falta consentimiento depende de tu autoridad y de lo que midas; ver /es/gdpr-analytics. Sealmetrics no reclama certificación ISO 27001 ni SOC 2, y su posición sobre el RGPD es una autoevaluación, no una certificación.",
  },
  {
    q: "¿Puede la analítica funcionar sin banner tras un análisis de brechas?",
    a: "A veces, y depende de la autoridad. Varios reguladores eximen la medición de audiencia con condiciones: no guardar nada en el dispositivo del visitante, usar lo que se lee solo para las estadísticas de audiencia de la propia web, sin identificador persistente, con resultados agregados y con una base jurídica como el interés legítimo para cualquier identificador seudonimizado. La CNIL francesa mantiene esa exención y la DUAA 2025 del Reino Unido introdujo otra bajo PECR, mientras que la DSK alemana no la extiende a la medición de audiencia. Un análisis de brechas muestra si una herramienta cumple esas condiciones; si tu despliegue puede prescindir del banner lo concluye tu DPO.",
  },
];

export default function RegGapAnalysisEsPage() {
  return (
    <V5Page>
      <Breadcrumbs width={1280} items={[{ label: "Análisis de brechas regulatorias" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Análisis de brechas regulatorias", url: "/es/reg-gap-analysis" }])} />
      <JsonLd data={faqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })), "/es/reg-gap-analysis")} />

      {/* HERO */}
      <section className="bg-paper border-b border-line-light">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] pt-20 pb-20 md:pt-28 pb-20">
          <div className="max-w-mid">
            <span className="eyebrow mb-6 block">Análisis de brechas regulatorias</span>
            <h1
              className="font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              style={{ fontSize: "var(--text-close)" }}
            >
              Encuentra dónde tu analítica{" "}
              <em className="italic-accent">
                se sale del cumplimiento.
              </em>
            </h1>
            <p className="mt-8 text-lede leading-[1.6] text-muted-light max-w-[68ch]">
              «Conforme con el RGPD» es una afirmación, no una auditoría. Un análisis de brechas mapea tu
              stack de analítica contra cada requisito que realmente debe cumplir —ePrivacy, RGPD, la AEPD
              española, PECR del Reino Unido— y muestra exactamente dónde se queda corto. Abajo está el
              marco, requisito a requisito, y cómo aborda cada brecha una arquitectura cookieless.
            </p>
            <div data-md="skip" className="mt-10 flex flex-col sm:flex-row gap-3 flex-wrap">
              <Link
                href="/es/audit"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
              >
                Consigue una auditoría gratis →
              </Link>
              <Link
                href="/es/demo"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-line-light-2 px-6 text-small font-medium text-ink no-underline transition hover:bg-paper-white"
              >
                Reserva una demo
              </Link>
            </div>
            <p className="font-mono text-label text-muted-light uppercase tracking-[0.12em] mt-8">
              RGPD · ePrivacy · AEPD · PECR (Reino Unido)
            </p>
          </div>
        </div>
      </section>

      <TldrBlock
        label="En breve"
        answer={
          <>
            Un análisis de brechas regulatorias mapea la analítica contra <strong>ePrivacy</strong>,{" "}
            <strong>RGPD</strong>, <strong>AEPD</strong> y <strong>PECR</strong> para encontrar dónde se
            queda corta. Las herramientas basadas en cookies abren brechas en almacenamiento en el
            dispositivo, base jurídica, transferencias y derechos del interesado. Una arquitectura{" "}
            <strong>cookieless, sin identificador persistente y con los datos de visitantes alojados en la UE</strong> las reduce, y tu DPO valora lo que queda.
          </>
        }
        bullets={[
          <>Las brechas recurrentes: cookies (ePrivacy), dato personal (RGPD), transferencias a EE. UU. (Schrems II), UX de banner (AEPD).</>,
          <>Cookieless + sin identificador persistente + datos de visitantes alojados en la UE reduce la mayoría; si aún hace falta consentimiento depende de tu autoridad.</>,
          <>Lee el razonamiento legal en nuestro <Link href="/es/blog/gdpr-eprivacy-analytics-legal-assessment" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">análisis legal de RGPD y ePrivacy</Link>.</>,
        ]}
      />

      <LogosStripEs />

      {/* MATRIZ DE REQUISITOS */}
      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text mb-16">
            <span className="eyebrow mb-5 block">El marco</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Ocho requisitos,{" "}
              <em className="italic-accent">
                una auditoría honesta.
              </em>
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Para cada requisito: qué exige la ley, dónde abre una brecha un stack típico de GA4 o Adobe, y
              cómo la aborda Sealmetrics. Es la capa de cumplimiento detrás del{" "}
              <Link href="/es/glossary/gdpr-analytics-compliance" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                cumplimiento del RGPD en analítica
              </Link>
              .
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {requirements.map((r) => (
              <div key={r.title} className="rounded-card border border-line-light bg-paper p-7">
                <span className="font-mono text-label uppercase tracking-[0.14em] font-semibold text-brand">
                  {r.reg}
                </span>
                <h3 className="mt-3 text-lede font-semibold text-ink leading-[1.2]">{r.title}</h3>
                <p className="mt-3 text-small leading-[1.6] text-muted-light">{r.demand}</p>
                <div className="mt-5 pt-5 border-t border-line-light space-y-3">
                  <div className="flex gap-3 text-small leading-[1.5]">
                    <span className="font-mono text-label uppercase tracking-[0.1em] font-semibold text-negative-light pt-0.5 w-[62px] shrink-0">
                      Brecha
                    </span>
                    <span className="text-muted-light">{r.gap}</span>
                  </div>
                  <div className="flex gap-3 text-small leading-[1.5]">
                    <span className="font-mono text-label uppercase tracking-[0.1em] font-semibold text-brand pt-0.5 w-[62px] shrink-0">
                      Sealmetrics
                    </span>
                    <span className="text-ink font-medium">{r.close}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTOEVALUACIÓN */}
      <section className="border-t border-line-light bg-paper py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] grid md:grid-cols-[1fr_1.1fr] gap-16 items-start">
          <div>
            <span className="eyebrow mb-5 block">Puntúa tu stack</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Una autoevaluación de dos minutos.
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Responde estas seis preguntas sobre tu analítica actual. Cada <strong>«sí»</strong> es una
              brecha abierta contra uno de los requisitos de arriba.
            </p>
            <div className="mt-8 rounded-card border border-line-light-2 bg-paper-white p-6">
              <p className="text-small leading-[1.6] text-muted-light">
                <strong className="text-ink">0 brechas</strong> — ninguna de estas seis brechas habituales está abierta en tu medición.{" "}
                <br />
                <strong className="text-ink">1–2 brechas</strong> — riesgo de configuración; conviene una
                revisión formal. <br />
                <strong className="text-ink">3+ brechas</strong> — tu analítica depende de cookies y de
                encargados que no controlas del todo. Revísala con tu DPO antes de la próxima auditoría.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/es/audit"
                className="inline-flex h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-pill bg-acid px-6 text-small font-medium text-black no-underline shadow-acid transition hover:-translate-y-px"
              >
                Consigue una auditoría gratis →
              </Link>
            </div>
          </div>
          <ol className="space-y-4">
            {scoreQuestions.map((q, i) => (
              <li key={q} className="flex gap-4 rounded-card border border-line-light bg-paper-white p-5">
                <span className="font-mono text-small font-semibold text-brand pt-0.5 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-small leading-[1.5] text-ink">{q}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONTEXTO / ENLACES */}
      <section className="border-t border-line-light bg-paper-white py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <div className="max-w-text">
            <span className="eyebrow mb-5 block">Del análisis a la evidencia</span>
            <h2
              className="font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-h1)" }}
            >
              Un análisis de brechas solo sirve si puedes probar el cierre.
            </h2>
            <p className="mt-6 text-body leading-[1.6] text-muted-light">
              Cerrar una brecha sobre el papel es una cosa; producir la documentación que un DPO o un
              regulador aceptará es otra. Nosotros publicamos la evidencia: la postura de{" "}
              <Link href="/es/security" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                seguridad y cumplimiento
              </Link>{" "}
              (alojamiento en la UE, Schrems II, el Security Overview publicado), el razonamiento en el{" "}
              <Link href="/es/blog/gdpr-analytics-without-consent" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                análisis de cuándo hace falta banner
              </Link>
              , y la comparativa frente a{" "}
              <Link href="/es/vs/matomo" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                Matomo
              </Link>{" "}
              y las{" "}
              <Link href="/es/alternatives/google-analytics" className="text-brand no-underline border-b border-line-light-2 hover:border-acid-ink">
                alternativas a Google Analytics
              </Link>{" "}
              — con lo que cada una deja abierto.
            </p>
          </div>
        </div>
      </section>

      <FaqAccordionV3
        locale="es"
        items={faqs}
        titleEs={
          <>
            Las <em>preguntas</em> que plantea una revisión de cumplimiento.
          </>
        }
        ledeEs="Respuestas honestas sobre el análisis de brechas de analítica, qué regulaciones cubrir y cuándo puede funcionar la analítica sin banner de consentimiento."
      />

      <FinalCtaSharedV3
        locale="es"
        titleEn={
          <>
            Stop assuming compliance.{" "}
            <em className="italic-accent">
              Analyse the gaps.
            </em>
          </>
        }
        titleEs={
          <>
            Deja de asumir que cumples.{" "}
            <em className="italic-accent">
              Analiza las brechas.
            </em>
          </>
        }
        ledeEn="Run Sealmetrics alongside your current analytics for 30 days. Compare the two side by side and see what each one records."
        ledeEs="Corre Sealmetrics junto a tu analítica actual durante 30 días. Compáralas en paralelo y mira qué registra cada una. Si la brecha no es real, no nos debes nada."
        primaryTextEn="Get a free audit →"
        primaryTextEs="Consigue una auditoría gratis →"
      />
    </V5Page>
  );
}
