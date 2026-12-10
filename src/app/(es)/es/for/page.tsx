import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { getAlternatesEs } from "@/lib/i18n/navigation";
import { FinalCtaSharedV3 } from "@/components/sections/v3/FinalCtaSharedV3";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Sealmetrics por equipo — Roles e industrias",
  description: "Páginas dedicadas para CMOs, CTOs, DPOs y 9 verticales. Honestos sobre a quién encaja, con resultados concretos para cada uno.",
  openGraph: {
    title: "Sealmetrics para cada equipo",
    description: "Páginas dedicadas para cada rol e industria.",
    type: "website",
    locale: "es_ES",
    images: [ogImage("/es/for/")],
    url: "https://sealmetrics.com/es/for/",
    siteName: "Sealmetrics",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Sealmetrics para cada equipo",
    description: "Páginas dedicadas para cada rol e industria.",
    images: [ogImage("/es/for/")],
  },
  alternates: { canonical: "https://sealmetrics.com/es/for/", languages: getAlternatesEs("/for") },
};

const roles = [
  { slug: "cmo", name: "CMOs", tagline: "Primero el total con finanzas, después el reparto por canal." },
  { slug: "cto", name: "CTOs e ingeniería", tagline: "Un script de 2,2 KB, nada en el dispositivo y los datos tras una API." },
  { slug: "dpo", name: "DPOs y legal", tagline: "La revisión del proveedor con el DPA: datos, conservación, subencargados." },
];

const industries = [
  { slug: "ecommerce", name: "eCommerce", tagline: "Tu tienda sabe qué se vendió. Mira qué canales y productos lo vendieron." },
  { slug: "hotels", name: "Hoteles y travel", tagline: "Palladium detectó un 35% de reservas de GA4 sin canal. Mira las tuyas." },
  { slug: "saas", name: "SaaS", tagline: "Registros y pruebas por canal, medidos sin pérdida por consentimiento." },
  { slug: "multi-brand-retailers", name: "Retail multimarca", tagline: "Todas las marcas medidas con un mismo método, para que el grupo pueda compararlas." },
  { slug: "agencies", name: "Agencias", tagline: "Una capa medida que posee el cliente y en la que trabaja todo tu equipo." },
  { slug: "media", name: "Medios y publishers", tagline: "Lectores contados sin cookies, desde un subdominio propio." },
  { slug: "finance", name: "Finanzas y banca", tagline: "Solicitudes por canal, con los documentos que pide una revisión." },
  { slug: "healthcare", name: "Salud", tagline: "Solicitudes de cita por canal, en agregado y sin cookies." },
  { slug: "education", name: "Educación", tagline: "Consultas y solicitudes por canal, sin identificadores persistentes." },
];

export default function Page() {
  const allItems = [...roles, ...industries].map((i) => ({ name: i.name, url: `/es/for/${i.slug}` }));
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Para" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Para", url: "/es/for" }])} />
      <JsonLd data={itemListSchema({
        name: "Sealmetrics por rol e industria",
        description: "Páginas dedicadas de Sealmetrics para CMOs, CTOs, DPOs y 9 verticales.",
        url: "/es/for",
        items: allItems,
      })} />

      <section className="relative overflow-hidden bg-paper pt-28 md:pt-32 pb-16">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] text-center">
          <span className="eyebrow mb-5" style={{ display: "inline-flex", justifyContent: "center" }}>Para cada equipo</span>
          <h1 className="h-display mx-auto mt-5" style={{ maxWidth: "22ch" }}>
            Sealmetrics para <em>tu equipo.</em>
          </h1>
          <p className="text-muted-light mt-8 mx-auto max-w-[62ch] leading-[1.55]" style={{ fontSize: "var(--text-lede)" }}>
            Páginas específicas para cada rol e industria. Dolores concretos, resultados medibles, honestos sobre cuándo no somos el encaje.
          </p>
        </div>
      </section>

      <section className="bg-paper border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className="font-mono text-label font-bold uppercase tracking-[0.12em] text-muted-light mb-6">Por rol</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {roles.map((r) => (
              <Link key={r.slug} href={`/es/for/${r.slug}`} className="group block bg-paper-white border border-line-light rounded-card p-6 no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
                <h3 className="text-lede font-semibold tracking-[-0.015em] text-ink mb-2 group-hover:text-acid-ink transition-colors">
                  Para {r.name}
                </h3>
                <p className="text-small leading-[1.55] text-muted-light">{r.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-white border-t border-line-light py-16 sm:py-20">
        <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
          <h2 className="font-mono text-label font-bold uppercase tracking-[0.12em] text-muted-light mb-6">Por industria</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {industries.map((i) => (
              <Link key={i.slug} href={`/es/for/${i.slug}`} className="group block bg-paper-white border border-line-light rounded-card p-6 no-underline transition-all hover:border-line-light-2 hover:-translate-y-0.5">
                <h3 className="text-body font-semibold tracking-[-0.015em] text-ink mb-2 group-hover:text-acid-ink transition-colors">
                  Para {i.name}
                </h3>
                <p className="text-small leading-[1.55] text-muted-light">{i.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSharedV3
        locale="es"
        titleEn={<>Not sure which fits?</>}
        titleEs={<>¿No sabes cuál encaja? <em className="italic-accent">Hablemos.</em></>}
        ledeEn="Connect Sealmetrics to your assistant and create the account there. No card; the first million human events are free, in total."
        ledeEs="Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y mira la brecha en tu propia web. Sin tarjeta; el primer millón de eventos humanos es gratis, en total."
      />
    </V5Page>
  );
}
