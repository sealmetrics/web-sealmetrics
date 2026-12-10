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
  title: "Analítica cookieless: cómo medir sin cookies",
  description:
    "Las cookies están desapareciendo. Aprende cómo funciona la analítica cookieless, qué cambia en tus datos y qué le toca evaluar a tu DPO según el RGPD.",
  openGraph: {
    title: "Analítica cookieless explicada",
    description:
      "Cómo funciona la analítica sin cookies, qué cambia en tus datos y qué le toca evaluar a tu DPO.",
    type: "article",
    url: "https://sealmetrics.com/es/blog/cookieless-analytics-explained/",
    siteName: "Sealmetrics",
    locale: "es_ES",
    images: ["https://sealmetrics.com/og/es/blog/cookieless-analytics-explained.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Analítica cookieless explicada",
    description: "Cómo funciona la analítica sin cookies, qué cambia en tus datos y qué le toca evaluar a tu DPO.",
    images: ["https://sealmetrics.com/og/es/blog/cookieless-analytics-explained.png"],
  },
  alternates: {
    languages: getAlternates("/blog/cookieless-analytics-explained"),
    canonical: "https://sealmetrics.com/es/blog/cookieless-analytics-explained/",
  },
};

export default function CookielessAnalyticsExplainedPageEs() {
  const dates = postDates("cookieless-analytics-explained", "es");

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/es/blog" }, { label: "Analítica cookieless explicada" }]} locale="es" />
      <JsonLd data={articleSchema({ headline: "Analítica cookieless explicada: cómo medir sin cookies", description: "Cómo funciona la analítica cookieless y por qué importa.", ...dates, url: "/es/blog/cookieless-analytics-explained", category: "Tecnología", author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" } })} />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/es/blog" }, { name: "Analítica cookieless", url: "/es/blog/cookieless-analytics-explained" }])} />
      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">

        <header className="mb-12">
          <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
            Tecnología
          </span>
          <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">
            Cómo funciona la analítica web sin cookies y sin identificadores persistentes
          </h1>
          <PostByline
              {...dates}
              readTime="8 min de lectura"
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
            <li>La analítica basada en cookies falla a tres niveles estructurales: los navegadores bloquean las cookies de terceros por defecto, con el consentimiento RGPD, en nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies, y los ad blockers eliminan los scripts en parte de lo que queda.</li>
            <li>La analítica cookieless reemplaza las cookies por recolección de datos first-party a través de tu propia infraestructura — sin servidor de terceros, sin scripts bloqueados, sin guardar nada en el dispositivo.</li>
            <li>El tracking con cookies no ve parte de tu tráfico, y cuánto depende de la tienda: en Incapto, medido en Shopify durante 48 días, GA4 no registró el 29% de las visitas; el tracking cookieless no depende de cookies, así que no le afectan ni su caducidad ni los límites que les ponen los navegadores.</li>
            <li>Sin cookies no es un atajo para saltarse el consentimiento. La CNIL y la AEPD eximen la medición de audiencia solo con condiciones, y en Alemania la DSK no extiende la exención a la medición de audiencia. Si hace falta consentimiento depende de tu autoridad y de lo que midas.</li>
          </ul>
        </div>

        <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
          <p>
            La cookie — el pequeño archivo de texto que ha alimentado la analítica web
            desde 1994 — está llegando al final de su vida útil. Safari bloquea
            las cookies de terceros por defecto. Firefox hace lo mismo. Chrome
            las ha restringido. Y los requisitos de consentimiento del{" "}
            <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer">RGPD</a>{" "}
            implican que un porcentaje significativo de visitantes europeos rechaza por completo el tracking basado en cookies.
          </p>

          <p>
            Para los negocios que dependen de la analítica web para tomar decisiones de marketing,
            esto crea un problema fundamental: la herramienta sobre la que confías para
            entender tu tráfico es cada vez más ciega a la mayoría del mismo.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Por qué las cookies fallan al medir
          </h2>

          <p>
            Las cookies se diseñaron para gestión de sesión — mantener a los usuarios
            logueados, recordar carritos. Su uso para tracking analítico fue una adaptación posterior, y esa adaptación dependía de condiciones que ya no existen:
          </p>

          <ul className="space-y-2 pl-0 list-none">
            {[
              "Los navegadores aceptaban todas las cookies por defecto (ya no lo hacen)",
              "Los usuarios rara vez borraban las cookies (las funciones de privacidad ahora lo hacen automáticamente)",
              "Los ad blockers eran poco comunes (hoy los usa una parte relevante de los usuarios, sobre todo en escritorio)",
              "El consentimiento no era requerido (el RGPD lo cambió en 2018)",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[0.95rem]"
              >
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                {item}
              </li>
            ))}
          </ul>

          <p>
            El efecto acumulado es considerable, y su tamaño depende de la
            tienda y del canal, así que no hay una cifra universal que citar. En
            la tienda Shopify de Incapto, medida en paralelo durante 48 días,{" "}
            <Link href="/es/case-studies/incapto" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">GA4 no registró el 29% de las visitas</Link>
            . La{" "}
            <Link
              href="/es/data-loss-calculator"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              calculadora de pérdida de datos
            </Link>{" "}
            te da una estimación para tu tráfico; medirlo te da la cifra real.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Cómo funciona la analítica cookieless
          </h2>

          <p>
            La{" "}
            <Link
              href="/es/glossary/cookieless-analytics"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              analítica cookieless
            </Link>{" "}
            reemplaza el mecanismo de cookies por{" "}
            <Link
              href="/es/glossary/first-party-data-collection"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              recolección de datos cookieless first-party
            </Link>
            . En lugar de colocar una cookie en el navegador del visitante y
            enviar los datos a un servidor analítico de terceros, la recolección
            de datos pasa por tu propia infraestructura.
          </p>

          <p>Las diferencias clave:</p>

          <div className="overflow-x-auto my-6">
            <table className="w-full text-[0.85rem]">
              <thead>
                <tr className="border-b border-warm-200">
                  <th className="text-left py-3 pr-6 text-text-tertiary font-medium">
                    Aspecto
                  </th>
                  <th className="text-left py-3 px-6 text-text-secondary font-medium">
                    Con cookies (GA4)
                  </th>
                  <th className="text-left py-3 pl-6 text-[#267A5E] font-medium">
                    Cookieless (Sealmetrics)
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    aspect: "Ruta del dato",
                    cookie: "Navegador → servidor de terceros",
                    cookieless: "Navegador → tu servidor (first-party)",
                  },
                  {
                    aspect: "Bloqueado por ad blockers",
                    cookie: "Sí (la proporción depende de la audiencia)",
                    cookieless: "No (peticiones first-party)",
                  },
                  {
                    aspect: "Afectado por consentimiento",
                    cookie: "Sí (entre el 40% y el 60% no acepta, en nuestra experiencia con clientes)",
                    cookieless: "Sin cookies; el consentimiento depende de tu autoridad",
                  },
                  {
                    aspect: "Restricciones de navegador",
                    cookie: "ITP, ETP limitan vida de cookie",
                    cookieless: "No aplica",
                  },
                ].map((row) => (
                  <tr
                    key={row.aspect}
                    className="border-b border-warm-100 last:border-0"
                  >
                    <td className="py-3 pr-6 text-text-body">{row.aspect}</td>
                    <td className="py-3 px-6 text-text-secondary">
                      {row.cookie}
                    </td>
                    <td className="py-3 pl-6 text-text-primary font-medium">
                      {row.cookieless}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Sin cookies no es un atajo para el consentimiento
          </h2>

          <p>
            Una idea común equivocada es que la analítica cookieless es un workaround
            para evitar requisitos de consentimiento. No lo es, y por sí sola no
            resuelve la cuestión. Sealmetrics no usa cookies ni guarda nada en el
            dispositivo del visitante, no guarda identificadores persistentes (el
            hash del dispositivo se vuelve a cifrar cada día en nuestros servidores
            con una clave que después se destruye) y los informes son agregados. Mientras existe, ese
            identificador de sesión es un dato seudonimizado, no anónimo.
          </p>

          <p>
            Son las propiedades que examinan los criterios de exención de la{" "}
            <a href="https://www.cnil.fr/en/cookies-and-other-tracking-devices-cnil-publishes-new-guidelines" target="_blank" rel="noopener noreferrer">CNIL</a>{" "}
            (DPA francesa) para herramientas de medición de audiencia, pero la
            exención tiene condiciones y cada autoridad la aplica a su manera; en
            Alemania la DSK no la extiende a la medición de audiencia. Si hace
            falta consentimiento depende de tu autoridad y de lo que midas; ver{" "}
            <Link href="/es/gdpr-analytics" className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors">analítica y RGPD</Link>. La página de{" "}
            <Link
              href="/es/security"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              arquitectura de seguridad y privacidad
            </Link>{" "}
            explica cómo se tratan los datos de los visitantes.
          </p>

          <h2 className="font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4">
            Qué implica esto para tu analítica
          </h2>

          <p>
            La transición de analítica con cookies a analítica cookieless no es una
            mejora menor. Es un cambio fundamental en lo que puedes medir.
            La atribución deja de depender de que una cookie sobreviva en el
            navegador, y los informes son recuentos, no modelos.
          </p>

          <p>
            La mejor manera de entender la diferencia es verla. Corre una
            herramienta de analítica cookieless en paralelo a tu setup actual y compara
            los números.{" "}
            <Link
              href="/es/how-it-works"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              Aprende cómo funciona Sealmetrics
            </Link>{" "}
            o{" "}
            <Link
              href="/es/vs-ga4"
              className="text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors"
            >
              ve la comparativa completa con GA4
            </Link>
            .
          </p>
        </div>

        <CommercialModule
          locale="es"
          hook="¿Quieres ver la analítica cookieless sobre tu propio sitio en lugar de en un diagrama? En una demo la ves midiendo tus visitas sin cookies y sin guardar nada en el dispositivo."
        />

        {/* Related */}
        <div className="mt-16 pt-10 border-t border-warm-100">
          <h3 className="font-serif text-[1.1rem] font-medium text-text-primary mb-4">
            Artículos relacionados
          </h3>
          <div className="space-y-3">
            <Link
              href="/es/blog/consent-banner-impact-on-analytics"
              className="block text-[0.9rem] text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              Cómo los banners de consentimiento reducen lo que mide tu analítica
            </Link>
            <Link
              href="/es/blog/ga4-data-sampling-problem"
              className="block text-[0.9rem] text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              Muestreo de datos en GA4: por qué tus números de tráfico están mal
            </Link>
          </div>
        </div>
      </div>
    </article>
    </V5Page>
  );
}
