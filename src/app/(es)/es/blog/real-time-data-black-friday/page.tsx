/** Spanish edition of /blog/real-time-data-black-friday; sources listed there. */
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

const SLUG = "real-time-data-black-friday";
const URL = `/es/blog/${SLUG}`;
const HEADLINE = "El día que más vendes es el día en que más puede fallarte la analítica";
const DESCRIPTION = "Los datos en tiempo real aguantaron el Black Friday y el Cyber Monday de 2026: informes y API siguieron leyendo hits según se procesaban. Qué significa para tus agentes de IA.";
const SOCIAL = "El Black Friday es la semana en que más se prueba tu analítica. Los datos en tiempo real aguantaron el Black Friday y el Cyber Monday de 2026, y por qué pesa más cuando los lee un agente de IA.";

export const metadata: Metadata = {
  title: "Datos en tiempo real: aguantaron el Black Friday 2026",
  description: DESCRIPTION,
  openGraph: {
    title: HEADLINE,
    description: SOCIAL,
    type: "article",
    images: [ogImage(`/blog/${SLUG}/`)],
    url: `https://sealmetrics.com${URL}/`,
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: HEADLINE,
    description: SOCIAL,
    images: [ogImage(`/blog/${SLUG}/`)],
  },
  alternates: {
    canonical: `https://sealmetrics.com${URL}/`,
    languages: getAlternates(`/blog/${SLUG}`),
  },
};

const FAQ = [
  { question: "¿Aguantaron los datos en tiempo real de Sealmetrics el Black Friday?", answer: "Sí. Los datos en tiempo real aguantaron el Black Friday y el Cyber Monday de 2026: los informes y la API siguieron leyendo los hits según se procesaban durante los días de más actividad del año para el comercio online. No publicamos cifras sobre ello." },
  { question: "¿Con qué rapidez aparecen los hits nuevos en los informes?", answer: "Normalmente en menos de 2 minutos. Es una cifra habitual, no una latencia garantizada. La marca Last hit del Overview muestra la hora del último hit recibido y se actualiza en torno a un minuto después de una visita registrada." },
  { question: "¿Hay una vista en vivo de visitantes?", answer: "No. No hay una vista en vivo aparte. Sealmetrics informa de datos agregados, en los mismos informes, sin esperar a un lote diario." },
  { question: "¿Por qué importan los datos en tiempo real para los agentes de IA?", answer: "Un agente decide con el dato que lee cada vez que pregunta. Si el dato tiene un día, decide tarde. Sealmetrics no mide a los agentes: da a tus agentes datos medidos." },
];

const link =
  "text-text-primary no-underline border-b border-warm-200 pb-0.5 hover:border-text-primary transition-colors";
const dashList =
  "space-y-2 list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:content-['—'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-text-tertiary";
const h2 = "font-serif text-[1.5rem] font-medium text-text-primary mt-10 mb-4";

