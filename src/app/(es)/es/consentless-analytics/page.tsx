import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { TldrBlock } from "@/components/ui/TldrBlock";
import {
  articleSchema,
  breadcrumbSchema,
  speakableWebPageSchema,
} from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const PILLAR_DATE_PUBLISHED = "2026-05-29";
const PILLAR_DATE_MODIFIED = "2026-05-29";

export const metadata: Metadata = {
  title: "Analítica sin cookies y consentimiento: qué dice la norma",
  description:
    "Cuándo necesita consentimiento la analítica web según el RGPD y ePrivacy: las condiciones de la CNIL para medir audiencia, fuentes oficiales y límites.",
  openGraph: {
    title: "Analítica sin cookies y consentimiento: qué dice la norma",
    description:
      "Qué dicen el RGPD y ePrivacy sobre el consentimiento en la analítica web: las condiciones que fijan las autoridades, las fuentes oficiales y los límites.",
    type: "article",
    images: [ogImage("/es/consentless-analytics/")],
    locale: "es_ES",
    url: "https://sealmetrics.com/es/consentless-analytics/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Analítica sin cookies y consentimiento: qué dice la norma",
    description: "Qué dicen el RGPD y ePrivacy sobre el consentimiento en la analítica web: las condiciones que fijan las autoridades, las fuentes oficiales y los límites.",
    images: [ogImage("/es/consentless-analytics/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/consentless-analytics/",
    languages: getAlternatesEs("/consentless-analytics"),
  },
};

const faqs = [
  {
    q: "¿Necesita consentimiento la analítica sin cookies según el RGPD y ePrivacy?",
    a: "Depende del tratamiento real y de las normas aplicables. Revisa si se tratan datos personales, si se almacena o se lee información del dispositivo y si aplica una exención. La CNIL describe una exención condicionada para la medición de audiencia. Las demás fuentes oficiales enlazadas abajo deben leerse en sus propios términos: no establecen una exención uniforme ni certifican ningún producto. En Alemania, la DSK no extiende la exención a la medición de audiencia.",
  },
  {
    q: "¿Qué cambiaría el Digital Omnibus UE?",
    a: "Todavía nada: es una propuesta de la Comisión (COM(2025) 837, de 19 de noviembre de 2025), en procedimiento legislativo ordinario, con enmiendas sustantivas probables y adopción realista en 2027–2028. Tal como está redactada trasladaría las reglas sobre el equipo terminal al RGPD mediante un nuevo artículo 88a y eximiría de consentimiento la medición de audiencia agregada, first-party y de uso propio del responsable. Antes de cambiar una decisión de cumplimiento, comprueba el procedimiento legislativo y el texto final: una propuesta no demuestra que un despliegue concreto encaje en una exención.",
  },
  {
    q: "¿Sigo necesitando un banner por otras razones?",
    a: "Posiblemente — para pixels de Google Ads, Meta, herramientas A/B o cualquier script third-party que sí instale cookies. Si Sealmetrics necesita consentimiento depende de tu autoridad y de lo que midas; ver /es/gdpr-analytics.",
  },
  {
    q: "¿En qué se diferencia de herramientas «consent-light» o «privacy-friendly»?",
    a: "La mayoría de herramientas lightweight todavía instalan una cookie first-party o un ID de visitante aleatorio, así que no son realmente sin cookies. Las etiquetas de producto no bastan para comparar despliegues: revisa identificadores, finalidades, combinación de datos y capacidades de reporting frente a los requisitos aplicables. Sealmetrics se centra en la medición agregada; revisa su documentación actual y tu configuración antes de decidir si hace falta consentimiento.",
  },
  {
    q: "¿Y Schrems II y las transferencias a EE.UU.?",
    a: "Los datos de visitantes se alojan y procesan en la UE, en Dublín (Irlanda). Revisa la ubicación del alojamiento, los subencargados, el acceso remoto y los flujos reales de datos en la DPA vigente: Resend (EE. UU., emails de servicio a usuarios de la cuenta, con SCC y DPF) es el único subencargado fuera de la UE y no trata datos de visitantes. Una dirección de alojamiento en la UE no resuelve por sí sola todas las preguntas de transferencia.",
  },
  {
    q: "¿Cambia la base legal si añado CRM o marketing tools después?",
    a: "Revisa el conjunto cada vez que cambien las herramientas, las finalidades o los flujos de datos. Vincular la analítica con datos del CRM o añadir etiquetas publicitarias puede cambiar el tratamiento que hay que evaluar. Vuelve a comprobar las condiciones de cualquier exención y los requisitos de consentimiento de cada herramienta.",
  },
];

const authorities = [
  {
    country: "Francia",
    body: "CNIL",
    summary:
      "Revisa la guía de la CNIL sobre medición de audiencia y las condiciones de la exención de consentimiento.",
  },
  {
    country: "Alemania",
    body: "DSK / BfDI",
    summary:
      "Consulta la guía de la DSK para las reglas aplicables al despliegue concreto en Alemania: la DSK no extiende la exención del §25(2) TDDDG a la medición de audiencia.",
  },
  {
    country: "España",
    body: "AEPD",
    summary:
      "Revisa la guía de cookies de la AEPD y evalúa la finalidad y la configuración de la medición.",
  },
  {
    country: "Italia",
    body: "Garante",
    summary:
      "Consulta la guía del Garante sobre cookies y otras tecnologías de seguimiento.",
  },
  {
    country: "Reino Unido",
    body: "ICO (PECR)",
    summary:
      "La Sección 99 de la Data (Use and Access) Act 2025 modifica la Regulación 6 de PECR para permitir almacenar o acceder a información en el dispositivo del usuario sin consentimiento cuando la única finalidad es compilar estadísticas. En vigor desde el 5 de febrero de 2026.",
  },
  {
    country: "Países Bajos",
    body: "Autoriteit Persoonsgegevens",
    summary:
      "Consulta la guía de la autoridad neerlandesa sobre cookies y analítica antes de evaluar una exención.",
  },
];

export default function ConsentlessAnalyticsPillarEs() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Analítica sin cookies y consentimiento" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Analítica sin cookies y consentimiento", url: "/es/consentless-analytics" }])} />
      <JsonLd
        data={speakableWebPageSchema({
          url: "/es/consentless-analytics",
          name: "Analítica sin cookies y consentimiento — qué dice la norma",
        })}
      />
      <JsonLd
        data={articleSchema({
          headline: "Analítica sin cookies y consentimiento — qué exigen el RGPD y ePrivacy",
          description:
            "Qué exigen el RGPD y ePrivacy a la analítica web. Las condiciones que evaluar, las fuentes oficiales y la documentación de cumplimiento.",
          datePublished: PILLAR_DATE_PUBLISHED,
          dateModified: PILLAR_DATE_MODIFIED,
          url: "/es/consentless-analytics",
          category: "Privacy",
          author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />

      <section className="relative overflow-hidden bg-paper pt-28 md:pt-32 pb-12">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>
            Pillar — Analítica sin cookies y consentimiento
          </span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "24ch" }}>
            Analítica sin cookies y consentimiento.{" "}
            <em className="italic-accent">
              Lo que de verdad exigen las normas.
            </em>
          </h1>
          <p className="text-muted-light mt-8 mx-auto max-w-[64ch] leading-[1.55]" style={{ fontSize: "clamp(17px, 1.4vw, 20px)" }}>
            Los requisitos de consentimiento dependen del tratamiento y de
            las normas aplicables. Revisa la configuración técnica junto a
            la guía oficial para entender cuándo la medición puede
            funcionar sin diálogo de consentimiento y qué condiciones
            siguen aplicando.
          </p>
        </div>
      </section>

      <TldrBlock
        answer={
          <>
            Analítica sin cookies y analítica exenta de consentimiento
            describen cosas distintas. Algunas configuraciones pueden
            acogerse a una exención según su finalidad y funcionamiento;
            quitar las cookies no basta para saber si un despliegue
            necesita consentimiento. Sealmetrics no guarda nada en el
            dispositivo ni guarda ningún identificador persistente: el
            hash del dispositivo que calcula el navegador se vuelve a
            cifrar en nuestros servidores con una clave diaria que
            después se destruye, así que no se pueden enlazar visitas de
            días distintos. Los informes son siempre agregados; el
            dato está seudonimizado, no es anónimo. Revisa la implantación real, los flujos
            de datos y los criterios de tu autoridad (en Alemania, la DSK
            no extiende la exención a la medición de audiencia) en vez de
            tratar una etiqueta de producto como garantía de cumplimiento.
          </>
        }
        bullets={[
          <><strong>Art. 6 RGPD</strong> — el identificador de sesión es un seudónimo y necesita base jurídica, como el interés legítimo.</>,
          <><strong>Art. 5(3) ePrivacy</strong> — revisa el almacenamiento y el acceso al dispositivo y las condiciones de la exención aplicable.</>,
          <><strong>Guía local</strong> — cada país necesita su revisión; las exenciones no son idénticas entre países.</>,
          <><strong>Flujos de datos</strong> — los datos de visitantes se alojan y procesan en la UE (Dublín); revisa alojamiento, subencargados y accesos al evaluar las transferencias.</>,
        ]}
      />

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8">
          <h2 className="h-section">Por qué los banners de cookies dejaron de funcionar</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-muted-light">
            Los banners de consentimiento nunca fueron una estrategia de
            medición — fueron un instrumento de compliance pegado encima
            de una estrategia de medición que asumía que todos decían
            que sí. Tres cosas rompieron esa asunción, y una regulación
            de 2026 la rompió aún más.
          </p>

          <div className="mt-10 space-y-8">
            <div>
              <h3 className="text-[18px] font-semibold text-ink mb-2">Las tasas de rechazo superaron la línea de break-even</h3>
              <p className="text-[16px] leading-[1.7] text-muted-light">
                Cuando el visitante europeo medio decía sí el 80% del
                tiempo, la analítica de cookies absorbía la pérdida del
                20%. Hoy la media de marcas consumer está entre 40% y
                60% de rechazo. Las decisiones sobre el 40% restante
                son decisiones sobre una muestra auto-seleccionada —
                típicamente mayor, menos móvil, menos consciente de
                privacidad. El sesgo es silencioso y estructural.
              </p>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-ink mb-2">El enforcement de dark-patterns cerró el agujero</h3>
              <p className="text-[16px] leading-[1.7] text-muted-light">
                La CNIL multó a Google y Amazon por diseño asimétrico
                de banner en 2023. El Garante italiano siguió, y los
                reguladores nacionales de la UE tratan ya un botón de
                «rechazar» escondido como infracción por sí misma: debe
                ser tan prominente como «aceptar», sin casillas
                pre-marcadas, sin copy manipulador. La ventana breve en
                la que el diseño inteligente de banner elevaba las tasas
                de aceptación está cerrada.
              </p>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-ink mb-2">Mide el efecto de tu interfaz de consentimiento</h3>
              <p className="text-[16px] leading-[1.7] text-muted-light">
                Comprueba cómo afecta tu interfaz de consentimiento a la
                interacción en tu propia web. Compara la interacción con la
                página y las elecciones de consentimiento con un método de
                medición que respete esas elecciones. No des por buena una
                tasa de abandono universal ni atribuyas al banner cada
                visita perdida.
              </p>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-ink mb-2">El Digital Omnibus redibujaría la línea</h3>
              <p className="text-[16px] leading-[1.7] text-muted-light">
                La propuesta de la Comisión de noviembre de 2025
                trasladaría las reglas sobre el equipo terminal al RGPD
                y eximiría de consentimiento la medición de audiencia
                agregada y first-party. Sigue siendo una propuesta
                &mdash; adopción realista en 2027&ndash;2028 &mdash;
                pero la dirección es clara. Lee las implicaciones
                prácticas en{" "}
                <Link
                  href="/es/blog/consent-banner-impact-on-analytics"
                  className="text-brand underline decoration-1 underline-offset-2"
                >
                  el impacto del banner sobre tu analítica
                </Link>
                . Efecto neto: el coste legal de correr analítica
                basada en cookies subió; la medición de audiencia sin
                cookies sigue teniendo que cumplir las condiciones de cualquier exención.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8">
          <h2 className="h-section">Tres anclajes regulatorios</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-muted-light">
            Tres anclajes regulatorios deciden si la analítica necesita
            consentimiento. Cada uno tiene condiciones y se evalúa frente
            a la configuración desplegada.
          </p>

          <div className="mt-10 space-y-6">
            <div className="border border-line-light rounded-card p-7 bg-paper-white">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-2">Anclaje 1</h3>
              <h4 className="text-[18px] font-semibold text-ink mb-3">Art. 2 RGPD — ámbito material</h4>
              <p className="text-[16px] leading-[1.7] text-muted-light">
                El RGPD aplica al «tratamiento de datos personales». Dato
                personal es cualquier información que se refiere a una
                persona física identificada o identificable. Si un
                sistema de medición informa solo con conteos agregados —
                nunca un identificador persistente, nunca un
                perfil de comportamiento — sus informes no contienen
                datos personales. Un identificador de sesión
                seudonimizado tratado por el camino sigue siendo dato
                personal y necesita base jurídica, como el interés
                legítimo. Evalúa el dato en cada fase, no solo el informe
                final.
              </p>
            </div>

            <div className="border border-line-light rounded-card p-7 bg-paper-white">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-2">Anclaje 2</h3>
              <h4 className="text-[18px] font-semibold text-ink mb-3">Art. 5(3) ePrivacy — almacenamiento en dispositivo</h4>
              <p className="text-[16px] leading-[1.7] text-muted-light">
                ePrivacy exige consentimiento antes de almacenar o acceder
                a información en el dispositivo del usuario. El ejemplo
                clásico es una cookie, pero leer también cuenta: un tracker
                que no escribe nada y lee propiedades del navegador sigue
                activando el Art. 5(3). Autoridades como la CNIL y la AEPD
                aplican al Art. 5(3) una exención de medición de audiencia
                con condiciones — estadísticas de la propia web, sin
                seguimiento entre webs ni reutilización — y cada una la
                aplica a su manera. Que un despliegue encaje depende de su
                configuración y de lo que mida.
              </p>
            </div>

            <div className="border border-line-light rounded-card p-7 bg-paper-white">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-2">Anclaje 3</h3>
              <h4 className="text-[18px] font-semibold text-ink mb-3">Los criterios de exención de la CNIL</h4>
              <p className="text-[16px] leading-[1.7] text-muted-light">
                La CNIL describe una exención condicionada para la
                medición de audiencia. Su alcance incluye límites de
                finalidad, de combinación de datos y de uso entre sitios,
                junto a otros requisitos. Revisa la{" "}
                <a href="https://www.cnil.fr/fr/node/677" className="text-brand underline">guía completa de la CNIL</a>{" "}
                frente a la configuración desplegada. Una etiqueta de
                producto no basta para dar por cumplida cada condición.
              </p>
            </div>
          </div>

          <p className="mt-10 text-[17px] leading-[1.75] text-muted-light">
            La implementación técnica — recolección first-party server-side sin identificadores persistentes — está documentada en{" "}
            <Link href="/es/cookieless-analytics" className="text-brand underline decoration-1 underline-offset-2">
              analítica sin cookies
            </Link>
            . El diagrama de arquitectura y el detalle del pipeline viven en{" "}
            <Link href="/es/how-it-works" className="text-brand underline decoration-1 underline-offset-2">
              Cómo funciona
            </Link>
            . La misma respuesta para el marketer que tiene que explicarlo a su equipo, con dibujos, está en{" "}
            <Link href="/es/por-que-sin-consentimiento/" className="text-brand underline decoration-1 underline-offset-2">
              cómo aborda Sealmetrics el consentimiento
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
          <h2 className="h-section text-center">Guía de autoridades, por país</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-muted-light text-center max-w-[64ch] mx-auto">
            Las reglas de consentimiento y sus exenciones dependen de la
            jurisdicción y de la configuración desplegada. Las fuentes
            oficiales siguientes son un punto de partida para la
            revisión; no avalan ningún producto.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {authorities.map((a) => (
              <div key={a.country} className="border border-line-light rounded-card p-6 bg-paper-white">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-[16px] font-semibold text-ink">{a.country}</h3>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand">{a.body}</span>
                </div>
                <p className="text-[14px] leading-[1.6] text-muted-light">{a.summary}</p>
              </div>
            ))}
          </div>

          <p className="mt-12 text-[15px] leading-[1.7] text-muted-light text-center max-w-[60ch] mx-auto">
            Las páginas dedicadas por país (
            <code className="font-mono text-[13px] bg-line-light px-1.5 py-0.5 rounded-chip">/es/gdpr-analytics/france</code>,
            <code className="font-mono text-[13px] bg-line-light px-1.5 py-0.5 rounded-chip ml-1">/spain</code>,
            <code className="font-mono text-[13px] bg-line-light px-1.5 py-0.5 rounded-chip ml-1">/germany</code>) son
            parte del roadmap de contenido para Q3 2026.
          </p>
        </div>
      </section>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8">
          <h2 className="h-section">«Sin cookies» vs «consent-light» — la distinción que importa para DPOs</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-muted-light">
            Confusión común: herramientas de analítica ligera que dicen
            «no banner needed» mientras siguen instalando una cookie
            first-party o un ID de visitante aleatorio. Desde la
            perspectiva de integración con CMP la experiencia es
            parecida. Desde la perspectiva regulatoria, no son la misma
            categoría.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-line-light rounded-card p-7 bg-paper-white">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--color-negative-light)" }}>Consent-light</h3>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-ink list-none pl-0">
                {[
                  "Instala una cookie first-party o ID de visitante (a menudo aleatorio).",
                  "Se justifica bajo «interés legítimo» — postura que varias autoridades han rechazado para tracking entre sesiones.",
                  "Almacena el identificador en el dispositivo → el Art. 5(3) ePrivacy se sigue disparando.",
                  "El argumento depende de una interpretación banner-free que las autoridades pueden cuestionar caso por caso.",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span style={{ color: "var(--color-negative-light)" }} aria-hidden>—</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-line-light rounded-card p-7 bg-paper-white">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand mb-3">Sin cookies (Sealmetrics)</h3>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-ink list-none pl-0">
                {[
                  "No instala cookie, no escribe localStorage, no hay ID de visitante persistente.",
                  "Lee propiedades estándar del navegador para un identificador de sesión, así que el Art. 5(3) ePrivacy sigue activándose.",
                  "Revisa las fases de recogida y tratamiento: el identificador de sesión es un dato seudonimizado, no anónimo.",
                  "Revisa la configuración desplegada frente a la guía local aplicable y las condiciones de la exención.",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span className="text-brand" aria-hidden>—</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-10 text-[15px] leading-[1.7] text-muted-light">
            Para un DPO que evalúa el riesgo de un proveedor, la pregunta
            práctica es qué guarda la herramienta en el dispositivo, qué
            lee de él y en qué condiciones de exención se apoya. No
            escribir nada en el dispositivo acota esa pregunta; no la
            elimina.
          </p>
        </div>
      </section>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8">
          <h2 className="h-section">Qué viene con la plataforma</h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-muted-light">
            La siguiente documentación sirve para una revisión de
            proveedor:
          </p>

          <div className="mt-10 space-y-5">
            {[
              { name: "DPA", detail: "Data Processing Agreement bajo el Art. 28 RGPD, firmado por Sealmetrics S.L. como encargado. Pre-rellenado, listo para contraseñar." },
              { name: "Security Overview", detail: "Publicado: minimización de datos, cifrado, aislamiento, conservación y control de accesos. DPA y Security Overview publicados; más documentación a petición." },
              { name: "Lista de sub-procesadores", detail: "La lista de referencia es el Anexo 3 de la DPA. Los datos de visitantes no salen de la UE; Resend (EE. UU., emails de cuenta, con SCC y DPF) es el único subencargado fuera de la UE." },
              { name: "Hosting y residencia", detail: "Datos de visitantes alojados y procesados en la UE, en Dublín (Irlanda). Revisa la documentación vigente de alojamiento y subencargados, con jurisdicciones y accesos, al evaluar la residencia de datos y las transferencias." },
              { name: "Retención", detail: "Fija e idéntica para todos los planes, aplicada por TTL automático de base de datos: log técnico a nivel de evento 1 día, agregados horarios 90 días, agregados diarios y conversiones 24 meses. No se almacenan datos crudos a nivel individual más allá de la ventana de agregación al milisegundo." },
            ].map((row) => (
              <div key={row.name} className="flex gap-5 pb-5 border-b border-line-light last:border-0">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand whitespace-nowrap pt-1 min-w-[120px]">{row.name}</span>
                <p className="text-[15px] leading-[1.7] text-ink">{row.detail}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-[15px] leading-[1.7] text-muted-light">
            La documentación completa de seguridad y arquitectura vive en{" "}
            <Link href="/es/security" className="text-brand underline decoration-1 underline-offset-2">Seguridad</Link>
            . Actualmente no estamos certificados en ISO 27001 ni SOC 2
            — el roadmap y los controles que ya operamos están
            documentados completos.
          </p>
        </div>
      </section>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <h2 className="h-section text-center">Lectura relacionada</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
            <Link
              href="/es/blog/gdpr-analytics-without-consent"
              className="group block border border-line-light rounded-card p-7 bg-paper-white no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">RGPD</span>
              <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.01em] text-ink leading-[1.3] group-hover:text-acid-ink transition-colors">Analítica RGPD y consentimiento</h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-muted-light">
                El razonamiento completo Art. 6 / Art. 5(3) con ejemplos de la CNIL, DSK y AEPD.
              </p>
              <span className="inline-flex items-center gap-1.5 mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-brand">Leer →</span>
            </Link>

            <Link
              href="/es/blog/consent-banner-impact-on-analytics"
              className="group block border border-line-light rounded-card p-7 bg-paper-white no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Pérdida de medición</span>
              <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.01em] text-ink leading-[1.3] group-hover:text-acid-ink transition-colors">Lo que los banners de consentimiento le cuestan a tu dato</h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-muted-light">
                Tasas de rechazo por industria y el coste de las decisiones sobre la muestra superviviente.
              </p>
              <span className="inline-flex items-center gap-1.5 mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-brand">Leer →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-paper-white border-t border-line-light">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8">
          <h2 className="h-section text-center">Preguntas frecuentes de DPOs</h2>
          <dl className="mt-12 divide-y divide-line-light border-y border-line-light">
            {faqs.map((f) => (
              <div key={f.q} className="py-7">
                <dt className="text-[17px] font-semibold text-ink mb-3">{f.q}</dt>
                <dd data-speakable className="faq-answer text-[15.5px] leading-[1.7] text-muted-light max-w-[68ch]">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="es"
        titleEn={<>One <em className="italic-accent">compliance review</em>, with the documents on the table.</>}
        titleEs={<>Una <em className="italic-accent">revisión legal</em>, con los documentos sobre la mesa.</>}
        ledeEn="Book a 30-minute walkthrough with the founder. Bring your DPO."
        ledeEs="Reserva 30 min con el founder. Trae a tu DPO. Resolvemos las preguntas de arquitectura y repasamos contigo el DPA y el Security Overview en la llamada."
      />
    </V5Page>
  );
}
