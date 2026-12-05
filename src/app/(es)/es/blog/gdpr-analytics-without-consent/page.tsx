import type { Metadata } from "next";
import { postDates } from "@/lib/content/blog";
import { PostByline } from "@/components/ui/PostByline";
import { getAlternates } from "@/lib/i18n/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { CommercialModule } from "@/components/ui/CommercialModule";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Analítica sin banner de consentimiento: qué permite el RGPD",
  description:
    "¿Cuándo puede funcionar la analítica sin banner de consentimiento según el RGPD y ePrivacy? Base jurídica, criterios de la CNIL y condiciones técnicas.",
  openGraph: {
    title: "Analítica sin banner de consentimiento: qué permite el RGPD",
    description:
      "En ciertas condiciones, el RGPD y ePrivacy permiten medir audiencia sin consentimiento. Te explicamos cuáles.",
    type: "article",
    url: "https://sealmetrics.com/es/blog/gdpr-analytics-without-consent/",
    siteName: "Sealmetrics",
    locale: "es_ES",
    images: ["https://sealmetrics.com/og/blog/gdpr-analytics-without-consent.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Analítica sin banner de consentimiento: qué permite el RGPD",
    description: "En ciertas condiciones, el RGPD y ePrivacy permiten medir audiencia sin consentimiento. Te explicamos cuáles.",
    images: ["https://sealmetrics.com/og/blog/gdpr-analytics-without-consent.png"],
  },
  alternates: {
    languages: getAlternates("/blog/gdpr-analytics-without-consent"),
    canonical: "https://sealmetrics.com/es/blog/gdpr-analytics-without-consent/",
  },
};

