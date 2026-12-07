import type { Metadata } from "next";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import Link from "next/link";
import { getAlternates } from "@/lib/i18n/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/ui/FaqSection";
import { articleSchema, breadcrumbSchema, faqPageSchema, speakableWebPageSchema } from "@/lib/schema";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

const SLUG = "consentless-analytics-for-dtc";
const URL = `/es/blog/${SLUG}`;
const HEADLINE = "Cómo miden las marcas DTC los ingresos de paid media sin cookies";
const DESCRIPTION =
  "Analítica sin cookies para marcas DTC: qué significa \"consentless\", qué no resuelve, cómo convive con los píxeles publicitarios y qué revisa un DPO.";
const SOCIAL =
  "Sin cookies y sin guardar nada en el dispositivo: medición agregada por canal. Qué es y cómo encaja en un stack DTC.";

export const metadata: Metadata = {
  title: "Analítica sin cookies para marcas DTC: guía 2026",
  description: DESCRIPTION,
  openGraph: {
    title: "Analítica sin cookies para marcas DTC: guía 2026",
    description: SOCIAL,
    type: "article",
    images: [ogImage("/blog/consentless-analytics-for-dtc/")],
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Analítica sin cookies para marcas DTC: guía 2026",
    description: SOCIAL,
    images: [ogImage("/blog/consentless-analytics-for-dtc/")],
  },
  alternates: {
    canonical: `https://sealmetrics.com${URL}/`,
    languages: getAlternates(`/blog/${SLUG}`),
  },
};

const FAQ = [
  {
    question: "¿Qué significa \u201canalítica sin consentimiento\u201d?",
    answer:
      "Es una etiqueta del sector (consentless, en inglés) para la medición web diseñada en torno a la exención de medición de audiencia de las normas ePrivacy: no guarda nada en el dispositivo del visitante, no conserva ningún identificador persistente y solo sirve para las estadísticas de audiencia de la propia web. La etiqueta promete más de lo que hay. Autoridades como la CNIL y la AEPD eximen la medición de audiencia solo con condiciones, cada una las aplica a su manera y la exención no se extiende sin más a la atribución de ingresos.",
  },
  {
    question: "¿\u201cSin consentimiento\u201d es lo mismo que sin cookies?",
    answer:
      "No. Sin cookies es un hecho técnico: no se usan cookies. Si hace falta consentimiento es una conclusión jurídica que depende del despliegue: qué se guarda o se lee en el dispositivo, si un identificador perdura y para qué se usan los datos. Sealmetrics es sin cookies: no usa cookies ni localStorage y no guarda nada en el dispositivo. No se guarda ningún identificador persistente: el hash del dispositivo que calcula el navegador se vuelve a cifrar en nuestros servidores con una clave diaria que después se destruye, así que no se pueden enlazar visitas de días distintos. Si eso resuelve la cuestión del consentimiento en tu web lo tiene que valorar tu DPO con los criterios de tu autoridad.",
  },
  {
    question: "¿La analítica sin cookies sigue a visitantes concretos?",
    answer:
      "Sealmetrics informa de forma agregada: por canal, campaña, página de llegada y país. Dentro de una visita, los hits se agrupan con un identificador de sesión calculado a partir de propiedades del navegador, que se vuelve a cifrar en nuestros servidores con una clave diaria que después se destruye; no se pueden enlazar visitas de días distintos, así que no hay perfil por visitante ni reconocimiento del que vuelve. Mientras existe, ese identificador es un dato seudonimizado, no anónimo.",
  },
  {
    question: "¿Por qué importa a las marcas DTC en Europa?",
    answer:
      "Una marca DTC vende directamente al consumidor con paid media como motor, y sus decisiones de presupuesto dependen de atribuir la inversión a ingresos. Quien rechaza el banner desaparece de la analítica que depende del consentimiento, así que las cifras con las que se optimiza salen solo de quienes aceptaron. En la tienda Shopify de Incapto, GA4 situaba las campañas de pago en el 50% del tráfico; Sealmetrics midió el 62%.",
  },
  {
    question: "¿La analítica sin cookies resuelve el RGPD?",
    answer:
      "No. El RGPD regula el tratamiento de datos personales, y un identificador de sesión sin cookies sigue siendo un dato personal seudonimizado mientras existe; Sealmetrics lo trata con base en el interés legítimo. El cumplimiento depende del despliegue —su configuración, sus finalidades y las reglas de tu autoridad— y la atribución con importes es una finalidad distinta que se evalúa por separado. Tu DPO debe revisarlo sobre la implantación concreta; Sealmetrics incluye un DPA en todos los planes.",
  },
  {
    question: "¿Puedo usarla junto a los píxeles publicitarios?",
    answer:
      "Sí. Los píxeles de Meta, TikTok o el remarketing de Google Ads necesitan consentimiento, porque usan datos personales para personalizar anuncios, y siguen bajo tu plataforma de consentimiento. Sealmetrics no envía conversiones a las plataformas publicitarias, así que las pujas siguen apoyándose en esos píxeles y Sealmetrics queda al lado como capa de medición agregada.",
  },
];

