/** Visible "updated" date and WebPage dateModified on /pricing and /es/pricing. Keep them equal; bump on every content change. */
export const PRICING_DATE_MODIFIED = "2026-12-11";

export const pricingSignalFaqs = {
  en: [
    ["What counts as a human event?", "A real visitor interaction such as a pageview, click, conversion, form submission or add-to-cart. Traditional bots are filtered out and do not count toward the human-event allowance."],
    ["What happens if I exceed my event allowance?", "Collection does not stop, throttle or start sampling. Growth moves to Scale only after two consecutive non-forgiven overage months and with notice; Scale customers are contacted to discuss Enterprise."],
    ["Do visitors need to accept cookies to be counted?", "Sealmetrics uses no cookies and stores nothing on the device, so where audience measurement does not require consent, visitors who decline the banner are still counted. Whether that applies depends on your authority and on what you measure. The same holds on every plan."],
    ["Is there a free trial?", "There is no time-limited trial. Every account starts with 1M human events free — in total over the life of the account, not per month — and no card. The allowance does not expire: when the millionth event is used, whether that takes a week or a year, measurement pauses until you choose a plan. Nothing is charged automatically."],
    ["Is there a free plan?", "Yes. Agentic is the free start: 1M human events in total, over the life of the account and not per month, with no card and the same features as Growth. Support is documentation only."],
    ["What happens when I reach 1M events?", "Measurement pauses until you choose a plan. Nothing is charged automatically: billing starts only when you pick a plan and enter a payment method."],
    ["Does Sealmetrics export to BigQuery?", "Yes. BigQuery export is included on every plan, the free start too; you pay Google for storage and queries. The dataset sits in your own Google project, in the EU or the US region you choose, and syncs hourly or daily (daily by default)."],
    ["Can I connect Sealmetrics to ChatGPT or Claude?", "Yes. The hosted MCP server is read-only, has 42 tools and needs no install: you add one URL to Claude, ChatGPT, Cursor, Codex or VS Code. It is included on every plan, the free start too."],
    ["Are all analytics capabilities included?", "Core analytics, revenue attribution, API, read-only MCP and BigQuery are included on every plan, Agentic included: the free first million has the same features as Growth. Growth adds email support. Scale adds webhooks, audit logs and priority support. Enterprise adds isolated processing and dedicated governance."],
    ["What is the Agentic Package?", "The free starting tier, opened from the web or provisioned from an MCP-capable assistant. It has the same features as Growth, for up to 1M human events in total, with documentation-only support and no card. Once the million is used, measurement pauses until you choose a plan; nothing is charged automatically."],
    ["Can I change billing period?", "Yes. Annual billing is paid upfront and prices the year at the equivalent of ten monthly payments. A monthly-to-annual change starts on the next billing cycle."],
    ["Can I downgrade when traffic falls?", "Yes. If usage stays below half of the current allowance for at least three months, Sealmetrics can suggest a lower plan. Nothing changes without your action."],
    ["Do you charge per-event overages?", "No. There is no variable per-event line item. Sustained growth moves the account to the next fixed plan under the published overage policy."],
    ["How do I pay, and can I get a refund?", "Cards at checkout, and SEPA Direct Debit on any plan by writing to billing@sealmetrics.com. Plans are not refunded, monthly or annual: a cancelled plan runs to the end of the period already paid, and a plan change carries no proration."],
  ],
  es: [
    ["¿Qué cuenta como evento humano?", "Una interacción real: pageview, clic, conversión, envío de formulario o add-to-cart. Los bots tradicionales se filtran y no consumen el límite de eventos humanos."],
    ["¿Qué pasa si supero el límite de eventos?", "La captura no se detiene, limita ni empieza a muestrear. Growth pasa a Scale sólo tras dos meses consecutivos de exceso no perdonado y con aviso; con Scale te contactamos para valorar Enterprise."],
    ["¿Hace falta que el visitante acepte cookies para contarlo?", "Sealmetrics no usa cookies ni guarda nada en el dispositivo, así que donde la medición de audiencia no necesita consentimiento, quien rechaza el banner se sigue contando. Que eso se aplique depende de tu autoridad y de lo que midas. Es igual en todos los planes."],
    ["¿Hay prueba gratuita?", "No hay una prueba con fecha de caducidad. Cada cuenta empieza con 1M de eventos humanos gratis — en total durante la vida de la cuenta, no al mes — y sin tarjeta. El saldo no caduca: cuando se consume el millón, tarde una semana o un año, la medición se pausa hasta que eliges plan. No se cobra nada automáticamente."],
    ["¿Hay un plan gratuito?", "Sí. Agentic es el inicio gratuito: 1M de eventos humanos en total, durante toda la vida de la cuenta y no por mes, sin tarjeta y con las mismas funciones que Growth. El soporte es solo la documentación."],
    ["¿Qué pasa cuando llego a 1M de eventos?", "La medición se pausa hasta que elijas un plan. No se cobra nada automáticamente: la facturación empieza solo cuando eliges plan e introduces un método de pago."],
    ["¿Sealmetrics exporta a BigQuery?", "Sí. La exportación a BigQuery está incluida en todos los planes, también en el inicio gratuito; el almacenamiento y las consultas los pagas a Google. El dataset está en tu propio proyecto de Google, en la región de la UE o de EE. UU. que elijas, y se sincroniza cada hora o cada día (por defecto, cada día)."],
    ["¿Puedo conectar Sealmetrics a ChatGPT o Claude?", "Sí. El servidor MCP alojado es de solo lectura, tiene 42 herramientas y no requiere instalación: añades una URL a Claude, ChatGPT, Cursor, Codex o VS Code. Está incluido en todos los planes, también en el inicio gratuito."],
    ["¿Están incluidas todas las capacidades analíticas?", "Analítica core, atribución de ingresos, API, MCP de solo lectura y BigQuery están incluidos en todos los planes, también en Agentic: el primer millón gratis tiene las mismas funciones que Growth. Growth añade soporte por email. Scale añade webhooks, logs de auditoría y soporte prioritario. Enterprise añade procesamiento aislado y governance dedicada."],
    ["¿Qué es el Agentic Package?", "El tier gratuito de inicio, abierto desde la web o aprovisionado desde un asistente compatible con MCP. Tiene las mismas funciones que Growth, hasta 1M de eventos humanos en total, con soporte sólo por documentación y sin tarjeta. Consumido el millón, la medición se pausa hasta que eliges plan; no se cobra nada automáticamente."],
    ["¿Puedo cambiar el periodo de facturación?", "Sí. La facturación anual se paga por adelantado y equivale a diez mensualidades. El cambio de mensual a anual empieza en el siguiente ciclo."],
    ["¿Puedo bajar de plan si cae el tráfico?", "Sí. Si el uso permanece por debajo de la mitad del límite durante al menos tres meses, Sealmetrics puede proponerte un plan inferior. Nada cambia sin tu acción."],
    ["¿Cobráis excesos por evento?", "No. No existe una línea variable por evento. El crecimiento sostenido mueve la cuenta al siguiente plan fijo bajo la política de exceso publicada."],
    ["¿Cómo se paga y hay reembolsos?", "Con tarjeta en el checkout, y con adeudo SEPA en cualquier plan escribiendo a billing@sealmetrics.com. Los planes no se reembolsan, ni mensuales ni anuales: si cancelas, el plan sigue hasta el final del periodo ya pagado, y un cambio de plan no se prorratea."],
  ],
} as const;

export const pricingSignalFaqItems = {
  en: pricingSignalFaqs.en.map(([question, answer]) => ({ question, answer })),
  es: pricingSignalFaqs.es.map(([question, answer]) => ({ question, answer })),
};

/** The FAQ answer that ends on a link to the consent explainer (rendered by PricingSignal). */
export const pricingConsentFaqLink = {
  en: { question: "Do visitors need to accept cookies to be counted?", label: "What the consent rules ask, and how Sealmetrics is built", href: "/when-is-consent-required/" },
  es: { question: "¿Hace falta que el visitante acepte cookies para contarlo?", label: "Qué exige la norma y cómo está hecho Sealmetrics", href: "/es/cuando-hace-falta-consentimiento/" },
} as const;