export default function GDPRAnalyticsWithoutConsentPageEs() {
  const dates = postDates("gdpr-analytics-without-consent", "es");

  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Blog", href: "/es/blog" }, { label: "Analítica RGPD sin consentimiento" }]} locale="es" />
      <JsonLd data={articleSchema({ headline: "Analítica sin banner de consentimiento: qué permiten el RGPD y ePrivacy", description: "¿Cuándo puede funcionar la analítica sin banner de consentimiento según el RGPD y ePrivacy? Base jurídica, criterios de la CNIL y condiciones técnicas.", ...dates, url: "/es/blog/gdpr-analytics-without-consent", category: "Regulación", author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" } })} />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/es/blog" }, { name: "Analítica RGPD sin consentimiento", url: "/es/blog/gdpr-analytics-without-consent" }])} />
      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">

        <header className="mb-12">
          <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
            Regulación
          </span>
          <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
            Analítica sin banner de consentimiento: qué permiten el RGPD y ePrivacy
          </h1>
          <PostByline
              {...dates}
              readTime="7 min de lectura"
              authorName="Rafa Jiménez"
              authorUrl="/es/authors/rafa-jimenez"
              locale="es"
            />
        </header>

        <div className="mb-12 p-6 bg-paper-white border border-warm-100 rounded-box">
          <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">
            Conclusiones clave
          </h2>
          <ul className="space-y-2 text-[0.9rem] leading-[1.7] text-text-secondary list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary">
            <li>La analítica sin consentimiento puede ser posible con condiciones: el RGPD ofrece el interés legítimo (art. 6(1)(f)) y, en ePrivacy, leer información del dispositivo sigue siendo acceso según el art. 5(3), así que todo depende de la exención de medición de audiencia que aplique tu autoridad.</li>
            <li>La CNIL ha publicado criterios específicos para analítica exenta de consentimiento: solo output estadístico anónimo, sin cross-site tracking, sin uso publicitario y, como mínimo, anonimización de IP.</li>
            <li>Hay que cumplir seis requisitos técnicos: sin cookies, sin localStorage, sin identificador persistente, sin datos que identifiquen a nadie, solo first-party y residencia de dato en UE — cualquier fallo invalida el enfoque.</li>
            <li>El Digital Omnibus de la UE crearía un marco armonizado a nivel UE autorizando explícitamente la analítica first-party sin consentimiento, reemplazando el patchwork actual de interpretaciones por DPA nacional.</li>
            <li>Sealmetrics es analítica sin cookies: no guarda nada en el dispositivo, no tiene identificador persistente, la medición es agregada y los datos de visitantes se alojan y procesan en la UE. El dato es seudonimizado, no anónimo.</li>
          </ul>
        </div>

        <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
          <p>
            La idea de que la analítica web siempre requiere un banner de
            consentimiento está extendida&mdash; y es errónea. Bajo condiciones
            específicas, tanto el{" "}
            <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer">RGPD</a>{" "}
            como la{" "}
            <a href="https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A32002L0058" target="_blank" rel="noopener noreferrer">directiva ePrivacy</a>{" "}
            permiten medición de audiencia sin pedir consentimiento. No es un
            atajo. Es una excepción deliberada que los reguladores europeos han
            clarificado repetidamente desde 2020.
          </p>

          <p>
            Entender cómo funciona requiere separar dos marcos legales distintos
            que a menudo se mezclan: RGPD (que regula el tratamiento de datos
            personales) y la directiva ePrivacy (que regula el acceso a los
            dispositivos de los usuarios).
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            La base jurídica para analítica sin consentimiento
          </h2>

          <p>
            El{" "}
            <Link
              href="/es/glossary/gdpr-analytics-compliance"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              cumplimiento RGPD en analítica
            </Link>{" "}
            se discute habitualmente en términos de consentimiento (Art.
            6(1)(a)). Pero el RGPD ofrece seis bases jurídicas para tratar datos,
            y el consentimiento es solo una. El Art. 6(1)(f)&mdash; interés
            legítimo&mdash; permite el tratamiento cuando el responsable tiene un
            propósito legítimo que no se sobrepone a los derechos y libertades
            del interesado.
          </p>

          <p>
            Para la analítica, el argumento de interés legítimo es directo:
            entender cómo los visitantes usan una web es una función de negocio
            necesaria. Las DPAs europeas en general aceptan este razonamiento,
            siempre que la herramienta no recoja datos personales ni cree
            perfiles individuales.
          </p>

          <p>
            Sin embargo, el RGPD por sí solo no determina si se requiere
            consentimiento. La directiva ePrivacy (a menudo llamada
            &ldquo;ley de cookies&rdquo;) añade una capa de regulación
            específica sobre acceso o almacenamiento de información en
            dispositivos.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Qué dice realmente la directiva ePrivacy
          </h2>

          <p>
            El Art. 5(3) de la directiva ePrivacy dice que almacenar o acceder
            a información en el dispositivo del usuario requiere consentimiento
            previo. Por eso existen los banners de cookies&mdash; las cookies
            son información almacenada en el dispositivo, así que colocarlas
            requiere consentimiento independientemente de si los datos
            recogidos son personales.
          </p>

          <p>
            La distinción crítica es esta: el Art. 5(3) aplica a
            <em> almacenamiento en y acceso al dispositivo del usuario</em>.
            Si una herramienta no coloca cookies ni usa localStorage, no
            almacena nada. Leer información del dispositivo sigue siendo
            acceso, así que lo que queda es si ese acceso encaja en la exención
            de medición de audiencia: estadísticas solo de la audiencia de la
            propia web, sin seguimiento entre webs, sin reutilización y sin
            identificador que persista en el tiempo. Si se cumplen esas
            condiciones, autoridades como la CNIL y la AEPD no exigen
            consentimiento para la medición.
          </p>

          <p>
            Por eso importa la arquitectura, y por eso ninguna herramienta
            puede prometer el resultado: la exención tiene condiciones, cada
            autoridad la aplica a su manera y en Alemania la cuestión no está
            resuelta.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Criterios de exención de la CNIL para medición de audiencia
          </h2>

          <p>
            La autoridad francesa de protección de datos (<a href="https://www.cnil.fr/en/cookies-and-other-tracking-devices-cnil-publishes-new-guidelines" target="_blank" rel="noopener noreferrer">CNIL</a>) ha ido más
            lejos que cualquier otro regulador UE definiendo exactamente qué
            puede hacer una herramienta de analítica sin consentimiento. En su
            guía sobre exenciones para medición de audiencia, la CNIL publicó
            criterios específicos que una herramienta debe cumplir.
          </p>

          <p>
            Los criterios clave incluyen:
          </p>

          <ul className="space-y-2 pl-0 list-none">
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              La herramienta debe usarse exclusivamente para producir datos estadísticos anónimos
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              El dato debe limitarse a lo estrictamente necesario para medir audiencia
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              El dato no debe combinarse con otras operaciones de tratamiento ni compartirse con terceros
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              Cualquier identificador de visitante debe limitarse a un único sitio o app y no usarse para tracking entre sitios
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              Las direcciones IP deben anonimizarse o no almacenarse más allá de lo necesario para geolocalización a nivel de ciudad
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              Los usuarios deben ser informados sobre el tracking y se les debe ofrecer un mecanismo para optar por no participar
            </li>
          </ul>

          <p>
            La CNIL ha publicado un proceso de autoevaluación que los proveedores
            de analítica pueden usar para verificar el cumplimiento de estos
            criterios.{" "}
            <Link
              href="/blog/cnil-self-assessment-published"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              Cubrimos los detalles cuando se publicó el proceso
            </Link>{" "}
            (en inglés). Aunque la guía CNIL es específica de Francia, se ha convertido en
            el benchmark de facto en la UE&mdash; otras DPA la referencian, y el
            Comité Europeo de Protección de Datos (EDPB) ha indicado alineación
            con sus principios.
          </p>

          <CommercialModule
            locale="es"
            hook="¿Tu analítica actual guarda algo en el dispositivo de tus visitantes? En una demo repasamos qué recoge Sealmetrics y nuestra autoevaluación frente a los criterios de la CNIL."
          />

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Requisitos técnicos para analítica sin consentimiento
          </h2>

          <p>
            Cumplir los criterios legales requiere decisiones técnicas
            específicas. Una plataforma analítica que opere sin consentimiento
            debe cumplir todo lo siguiente:
          </p>

          <ul className="space-y-2 pl-0 list-none">
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              <strong className="font-semibold text-text-primary">Sin cookies</strong> &mdash; ni first-party ni third-party de ningún tipo
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              <strong className="font-semibold text-text-primary">Sin localStorage ni sessionStorage</strong> &mdash; sin persistencia de dato cliente
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              <strong className="font-semibold text-text-primary">Sin huella persistente</strong> &mdash; sin ningún identificador construido con características del dispositivo que persista en el tiempo o se pueda enlazar entre días o entre webs
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              <strong className="font-semibold text-text-primary">Sin datos que identifiquen a nadie</strong> &mdash; sin almacenar IPs, sin perfiles a nivel de usuario
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              <strong className="font-semibold text-text-primary">Solo first-party</strong> &mdash; dato recogido por el dueño del sitio, sin compartir con plataformas de terceros
            </li>
            <li className="flex items-start gap-3 text-[0.95rem]">
              <span className="text-text-tertiary shrink-0">&mdash;</span>
              <strong className="font-semibold text-text-primary">Residencia UE</strong> &mdash; todo el procesamiento y almacenamiento dentro de la Unión Europea
            </li>
          </ul>

          <p>
            La combinación de estos requisitos es lo que hace técnicamente
            difícil la analítica sin consentimiento. Cualquier fallo&mdash; una
            cookie puesta por un tag manager, una técnica de fingerprinting para
            stitching de sesiones, una IP loggeada para prevención de
            fraude&mdash; invalida todo el enfoque.{" "}
            <Link
              href="/es/glossary/cookieless-analytics"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              La analítica cookieless
            </Link>{" "}
            debe ser cookieless por arquitectura, no por configuración.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            ¿Y el EU Digital Omnibus?
          </h2>

          <p>
            La directiva propuesta del Digital Omnibus UE reforzaría
            significativamente la base legal de la analítica sin consentimiento.
            El borrador del reglamento autoriza explícitamente la analítica
            first-party sin consentimiento bajo RGPD, siempre que se limite a
            medición de audiencia y no implique cross-site tracking.
          </p>

          <p>
            Si se adopta tal como está propuesto, el Omnibus crearía un marco
            armonizado a nivel UE reemplazando el patchwork actual de
            interpretaciones por DPA nacional. Las herramientas que cumplan los
            criterios técnicos de arriba tendrían autorización legal explícita
            en lugar de depender del argumento de interés legítimo y la guía de
            exención estilo CNIL.
          </p>

          <p>
            <Link
              href="/blog/eu-digital-omnibus-marketer-guide-2026"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              Nuestra guía detallada cubre lo que el Omnibus implica para
              equipos de marketing
            </Link>{" "}
            (en inglés). La idea clave: la dirección regulatoria en Europa va hacia
            permitir explícitamente la analítica respetuosa con la privacidad,
            no hacia restringirla más.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Cómo está construido Sealmetrics
          </h2>

          <p>
            Sealmetrics se construyó sin cookies desde cero. No es una feature añadida a una plataforma con cookies&mdash; es la
            base arquitectónica.
          </p>

          <p>
            El enfoque usa{" "}
            <Link
              href="/es/how-it-works"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              tracking cookieless first-party
            </Link>{" "}
            a través de un subdominio first-party (ej. analytics.tudominio.com).
            Cuando un visitante carga una página, la petición se procesa sin
            poner cookies y sin acceder a localStorage. Las visitas de una
            sesión se agrupan con un identificador efímero que el servidor
            sustituye por un hash con clave y una sal que rota cada día, así
            que no se puede enlazar entre días y nada persiste en el
            dispositivo del usuario.
          </p>

          <p>
            Los datos de visitantes se alojan y procesan en la UE. Están
            seudonimizados, no son anónimos, y no se crean perfiles
            individuales. El resultado es medición de audiencia
            agregada&mdash; páginas vistas, sesiones, fuentes y eventos de
            conversión.
          </p>

          <p>
            Sealmetrics ha publicado autoevaluaciones frente a los criterios
            de la CNIL y otros marcos nacionales. Ninguna es una
            certificación: ninguna autoridad de control certifica
            herramientas de analítica. Si hace falta consentimiento depende
            de tu autoridad y de lo que midas; ver{" "}
            <Link
              href="/es/gdpr-analytics"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              analítica y RGPD por país
            </Link>
            .
          </p>

          <p>
            Puedes{" "}
            <Link
              href="/es/security"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              revisar la arquitectura completa de seguridad y compliance
            </Link>{" "}
            o{" "}
            <Link
              href="/es/how-it-works"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              ver cómo funciona la tecnología
            </Link>
            .
          </p>
        </div>

        <CommercialModule
          locale="es"
          hook="Medir sin cookies es una decisión de arquitectura, no una casilla. Míralo funcionar en una demo y lleva tus preguntas sobre la DPA a quien la firma."
        />

        <div className="mt-16 pt-10 border-t border-warm-100">
          <h3 className="font-serif text-[1.1rem] font-medium text-text-primary mb-4">
            Artículos relacionados
          </h3>
          <div className="space-y-3">
            <Link
              href="/es/blog/consent-banner-impact-on-analytics"
              className="block text-[0.9rem] text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              Cómo los banners de consentimiento destruyen tus datos de analítica
            </Link>
            <Link
              href="/es/blog/cookieless-analytics-explained"
              className="block text-[0.9rem] text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              Analítica cookieless explicada: cómo medir sin cookies
            </Link>
          </div>
        </div>
      </div>
    </article>
    </V5Page>
  );
}