const link =
  "text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary";
const h2 = "font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4";

export default function ConsentlessAnalyticsForDtcPageEs() {
  const dates = postDates(SLUG, "es");

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/es/blog" }, { label: "Analítica sin cookies para DTC" }]} locale="es" />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "eCommerce",
          author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/es/blog" }, { name: "Analítica sin cookies para DTC", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".key-takeaways", ".tldr"] })} />

      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              DTC
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
              {HEADLINE}
            </h1>
            <PostByline
              {...dates}
              readTime="7 min de lectura"
              authorName="Rafa Jiménez"
              authorUrl="/es/authors/rafa-jimenez"
              locale="es"
            />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Una marca DTC decide su presupuesto con el rendimiento de sus campañas,
            y ese rendimiento se calcula sobre las conversiones que su analítica
            llega a ver. Si la analítica depende de las cookies, solo ve a quienes
            las aceptaron. Sealmetrics no usa cookies ni guarda nada en el
            dispositivo, y mide de forma agregada.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-paper-white border border-warm-100 rounded-box">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Conclusiones clave</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li>Analítica sin cookies: sin cookies, sin localStorage, sin guardar nada en el dispositivo, sin identificador persistente y sin seguimiento entre webs. &ldquo;Sin consentimiento&rdquo; es una conclusión jurídica que va aparte y depende de tu autoridad y de lo que midas.</li>
              <li>Para una marca DTC, la analítica que depende del consentimiento deja fuera parte del reparto por canal: en la tienda Shopify de Incapto, GA4 no registró el 29% de las visitas.</li>
              <li>Convive con los píxeles publicitarios de Meta y Google Ads, que siguen necesitando consentimiento.</li>
              <li>Los totales se contrastan con el backend: en los 48 días de medición en paralelo de Incapto, Sealmetrics registró el 96% de los pedidos reales y el 97% de la facturación.</li>
              <li>La atribución de ingresos es una finalidad distinta de la medición de audiencia; pide a tu DPO que evalúe el despliegue con el DPA.</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>
              El problema de medición de una marca DTC europea es muy concreto: el
              paid media es el motor de crecimiento, y su ROAS se mide contra las
              conversiones que el sistema observa. Quien rechaza el banner nunca llega
              a ser observable para una analítica con consentimiento, y parte de
              quienes lo aceptan se vuelve a perder por ad-blockers e ITP. La pérdida,
              además, no es pareja: en la{" "}
              <Link href="/es/case-studies/incapto" className={link}>tienda Shopify de Incapto</Link>,
              Sealmetrics registró entre un 37% y un 52% más tráfico de campañas de pago
              que GA4, frente a un 11% más de tráfico directo.
            </p>
            <p>
              &ldquo;Sin consentimiento&rdquo; —consentless, en el sector— es el
              nombre que se suele dar a la solución. No es un término jurídico y
              conviene leerlo como un objetivo de diseño, no como una garantía: una
              arquitectura que no guarda nada en el dispositivo, no conserva
              identificadores persistentes y limita la medición a las estadísticas
              de audiencia de la propia web, que son las condiciones con las que
              autoridades como la CNIL y la AEPD eximen la medición de audiencia.
              Que un despliegue concreto las cumpla depende de la autoridad y de lo
              que se mida; la atribución de ingresos, por ejemplo, es otra
              finalidad. Los criterios de cada autoridad están en la guía de{" "}
              <Link href="/es/consentless-analytics" className={link}>analítica y consentimiento</Link>;
              la arquitectura, en la de{" "}
              <Link href="/es/cookieless-analytics" className={link}>analítica sin cookies</Link>.
            </p>

            <h2 className={h2}>Agregado, no anónimo</h2>
            <p>
              Es el punto que más se malinterpreta en marketing, en las dos
              direcciones. Sealmetrics no construye perfiles de visitantes: no hay
              cookie, ni clave en localStorage, ni identificador que dure de un día
              a otro. Dentro de una visita, los hits se agrupan con un identificador
              de sesión calculado a partir de propiedades del navegador, que se
              vuelve a cifrar en nuestros servidores con una clave diaria que después
              se destruye, así que ni Sealmetrics puede enlazar visitas de días
              distintos. Pero mientras existe es un dato seudonimizado, no
              anónimo. Se cuentan vistas, se cuentan
              conversiones y cada evento lleva los metadatos del canal: referrer, UTM
              y página de llegada. Ese es todo el modelo de datos.
            </p>
            <p>
              La consecuencia importa: nunca verás un informe que diga &ldquo;este
              cliente visitó la tienda tres veces antes de comprar&rdquo;, porque el
              sistema no lo sabe. Sabe que el canal A trajo X visitas, Y conversiones
              y Z euros esta semana. Y eso es lo que llega a un director financiero.
            </p>

            <h2 className={h2}>Sin cookies es un hecho; el consentimiento, una cuestión jurídica</h2>
            <p>
              Los dos términos suelen ir juntos, pero no dicen lo mismo. Sin cookies
              significa que no se usan cookies. Lo que miran las autoridades para la
              exención de medición de audiencia de la Directiva ePrivacy es más
              amplio: si se guarda o se lee algo en el dispositivo, si un
              identificador perdura y si los datos se usan para algo más que las
              estadísticas de audiencia de la propia web.
            </p>
            <p>
              Algunas herramientas &ldquo;sin cookies&rdquo; siguen usando
              localStorage o una huella persistente del dispositivo que reconoce al
              visitante con el tiempo, y esas necesitan consentimiento sin discusión.
              No guardar nada en el dispositivo ni conservar identificadores
              persistentes acota la pregunta, pero no la cierra: leer propiedades del
              navegador para calcular un identificador, aunque dure poco, es un
              acceso al dispositivo según ePrivacy, así que la exención tiene que
              cubrirlo, y cada autoridad lo lee a su manera; en Alemania es una
              pregunta abierta. Si hace falta consentimiento depende de tu autoridad
              y de lo que midas; ver{" "}
              <Link href="/es/gdpr-analytics" className={link}>analítica y RGPD</Link>.
            </p>

            <h2 className={h2}>Cómo encaja en un stack DTC</h2>
            <p>Un stack DTC europeo con analítica sin cookies suele quedar así:</p>
            <ul className={dashList}>
              <li><strong>Shopify, WooCommerce o Magento con analítica sin cookies.</strong> La analítica cuenta eventos de forma agregada, sin cookies y sin guardar nada en el dispositivo; dónde se carga respecto al banner lo decide tu DPO. Los detalles de instalación están en <Link href="/es/platforms/shopify" className={link}>Sealmetrics para Shopify</Link>.</li>
              <li><strong>Píxeles de Meta y Google Ads detrás del banner.</strong> Siguen necesitando consentimiento, porque usan datos personales para personalizar anuncios. Sealmetrics no envía conversiones a las plataformas, así que las pujas siguen funcionando con esos píxeles.</li>
              <li><strong>Plataforma de email o CRM.</strong> Funciona con el alta explícita en la lista; el seguimiento en la web que añada tiene su propio requisito de consentimiento.</li>
              <li><strong>BigQuery para modelos de marketing mix agregados.</strong> Alimentado con los totales por canal a través del conector de BigQuery, incluido en todos los planes, también en el Agentic gratuito.</li>
            </ul>
            <p>
              El efecto neto en Incapto: las campañas de pago eran el 50% del
              tráfico en GA4 y el 62% en Sealmetrics, el tipo de diferencia que decide si un presupuesto de paid media se
              aprueba o hay que defenderlo. Cómo se leen esos ingresos por campaña y
              creatividad se explica en{" "}
              <Link href="/es/use-cases/revenue-attribution" className={link}>atribución de ingresos por campaña</Link>.
            </p>

            <h2 className={h2}>Qué revisa el DPO</h2>
            <p>La revisión habitual de una analítica sin cookies comprueba estos puntos:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>¿La herramienta guarda algo en el dispositivo? Tiene que ser que no.</li>
              <li>¿Qué lee del dispositivo y para qué? Sealmetrics lee propiedades estándar del navegador para calcular el identificador de sesión; según ePrivacy esa lectura es un acceso al dispositivo, así que pregunta cómo la cubre la exención en tu país.</li>
              <li>¿Guarda direcciones IP, IDs de dispositivo o cualquier identificador que vincule vistas entre sesiones? Tiene que ser que no. Un marcador de sesión efímero, en memoria, que caduca con la inactividad es otra cosa: pregunta cómo se calcula y cuánto dura.</li>
              <li>¿Para qué se usan los datos? Las estadísticas de audiencia y la atribución de ingresos son finalidades distintas; evalúa cada una.</li>
              <li>¿Dónde se tratan y se almacenan los datos? Para una marca europea, en la UE; los datos de visitantes de Sealmetrics se alojan en Dublín.</li>
              <li>¿Hay un DPA firmado con el proveedor? Debe haberlo; Sealmetrics lo incluye.</li>
              <li>¿Publica documentación de seguridad (un DPA y un resumen de seguridad) y ofrece más a petición? Debería, para una compra enterprise.</li>
            </ol>
            <p>
              La documentación que suele pedir un DPO, reunida en un sitio, está en{" "}
              <Link href="/es/gdpr-analytics" className={link}>analítica y RGPD</Link>.
            </p>

            <h2 className={h2}>Lo que la analítica sin cookies no arregla</h2>
            <p>Es una capa de medición del sitio web. No sustituye:</p>
            <ul className={dashList}>
              <li><strong>Los píxeles publicitarios</strong>, que siguen haciendo falta para optimizar en Meta, TikTok o Google Ads, y siguen necesitando consentimiento.</li>
              <li><strong>El CRM y el seguimiento del email</strong>, que tienen su propia base de consentimiento: el alta explícita de un usuario identificado.</li>
              <li><strong>Las plataformas de datos de clientes (CDP)</strong>, que trabajan con usuarios autenticados, con otra base legal y otro modelo de datos.</li>
            </ul>
            <p>
              Piensa en ella como el sustituto de GA4 para la atribución agregada por
              canal, no como el sustituto del resto del stack de marketing.
            </p>
          </div>

          <CommercialModule
            locale="es"
            hook="Mira tus canales DTC de forma agregada y sin cookies: pon Sealmetrics en paralelo con GA4 y compara los totales de tus campañas de pago."
          />

          <section className="mt-16 pt-10 border-t border-warm-100">
            <h2 className="text-[0.75rem] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-5">
              Lecturas relacionadas
            </h2>
            <div className="space-y-4">
              <div>
                <Link href="/es/blog/cookieless-analytics-for-ecommerce" className={`text-[0.95rem] ${link}`}>
                  Cómo mide el eCommerce europeo sus ingresos sin cookies
                </Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">10 min de lectura</p>
              </div>
              <div>
                <Link href="/es/blog/gdpr-analytics-without-consent" className={`text-[0.95rem] ${link}`}>
                  RGPD y analítica: cuándo hace falta el banner
                </Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">Regulación</p>
              </div>
              <div>
                <Link href="/es/blog/consent-banner-impact-on-analytics" className={`text-[0.95rem] ${link}`}>
                  Cómo los banners de consentimiento destruyen tus datos
                </Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">6 min de lectura</p>
              </div>
            </div>
          </section>

          <FaqSection items={FAQ} locale="es" heading="Preguntas de los equipos DTC" />
        </div>
      </article>
    </V5Page>
  );
}
