import type { Metadata } from "next";
import { blogPosts } from "@/lib/content/blog";
import { JsonLd } from "@/components/ui/JsonLd";
import { collectionPageSchema, breadcrumbSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { BlogIndexSignal } from "@/components/v4/BlogIndexSignal";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Blog de analítica sin cookies — Sealmetrics",
  description: "Insights sobre analítica web, calidad de datos, atribución y medición privacy-first.",
  openGraph: {
    title: "Blog de analítica sin cookies — Sealmetrics",
    description: "Insights sobre analítica web, calidad de datos, atribución y medición privacy-first.",
    type: "website",
    images: [ogImage("/es/blog/")],
    url: "https://sealmetrics.com/es/blog/",
    siteName: "Sealmetrics",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Blog de analítica sin cookies — Sealmetrics",
    description: "Insights sobre analítica web, calidad de datos, atribución y medición privacy-first.",
    images: [ogImage("/es/blog/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/blog/",
    languages: getAlternatesEs("/blog"),
  },
};

const ES_TRANSLATIONS: Record<string, { title: string; description: string; category: string; readTime: string }> = {
  "real-time-data-black-friday": {
    title: "Datos en tiempo real: aguantaron el Black Friday 2026",
    description: "Los datos en tiempo real aguantaron el Black Friday y el Cyber Monday de 2026: informes y API siguieron leyendo hits según se procesaban. Qué significa para tus agentes de IA.",
    category: "Producto",
    readTime: "4 min",
  },
  "from-cookieless-to-verified-analytics": {
    title: "De cookieless a analítica verificada para agentes de IA",
    description: "Los equipos consultan su analítica con agentes de IA y necesitan cifras que puedan comprobar con sus ventas. Por qué Sealmetrics cambia de enfoque y qué sigue igual.",
    category: "Producto",
    readTime: "7 min",
  },
  "best-web-analytics-tool": {
    title: "La mejor herramienta de analítica web: los 12 requisitos que de verdad deciden",
    description: "No es una lista de proveedores. Los 12 requisitos que debe cumplir una plataforma — píxel, tiempo real, recogida sin cookies, API, MCP — y cómo verificarlos.",
    category: "Comparativas",
    readTime: "12 min",
  },
  "gdpr-analytics-spain-faq": {
    title: "Analítica RGPD en España: las 7 preguntas que hacen las tiendas online",
    description: "¿Necesita tu tienda un banner de cookies para la analítica? ¿Es legal GA4 en España? ¿Qué permite la AEPD y qué cuesta incumplir la LSSI? Respuestas directas.",
    category: "Regulación",
    readTime: "5 min",
  },
  "is-matomo-gdpr-compliant": {
    title: "¿Matomo cumple el RGPD?",
    description: "Matomo puede operar sin banner en Francia bajo los criterios de la CNIL, con las cookies puestas. Las seis condiciones, lo que esa configuración te cuesta en atribución, y por qué no viaja a Alemania.",
    category: "Regulación",
    readTime: "9 min",
  },
  "gdpr-eprivacy-analytics-legal-assessment": {
    title: "¿Tu analítica cumple de verdad el RGPD? Un análisis legal",
    description: "RGPD y ePrivacy son dos leyes distintas, y la analítica tiene que superar las dos para funcionar sin banner. El test legal y el veredicto por herramienta: GA4, Matomo, Plausible, Piwik PRO y Sealmetrics.",
    category: "Regulación",
    readTime: "9 min",
  },
  "ga4-alternatives-enterprise": {
    title: "7 alternativas a GA4 para equipos de eCommerce en 2026",
    description: "Compara 7 alternativas a GA4 para eCommerce: precio, captura de dato, cumplimiento UE y features. De GA360 a plataformas cookieless.",
    category: "Comparativas",
    readTime: "10 min",
  },

  "server-side-tracking-gdpr": {
    title: "Server-side tracking y RGPD: qué cambia y qué no",
    description: "El server-side cambia dónde se procesan los datos, no si necesitas consentimiento o base legal. Qué dicen ePrivacy, el RGPD y la CNIL, y qué sí puede cambiar.",
    category: "Regulación",
    readTime: "10 min",
  },
  "ga4-vs-piwik-pro-vs-sealmetrics": {
    title: "GA4 vs Piwik PRO vs Sealmetrics: cuál encaja en un equipo de marketing europeo",
    description: "Tres arquitecturas, no tres versiones de una herramienta. Precio, identificadores, qué pasa sin consentimiento, atribución, retención y dónde gana cada una.",
    category: "Comparativas",
    readTime: "11 min",
  },
  "last-click-vs-modelled-attribution": {
    title: "Último clic frente a atribución modelada: en qué acierta cada una",
    description: "La atribución basada en datos responde mejor pregunta en los recorridos que ve; el último clic, una más estrecha sin cookies. Cuándo usar cada una.",
    category: "Atribución",
    readTime: "10 min",
  },
  "consent-mode-measured-vs-modelled": {
    title: "Consent Mode: qué mide GA4 y qué modela",
    description: "Sin consentimiento, Consent Mode envía pings sin cookies y GA4 estima usuarios y sesiones por encima de un umbral. Qué es medido y qué es modelado.",
    category: "Calidad del dato",
    readTime: "9 min",
  },
  "meta-ads-conversions-vs-crm": {
    title: "Conversiones de Meta Ads frente al CRM: por qué nunca cuadran y cómo conciliarlas",
    description: "Meta cuenta las conversiones en las que sus anuncios pudieron influir; tu CRM, las que existen. Por qué difieren, qué significa cada hueco y un método semanal.",
    category: "Atribución",
    readTime: "9 min",
  },
  "measure-roas-after-cookie-consent": {
    title: "Cómo medir el ROAS después del consentimiento de cookies: un método en siete pasos",
    description: "El consentimiento empuja el ROAS en dos direcciones: la analítica se queda corta y las plataformas modelan y se atribuyen. Siete pasos hacia un ROAS fiable.",
    category: "Atribución",
    readTime: "10 min",
  },
  "why-ga4-shows-direct-none": {
    title: "Por qué GA4 muestra tanto tráfico (direct) / (none), y qué lo arregla",
    description: "(direct) / (none) en GA4 es un síntoma, no un canal. Las seis causas, cómo diagnosticarlas en tu propiedad y lo que arreglar la etiqueta no puede recuperar.",
    category: "Calidad del dato",
    readTime: "9 min",
  },
  "cookieless-analytics-for-ecommerce": {
    title: "Cómo mide el eCommerce europeo sus ingresos sin cookies",
    description: "Cómo mide un eCommerce europeo visitas, pedidos e ingresos por canal sin cookies ni seguimiento de usuarios, y cómo lo contrasta con Shopify, WooCommerce o Magento.",
    category: "eCommerce",
    readTime: "10 min",
  },
  "cookieless-analytics-for-dtc": {
    title: "Cómo miden las marcas DTC los ingresos de paid media sin cookies",
    description: "Qué es la analítica sin cookies, qué guarda y qué no, cómo convive con los píxeles publicitarios y qué revisa un DPO.",
    category: "eCommerce",
    readTime: "7 min",
  },
  "cookieless-analytics-for-hotels": {
    title: "Cómo cuadran los grupos hoteleros la venta directa con el PMS en 2026",
    description: "Cómo mide un grupo hotelero la venta directa por canal sin cookies, sin seguir a huéspedes y sin perder el origen en el motor de reservas, y cómo la contrasta con el PMS.",
    category: "Hoteles",
    readTime: "9 min",
  },
  "cookieless-analytics-explained": {
    title: "Analítica cookieless explicada: cómo medir sin cookies",
    description: "Las cookies están desapareciendo. Cómo funciona la analítica cookieless, qué cambia en tus datos y qué implica para el RGPD.",
    category: "Tecnología",
    readTime: "8 min",
  },
  "consent-banner-impact-on-analytics": {
    title: "Cómo los banners de consentimiento reducen lo que mide tu analítica",
    description: "En nuestra experiencia con clientes, entre el 40% y el 60% del tráfico no acepta cookies. El impacto real sobre atribución y revenue.",
    category: "Calidad del dato",
    readTime: "6 min",
  },
  "ga4-data-sampling-problem": {
    title: "Muestreo de datos en GA4: por qué tus números están mal",
    description: "GA4 aplica muestreo cuando el tráfico supera ciertos umbrales. Cómo funciona, por qué importa y qué puedes hacer.",
    category: "Calidad del dato",
    readTime: "7 min",
  },
  "why-ga4-misses-traffic": {
    title: "Por qué GA4 no ve parte de tu tráfico",
    description: "El rechazo de cookies, los bloqueadores y el navegador esconden a GA4 parte de tu tráfico. Según la tienda: en Incapto, Sealmetrics vio un 41% más de visitas.",
    category: "Calidad del dato",
    readTime: "7 min",
  },
  "gdpr-analytics-without-consent": {
    title: "Cuándo necesita banner la analítica: qué dicen el RGPD y la ePrivacy",
    description: "Cuándo puede la analítica quedar exenta del banner: base jurídica RGPD, criterios de la CNIL y requisitos técnicos.",
    category: "Regulación",
    readTime: "7 min",
  },

















};

const ES_TRANSLATED_SLUGS = new Set(Object.keys(ES_TRANSLATIONS));

export default function Page() {
  const posts = blogPosts
    .filter((p) => !p.draft)
    .map((p) => {
      const t = ES_TRANSLATIONS[p.slug];
      if (!t) return p;
      return { ...p, title: t.title, description: t.description, category: t.category, readTime: t.readTime };
    });
  return (
    <V5Page>
      <JsonLd data={collectionPageSchema({ name: "Blog", description: "Insights sobre analítica web, calidad de datos y medición privacy-first.", url: "/es/blog" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Blog", url: "/es/blog" }])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: posts.map((post, i) => ({
          "@type": "ListItem", position: i + 1,
          url: ES_TRANSLATED_SLUGS.has(post.slug)
            ? `https://sealmetrics.com/es/blog/${post.slug}/`
            : `https://sealmetrics.com/blog/${post.slug}/`,
          name: post.title,
        })),
      }} />

      <BlogIndexSignal locale="es" posts={posts} translatedSlugs={Array.from(ES_TRANSLATED_SLUGS)} />
    </V5Page>
  );
}