export default function RealTimeBlackFridayEsPage() {
  const dates = postDates(SLUG, "es");

  return (
    <V5Page>
      <Breadcrumbs width={936} items={[{ label: "Blog", href: "/es/blog" }, { label: "Black Friday, tiempo real" }]} />
      <JsonLd
        data={articleSchema({
          headline: HEADLINE,
          description: DESCRIPTION,
          ...dates,
          url: URL,
          category: "Producto",
          author: { name: "Rafa Jiménez", url: "/es/authors/rafa-jimenez", jobTitle: "Founder, Sealmetrics" },
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/es/blog" }, { name: "Black Friday, tiempo real", url: URL }])} />
      <JsonLd data={faqPageSchema(FAQ, URL)} />
      <JsonLd data={speakableWebPageSchema({ url: URL, name: HEADLINE, selectors: [".key-takeaways", ".tldr"] })} />

      <article className="pt-12 pb-28 bg-paper-white">
        <div className="max-w-[936px] mx-auto px-5 sm:px-8">
          <header className="mb-12">
            <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-4">
              Producto
            </span>
            <h1 className="font-serif text-[2.5rem] font-medium text-text-primary leading-[1.2] mb-6">{HEADLINE}</h1>
            <PostByline {...dates} readTime="4 min de lectura" authorName="Rafa Jiménez" authorUrl="/es/authors/rafa-jimenez" locale="es" />
          </header>

          <p className="tldr mb-12 text-[1.15rem] leading-[1.7] text-text-secondary font-serif italic">
            Los datos en tiempo real aguantaron el Black Friday y el Cyber Monday de 2026: informes y API siguieron leyendo hits según se procesaban en el pico. Importa más con agentes de IA, que deciden con lo que leen cada vez. No hay una vista en vivo aparte: es el mismo informe agregado, sin lote diario.
          </p>

          <div className="key-takeaways mb-12 p-6 bg-paper-white border border-warm-100 rounded-box">
            <h2 className="font-serif text-[1rem] font-medium text-text-primary mb-3">Conclusiones clave</h2>
            <ul className={`text-[0.9rem] leading-[1.7] text-text-secondary ${dashList}`}>
              <li>Los datos en tiempo real aguantaron el Black Friday y el Cyber Monday de 2026, en los informes y en la API.</li>
              <li>Un agente de IA decide con lo que lee cada vez que pregunta, así que la cifra de ayer llega tarde.</li>
              <li>Los hits nuevos aparecen normalmente en los informes en menos de 2 minutos. Es una cifra habitual, no una latencia garantizada.</li>
              <li>No hay una vista en vivo aparte de visitantes individuales: es el mismo informe agregado, actualizado según se procesan los hits.</li>
            </ul>
          </div>

          <div className="space-y-6 text-[1.05rem] leading-[1.8] text-text-body">
            <p>
              Aguanta el Black Friday. La semana con más tráfico del año es la semana en que más necesitas saber qué pasa en tu web. También es la semana en que más puede flaquear una herramienta. Este año, durante el Black Friday y el Cyber Monday de 2026, nuestros datos en tiempo real aguantaron.
            </p>
            <h2 className={h2}>¿Qué aguantó en el Black Friday y el Cyber Monday?</h2>
            <p>
              Los informes y la API siguieron leyendo los hits según se procesaban durante los días de más actividad del año para el comercio online. No doy cifras aquí: solo publicaré una cifra cuando pueda enseñar de dónde sale. Lo que sí puedo contar es lo que pasó: los datos siguieron llegando y los informes siguieron al ritmo.
            </p>
            <h2 className={h2}>¿Por qué pesa más con un agente de IA?</h2>
            <p>
              Una persona que ve la cifra de ayer espera, comprueba y decide el lunes. Un agente que consulta tu analítica cada hora no espera: actúa con lo que lee. Si la cifra es vieja, decide tarde. Por eso tratamos los datos en tiempo real como parte de lo que hace que un dato sea algo con lo que un agente puede actuar. La explicación completa está en <Link href="/es/agentes-ia/datos-en-tiempo-real" className={link}>datos en tiempo real que tu agente puede usar</Link>.
            </p>
            <p>
              Los agentes son tuyos. No medimos a los agentes. Damos a tus agentes datos medidos (<Link href="/es/analitica-verificada" className={link}>analítica verificada</Link>), agregados y seudonimizados, recogidos <Link href="/es/cookieless-analytics/" className={link}>sin cookies y sin guardar nada en el navegador</Link>.
            </p>
            <h2 className={h2}>¿Qué significa aquí tiempo real y qué no?</h2>
            <ul className={`space-y-2 ${dashList}`}>
              <li>Los hits nuevos aparecen normalmente en los informes en menos de 2 minutos. Es una cifra habitual, no una latencia garantizada.</li>
              <li>Puedes comprobarlo tú: la marca Last hit del Overview muestra la hora del último hit recibido y se actualiza en torno a un minuto después de una visita registrada.</li>
              <li>No hay una vista en vivo aparte. Es el mismo informe agregado, sin esperar a un lote diario.</li>
              <li>No es el recorrido de un visitante concreto: Sealmetrics informa de datos agregados.</li>
            </ul>
            <p>
              Si llevas una tienda de eCommerce o un hotel, ¿cómo te fue el Black Friday con tus datos? Cuéntame qué viste.
            </p>
          </div>

          <CommercialModule locale="es"
            hook="Compruébalo con tu propio agente. Abre una cuenta gratis (1 millón de eventos humanos en total, sin tarjeta), conecta tu asistente y mira la marca Last hit tras tu próxima visita."
            primaryHref="https://my.sealmetrics.com/register"
            primaryLabel="Abrir mi cuenta gratis"
          />

          <section className="mt-16 pt-10 border-t border-warm-100">
            <h2 className="text-[0.75rem] font-medium uppercase tracking-[0.06em] text-text-tertiary mb-5">
              Lecturas relacionadas
            </h2>
            <div className="space-y-4">
              <div>
                <Link href="/es/blog/from-cookieless-to-verified-analytics" className={`text-[0.95rem] ${link}`}>De cookieless a analítica verificada para agentes de IA</Link>
                <p className="text-[0.8rem] text-text-tertiary mt-1">7 min de lectura</p>
              </div>
            </div>
          </section>

          <FaqSection items={FAQ} locale="es" heading="Preguntas sobre los datos en tiempo real en Black Friday" />
        </div>
      </article>
    </V5Page>
  );
}
