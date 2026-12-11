"use client";

import Link from "next/link";
import { START_LABEL, START_PATH } from "@/lib/start";
import { SignalAnswer } from "@/components/v4/SignalAnswer";
import { pricingAnswer, pillarAnswerLabel } from "@/lib/content/pillar-answers";
import { Fragment, useState } from "react";
import { V5Page } from "@/components/v5";
import { PRICING, annualTotal, fmtPrice } from "@/lib/content/pricing";
import { pricingSignalFaqs, pricingConsentFaqLink } from "@/lib/content/pricing-signal";

type Locale = "en" | "es";
type Billing = "annual" | "monthly";

const comparison = [
  { category: ["Allowance", "Límite"], rows: [
    [["Human events / month", "Eventos humanos / mes"], "1M in total · free", "5M", "15M", "Unlimited"],
    [["Websites", "Webs"], "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
    [["Users and accounts", "Usuarios y cuentas"], "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
    [["Data retention", "Retención de datos"], "24 months", "24 months", "24 months", "24 months"],
  ]},
  { category: ["Analytics core", "Analítica core"], rows: [
    [["Aggregate cookieless measurement", "Medición agregada sin cookies"], true, true, true, true],
    [["Revenue attribution", "Atribución de ingresos"], true, true, true, true],
    [["Funnels and commercial events", "Embudos y eventos comerciales"], true, true, true, true],
    [["Full-resolution processing", "Procesamiento a resolución completa"], true, true, true, true],
    [["Recent-data availability", "Disponibilidad de dato reciente"], "Typically <2 min", "Typically <2 min", "Typically <2 min", "Typically <2 min"],
  ]},
  { category: ["Data and AI", "Datos e IA"], rows: [
    [["REST API and MCP server", "API REST y servidor MCP"], true, true, true, true],
    [["BigQuery export", "Export a BigQuery"], true, true, true, true],
    [["Webhooks", "Webhooks"], false, false, true, true],
  ]},
  { category: ["Governance and support", "Governance y soporte"], rows: [
    [["Audit logs", "Logs de auditoría"], false, false, true, true],
    [["Role-based access", "Acceso por roles"], "Basic", "Basic", "Advanced", "Full"],
    [["Isolated processing", "Procesamiento aislado"], false, false, false, true],
    [["Email support", "Soporte email"], false, true, true, true],
    [["Priority support", "Soporte prioritario"], false, false, true, true],
    [["Dedicated account manager", "Account manager dedicado"], false, false, false, true],
    [["Uptime SLA", "SLA de disponibilidad"], "—", "99.9%", "99.9%", "99.9%"],
  ]},
] as const;

const copy = {
  en: {
    home: "Home", breadcrumb: "Pricing", eyebrow: "Pricing · verified data on every plan · fixed prices",
    hero1: "The same data", hero2: "on every plan.", heroOutline: "You pay for humans, not bots.",
    heroBody: "Sealmetrics is a cookieless web analytics platform for eCommerce and hotel teams that need to attribute revenue and query their data with AI assistants. Start free with 1M human events and connect your agent from day one. Every plan measures the same way: no cookies, no sampling, no modeling, updated in minutes. The price changes with volume, governance and support, never with the quality of the data.",
    heroPrimary: "Compare the plans", heroSecondary: START_LABEL.en, heroMicro: "First 1M events free, in total, no card · then a fixed plan · no per-event overage invoice",
    includedLine: ["Included on every plan, free start included:", "REST API, read-only MCP server, BigQuery export, unlimited users and sites, 24-month retention and DPA."],
    boardTitle: "Annual plan map", boardRows: [["Agentic", "€0", "1M human events in total"], ["Growth", "€499/mo", "5M human events"], ["Scale", "€899/mo", "15M human events"], ["Enterprise", "Custom", "Unlimited"]],
    boardFoot: "Annual prices · paid upfront · two months equivalent saved",
    plansTag: "Choose your plan", plansTitle: <>The same data on every plan.<br /><em>More volume and support as you grow.</em></>,
    plansBody: "Pick by monthly human events, then by the support and governance your team needs.",
    annual: "Annual", monthly: "Monthly", saving: "2 months equivalent saved", perMonth: "/mo", billedAnnually: "billed annually", custom: "Custom", free: "Free",
    plans: [
      { name:"Agentic", desc:"Where every account starts, from the web or from an MCP-capable AI assistant. No card; when the millionth event is used, you choose a plan.", events:"1M human events in total", features:["Every Growth feature", "MCP + API + BigQuery", "Unlimited sites and users", "Documentation-only support"], cta:START_LABEL.en, href:START_PATH.en, featured:false },
      { name:"Growth", desc:"For a team establishing a complete commercial baseline.", events:"5M human events / month", features:["Email support", "Full API and exports", "First 1M events free"], cta:START_LABEL.en, href:START_PATH.en, featured:false },
      { name:"Scale", desc:"For growing eCommerce teams with higher volume and governance needs.", events:"15M human events / month", features:["Webhooks and audit logs", "Priority support", "Guided onboarding"], cta:START_LABEL.en, href:START_PATH.en, featured:true },
      { name:"Enterprise", desc:"For portfolio brands and regulated operating environments.", events:"Unlimited human events", features:["Isolated processing", "Dedicated account manager"], cta:"Book an enterprise review", href:"/demo/", featured:false },
    ],
    chosen: "Most chosen by eCommerce", includedTag:"Included from the free start", includedTitle:<>Everything your agent needs,<br /><em>from the first event.</em></>,
    includedBody:"Every plan, the free first million included, gets the full measurement, revenue attribution, the MCP server, the API and BigQuery: everything needed to check your revenue against your orders. Scale and Enterprise add operating controls, never more accurate data.",
    included:["Unlimited websites and users","Conversion and microconversion properties","24-month retention","Funnels and portfolio view","REST API, read-only MCP and BigQuery","DPA included","EU-hosted visitor data path"],
    trafficTag:"What consumes the allowance", trafficTitle:<>Humans count.<br /><em>Noise does not.</em></>, trafficBody:"The commercial meter is based on detected human events. Traditional bots are filtered out before they count: they neither consume that allowance nor appear in reports.",
    trafficHeaders:["Traffic type","Measured","Consumes allowance","Reporting"], trafficRows:[["Human interactions","Yes","Yes","Core reports"],["Traditional bots","Filtered","No","Not reported"]],
    comparisonTag:"Full plan comparison", comparisonTitle:<>Every plan,<br /><em>side by side.</em></>, comparisonBody:"What changes from plan to plan, and what never does: the data.",
    agentic:"Agentic", growth:"Growth", scale:"Scale", enterprise:"Enterprise", feature:"Capability", yes:"Included", no:"—",
    policyTag:"How the plan adapts", policyTitle:<>No surprise line item<br /><em>after a traffic spike.</em></>, policyBody:"Collection continues during an overage. The plan changes only when the higher volume is sustained under the published policy.",
    policy:[["80%","Usage notice","An informational email before the allowance is reached."],["100%","Dashboard signal","The account shows that the monthly allowance has been reached."],["2 months","Sustained overage","Growth moves to Scale after notice, with no proration: the Scale price applies from the next invoice."],["Annual","No mid-year invoice","On an annual plan, the Scale price is charged from the renewal, never as a variable event charge."]],
    faqTag:"Pricing questions", faqTitle:<>Direct answers.<br /><em>No fine print.</em></>, faqBody:"The commercial conditions buyers usually need before approving a plan.",
    finalTag:"Choose from evidence", finalTitle:<>See your own data first.<br /><em>Then choose the plan.</em></>, finalBody:"Connect Sealmetrics to your assistant, create the account there and check the numbers against your own orders. Then choose the plan from the traffic you actually measured.", finalPrimary:START_LABEL.en, finalSecondary:"Review the product",
  },
  es: {
    home: "Inicio", breadcrumb: "Precios", eyebrow: "Precios · dato verificado en todos los planes · precio fijo",
    hero1: "El mismo dato", hero2: "en todos los planes.", heroOutline: "Pagas por humanos, no por bots.",
    heroBody: "Sealmetrics es una plataforma de analítica web sin cookies para equipos de eCommerce y hoteles que necesitan atribuir ingresos y consultar sus datos con asistentes de IA. Empieza gratis con 1M de eventos humanos y conecta tu agente desde el primer día. Todos los planes miden igual: sin cookies, sin muestreo, sin modelado y actualizado en minutos. El precio cambia con el volumen, el governance y el soporte, nunca con la calidad del dato.",
    heroPrimary: "Compara los planes", heroSecondary: START_LABEL.es, heroMicro: "1M de eventos gratis, en total, sin tarjeta · después un plan fijo · sin factura variable por evento",
    includedLine: ["Incluido en todos los planes, también en el inicio gratis:", "API REST, servidor MCP de solo lectura, exportación a BigQuery, usuarios y webs ilimitados, retención de 24 meses y DPA."],
    boardTitle: "Mapa de planes anuales", boardRows: [["Agentic", "0€", "1M eventos humanos en total"], ["Growth", "499€/mes", "5M eventos humanos"], ["Scale", "899€/mes", "15M eventos humanos"], ["Enterprise", "A medida", "Ilimitados"]],
    boardFoot: "Precios anuales · pago adelantado · ahorro equivalente a dos meses",
    plansTag: "Elige tu plan", plansTitle: <>El mismo dato en todos los planes.<br /><em>Más volumen y soporte cuando creces.</em></>,
    plansBody: "Elige por eventos humanos al mes y, después, por el soporte y el governance que necesita tu equipo.",
    annual: "Anual", monthly: "Mensual", saving: "Ahorro equivalente a 2 meses", perMonth: "/mes", billedAnnually: "facturado anualmente", custom: "A medida", free: "Gratis",
    plans: [
      { name:"Agentic", desc:"Donde empieza cada cuenta, desde la web o desde un asistente de IA compatible con MCP. Sin tarjeta; al consumir el millón de eventos, eliges plan.", events:"1M eventos humanos en total", features:["Todas las funciones de Growth", "MCP + API + BigQuery", "Webs y usuarios ilimitados", "Soporte sólo por documentación"], cta:START_LABEL.es, href:START_PATH.es, featured:false },
      { name:"Growth", desc:"Para un equipo que establece una base comercial completa.", events:"5M eventos humanos / mes", features:["Soporte email", "API completa y exports", "1M de eventos gratis"], cta:START_LABEL.es, href:START_PATH.es, featured:false },
      { name:"Scale", desc:"Para equipos eCommerce en crecimiento con más volumen y governance.", events:"15M eventos humanos / mes", features:["Webhooks y logs de auditoría", "Soporte prioritario", "Onboarding guiado"], cta:START_LABEL.es, href:START_PATH.es, featured:true },
      { name:"Enterprise", desc:"Para portfolios de marcas y entornos operativos regulados.", events:"Eventos humanos ilimitados", features:["Procesamiento aislado", "Account manager dedicado"], cta:"Reserva una revisión enterprise", href:"/es/demo/", featured:false },
    ],
    chosen: "El más elegido por eCommerce", includedTag:"Incluido desde el inicio gratis", includedTitle:<>Todo lo que necesita tu agente,<br /><em>desde el primer evento.</em></>,
    includedBody:"Cada plan, también el primer millón gratis, tiene la medición completa, la atribución de ingresos, el servidor MCP, la API y BigQuery: todo lo necesario para cotejar tus ingresos con tus pedidos. Scale y Enterprise añaden controles operativos, nunca un dato más preciso.",
    included:["Webs y usuarios ilimitados","Propiedades de conversión y microconversión","Retención de 24 meses","Embudos y vista de portfolio","API REST, MCP de solo lectura y BigQuery","DPA incluido","Ruta del dato de visitante alojada en la UE"],
    trafficTag:"Qué consume el límite", trafficTitle:<>Los humanos cuentan.<br /><em>El ruido no.</em></>, trafficBody:"El contador comercial se basa en eventos humanos detectados. Los bots tradicionales se filtran antes de contar: no consumen ese límite ni aparecen en los informes.",
    trafficHeaders:["Tipo de tráfico","Medición","Consume límite","Reporting"], trafficRows:[["Interacciones humanas","Sí","Sí","Informes core"],["Bots tradicionales","Filtrados","No","No se informan"]],
    comparisonTag:"Comparación completa", comparisonTitle:<>Todos los planes,<br /><em>uno al lado del otro.</em></>, comparisonBody:"Qué cambia de un plan a otro, y qué no cambia nunca: el dato.",
    agentic:"Agentic", growth:"Growth", scale:"Scale", enterprise:"Enterprise", feature:"Capacidad", yes:"Incluido", no:"—",
    policyTag:"Cómo se adapta el plan", policyTitle:<>Sin una línea sorpresa<br /><em>tras un pico de tráfico.</em></>, policyBody:"La captura continúa durante un exceso. El plan sólo cambia cuando el volumen superior se mantiene bajo la política publicada.",
    policy:[["80%","Aviso de uso","Un email informativo antes de alcanzar el límite."],["100%","Señal en dashboard","La cuenta indica que se ha alcanzado el límite mensual."],["2 meses","Exceso sostenido","Growth pasa a Scale tras aviso y sin prorrateo: el precio de Scale se aplica desde la siguiente factura."],["Anual","Sin factura a mitad de año","En un plan anual, el precio de Scale se cobra a partir de la renovación, nunca como cargo variable por evento."]],
    faqTag:"Preguntas de precio", faqTitle:<>Respuestas directas.<br /><em>Sin letra pequeña.</em></>, faqBody:"Las condiciones comerciales que suelen necesitarse antes de aprobar un plan.",
    finalTag:"Elige desde la evidencia", finalTitle:<>Primero ve tus datos.<br /><em>Después elige plan.</em></>, finalBody:"Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y coteja las cifras con tus propios pedidos. Después elige el plan con el tráfico que de verdad has medido.", finalPrimary:START_LABEL.es, finalSecondary:"Revisa el producto",
  },
} as const;

function Arrow() { return <span aria-hidden="true">↗</span>; }

function planPrice(name: string, billing: Billing, locale: Locale) {
  if (name === "Agentic") return { price: locale === "es" ? "0€" : "€0", sub: copy[locale].free };
  if (name === "Enterprise") return { price: copy[locale].custom, sub: locale === "es" ? "Contrato anual personalizado" : "Tailored annual contract" };
  const plan = name === "Growth" ? PRICING.growth : PRICING.scale;
  const value = billing === "annual" ? plan.annual : plan.monthly;
  return { price: fmtPrice(value, locale), sub: billing === "annual" ? `${fmtPrice(annualTotal(plan.annual), locale)} · ${copy[locale].billedAnnually}` : copy[locale].monthly };
}

function Cell({ value, locale }: { value: string | boolean; locale: Locale }) {
  if (value === true) return <span className="sig-pricing-yes">{copy[locale].yes}</span>;
  if (value === false) return <span className="sig-pricing-no">{copy[locale].no}</span>;
  const translations: Record<string,string> = locale === "es" ? {"1M in total · free":"1M en total · gratis","Unlimited":"Ilimitados","24 months":"24 meses","Typically <2 min":"Normalmente <2 min","Add-on":"Add-on","Included":"Incluida","Basic":"Básico","Advanced":"Avanzado","Full":"Completo","Custom":"A medida"} : {};
  return <span>{translations[value] ?? value}</span>;
}

export function PricingSignal({ locale }: { locale: Locale }) {
  const [billing, setBilling] = useState<Billing>("annual");
  const t = copy[locale];
  const prefix = locale === "es" ? "/es" : "";

  return (
    <V5Page className="sig-pricing-page">
      <section className="sig-pricing-hero">
        <div className="sig-pricing-hero-copy">
          <nav className="sig-pricing-breadcrumbs" aria-label="Breadcrumb"><Link href={`${prefix}/`}>{t.home}</Link><span>/</span><span>{t.breadcrumb}</span></nav>
          <p className="sig-pricing-eyebrow"><span>{t.eyebrow}</span></p>
          <h1>{t.hero1}<br />{t.hero2}<br /><em>{t.heroOutline}</em></h1>
          <p className="sig-pricing-hero-body">{t.heroBody}</p>
          <div data-md="skip" className="sig-pricing-actions"><a className="sig-pricing-button sig-pricing-button-acid" href="#plans">{t.heroPrimary} <Arrow /></a><Link className="sig-pricing-text-link" href={START_PATH[locale]}>{t.heroSecondary} →</Link></div>
          <p className="sig-pricing-micro">{t.heroMicro}</p>
          <p className="sig-pricing-included"><strong>{t.includedLine[0]}</strong> {t.includedLine[1]}</p>
        </div>
        <div className="sig-pricing-board"><div className="sig-pricing-module-top"><span>{t.boardTitle}</span><span>EUR · VAT EXCL.</span></div>{t.boardRows.map(([name,price,events])=><div key={name}><strong>{name}</strong><b>{price}</b><span>{events}</span></div>)}<p>{t.boardFoot}</p></div>
      </section>

      <section className="sig-pricing-plans" id="plans">
        <div className="sig-pricing-section-head"><div><p className="sig-pricing-tag">{t.plansTag}</p><h2>{t.plansTitle}</h2></div><p>{t.plansBody}</p></div>
        <div className="sig-pricing-billing" role="group" aria-label={locale === "es" ? "Periodo de facturación" : "Billing period"}><button type="button" aria-pressed={billing==="annual"} onClick={()=>setBilling("annual")}>{t.annual}<span>{t.saving}</span></button><button type="button" aria-pressed={billing==="monthly"} onClick={()=>setBilling("monthly")}>{t.monthly}</button></div>
        <div className="sig-pricing-plan-grid">{t.plans.map(plan=>{const shown=planPrice(plan.name,billing,locale);return <article className={plan.featured?"sig-pricing-plan-featured":""} key={plan.name}>{plan.featured&&<span className="sig-pricing-chosen">{t.chosen}</span>}<header><h3>{plan.name}</h3><p>{plan.desc}</p></header><div className="sig-pricing-price"><strong>{shown.price}</strong>{!(["Agentic","Enterprise"].includes(plan.name))&&<span>{t.perMonth}</span>}<small>{shown.sub}</small></div><b className="sig-pricing-events">{plan.events}</b><ul>{plan.features.map(f=><li key={f}>— {f}</li>)}</ul>{plan.href.startsWith("http")?<a data-md="skip" className="sig-pricing-plan-cta" href={plan.href}>{plan.cta} <Arrow /></a>:<Link data-md="skip" className="sig-pricing-plan-cta" href={plan.href}>{plan.cta} <Arrow /></Link>}</article>})}</div>
      </section>

      <section className="sig-pricing-included"><div className="sig-pricing-section-head"><div><p className="sig-pricing-tag sig-pricing-tag-light">{t.includedTag}</p><h2>{t.includedTitle}</h2></div><p>{t.includedBody}</p></div><div className="sig-pricing-included-grid">{t.included.map((item,i)=><div key={item}><span>0{i+1}</span><p>{item}</p></div>)}</div></section>

      <section className="sig-pricing-traffic"><div className="sig-pricing-section-head"><div><p className="sig-pricing-tag">{t.trafficTag}</p><h2>{t.trafficTitle}</h2></div><p>{t.trafficBody}</p></div><div className="sig-pricing-table-wrap"><table><thead><tr>{t.trafficHeaders.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{t.trafficRows.map(row=><tr key={row[0]}>{row.map((cell,i)=>i===0?<th scope="row" key={`${row[0]}-${i}`}>{cell}</th>:<td key={`${row[0]}-${i}`}>{cell}</td>)}</tr>)}</tbody></table></div></section>

      <section className="sig-pricing-comparison"><div className="sig-pricing-section-head"><div><p className="sig-pricing-tag">{t.comparisonTag}</p><h2>{t.comparisonTitle}</h2></div><p>{t.comparisonBody}</p></div><div className="sig-pricing-table-label"><span>{locale === "es" ? "Matriz de capacidades" : "Capability matrix"}</span><span>{locale === "es" ? "Scale destacado como referencia" : "Scale highlighted as the reference"}</span></div><div className="sig-pricing-table-wrap sig-pricing-comparison-table"><table><thead><tr><th>{t.feature}<small>{locale === "es" ? "Qué cambia por plan" : "What changes by plan"}</small></th><th>{t.agentic}<small>{t.free}</small></th><th>{t.growth}<small>5M</small></th><th className="sig-pricing-reference">{t.scale}<small>{t.chosen}</small></th><th>{t.enterprise}<small>{locale === "es" ? "A medida" : "Custom"}</small></th></tr></thead><tbody>{comparison.map(section=><Fragment key={section.category[0]}><tr className="sig-pricing-category"><th colSpan={5}><span>{section.category[locale==="es"?1:0]}</span></th></tr>{section.rows.map(([label,a,g,s,e])=><tr key={label[0]}><th scope="row">{label[locale==="es"?1:0]}</th><td><Cell value={a} locale={locale}/></td><td><Cell value={g} locale={locale}/></td><td><Cell value={s} locale={locale}/></td><td><Cell value={e} locale={locale}/></td></tr>)}</Fragment>)}</tbody></table></div><p className="sig-pricing-table-note">{locale === "es" ? "Todos los planes conservan la misma arquitectura de medición. La diferencia es el límite operativo, la gobernanza y el soporte." : "Every plan keeps the same measurement architecture. The operating allowance, governance and support are what change."}</p></section>

      <section className="sig-pricing-policy"><div className="sig-pricing-section-head"><div><p className="sig-pricing-tag sig-pricing-tag-light">{t.policyTag}</p><h2>{t.policyTitle}</h2></div><p>{t.policyBody}</p></div><div className="sig-pricing-policy-grid">{t.policy.map(([number,title,body])=><article key={number}><strong>{number}</strong><h3>{title}</h3><p>{body}</p></article>)}</div></section>

      <SignalAnswer label={pillarAnswerLabel[locale]}>{pricingAnswer[locale]}</SignalAnswer>

      <section className="sig-pricing-faq"><div className="sig-pricing-section-head"><div><p className="sig-pricing-tag">{t.faqTag}</p><h2>{t.faqTitle}</h2></div><p>{t.faqBody}</p></div><div className="sig-pricing-faq-list">{pricingSignalFaqs[locale].map(([q,a],i)=><details key={q}><summary><span>{String(i+1).padStart(2,"0")}</span>{q}<b>+</b></summary><p>{a}{q===pricingConsentFaqLink[locale].question && <> <Link href={pricingConsentFaqLink[locale].href}>{pricingConsentFaqLink[locale].label}</Link>.</>}</p></details>)}</div></section>

      <section className="sig-pricing-final"><p className="sig-pricing-tag">{t.finalTag}</p><h2>{t.finalTitle}</h2><p>{t.finalBody}</p><div data-md="skip" className="sig-pricing-actions"><Link className="sig-pricing-button sig-pricing-button-dark" href={START_PATH[locale]}>{t.finalPrimary} <Arrow /></Link><Link className="sig-pricing-text-link" href={`${prefix}/product/`}>{t.finalSecondary} →</Link></div></section>
    </V5Page>
  );
}
