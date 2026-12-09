import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Términos del Servicio — Sealmetrics",
  description: "Términos del Servicio de Sealmetrics (v2.2): planes, facturación, uso aceptable, propiedad de los datos, responsabilidad y terminación.",
  openGraph: {
    title: "Términos del Servicio — Sealmetrics",
    description: "Condiciones de uso de la plataforma: planes, facturación, uso aceptable, propiedad de los datos, responsabilidad y terminación.",
    url: "https://sealmetrics.com/es/terms/",
    siteName: "Sealmetrics",
    type: "website",
    locale: "es_ES",
    images: [ogImage("/es/terms/")],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Términos del Servicio — Sealmetrics",
    description: "Condiciones de uso de la plataforma: planes, facturación, uso aceptable, propiedad de los datos, responsabilidad y terminación.",
    images: [ogImage("/es/terms/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/es/terms/",
    languages: { en: "https://sealmetrics.com/terms/" },
  },
};

function H({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-serif text-[1.3rem] font-medium text-text-primary mb-3 mt-10 scroll-mt-28">
      {children}
    </h2>
  );
}
function H3({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="text-[1.02rem] font-semibold text-text-primary mt-6 mb-2 scroll-mt-28">
      {children}
    </h3>
  );
}
function H4({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h4 id={id} className="text-[0.98rem] font-semibold text-text-primary mt-5 mb-2 scroll-mt-28">
      {children}
    </h4>
  );
}

export default function TermsEsPage() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Términos del Servicio" }]} locale="es" />
      <JsonLd data={breadcrumbSchema([{ name: "Términos del Servicio", url: "/es/terms" }], "es")} />
    <section className="pt-12 pb-28 bg-white">
      <div className="max-w-[800px] mx-auto px-5 sm:px-8">
        <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-6">
          Legal
        </span>
        <h1 className="headline-hero mb-4">Términos del Servicio</h1>
        <p className="text-[0.9rem] text-text-tertiary mb-10">
          Versión 2.2 · Última actualización: 4 de diciembre de 2026 · En
          vigor para nuevos registros desde su publicación; para Clientes
          existentes, 30 días después de su notificación por email (Sección
          17.1) ·{" "}
          <a href="/terms/" className="underline">
            English version
          </a>{" "}
          · La versión española es la auténtica.
        </p>

        <div className="space-y-4 text-[0.95rem] leading-[1.75] text-text-secondary">
            <H id="índice">Índice</H>
            <ol className="list-decimal pl-5 space-y-2"><li><a href="#1-introducción-y-aceptación" className="underline">Introducción y Aceptación</a></li><li><a href="#2-definiciones" className="underline">Definiciones</a></li><li><a href="#3-descripción-del-servicio" className="underline">Descripción del Servicio</a></li><li><a href="#4-registro-y-cuentas" className="underline">Registro y Cuentas</a></li><li><a href="#5-planes-y-precios" className="underline">Planes y Precios</a></li><li><a href="#6-facturación-y-pagos" className="underline">Facturación y Pagos</a></li><li><a href="#7-uso-del-servicio" className="underline">Uso del Servicio</a></li><li><a href="#8-uso-aceptable" className="underline">Uso Aceptable</a></li><li><a href="#9-propiedad-intelectual" className="underline">Propiedad Intelectual</a></li><li><a href="#10-datos-y-privacidad" className="underline">Datos y Privacidad</a></li><li><a href="#11-confidencialidad" className="underline">Confidencialidad</a></li><li><a href="#12-disponibilidad-y-soporte" className="underline">Disponibilidad y Soporte</a></li><li><a href="#13-garantías-y-exenciones" className="underline">Garantías y Exenciones</a></li><li><a href="#14-limitación-de-responsabilidad" className="underline">Limitación de Responsabilidad</a></li><li><a href="#15-indemnización" className="underline">Indemnización</a></li><li><a href="#16-duración-y-terminación" className="underline">Duración y Terminación</a></li><li><a href="#17-modificaciones" className="underline">Modificaciones</a></li><li><a href="#18-disposiciones-generales" className="underline">Disposiciones Generales</a></li><li><a href="#19-ley-aplicable-y-jurisdicción" className="underline">Ley Aplicable y Jurisdicción</a></li><li><a href="#20-contacto" className="underline">Contacto</a></li></ol>
            <hr className="my-8 border-warm-100" />
            <H id="1-introducción-y-aceptación">1. Introducción y Aceptación</H>
            <H3 id="11-partes">1.1 Partes</H3>
            <p>Estos Términos del Servicio (en adelante, &quot;Términos&quot;) constituyen un acuerdo legal vinculante entre:</p>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Usted</strong> (el &quot;Cliente&quot;, &quot;Usuario&quot; o &quot;Usted&quot;), y</li><li><strong className="text-text-primary">Sealmetrics S.L.</strong>, con domicilio en Carrer de Tirso de Molina 36, 08940 Cornellà de Llobregat, Barcelona, España, CIF ESB70933239 (en adelante, &quot;Sealmetrics&quot;, &quot;Nosotros&quot; o &quot;la Empresa&quot;)</li></ul>
            <H3 id="12-aceptación">1.2 Aceptación</H3>
            <p>Al acceder, registrarse o utilizar los servicios de Sealmetrics, usted acepta quedar vinculado por estos Términos, nuestra <a href="/es/privacy/" className="underline">Política de Privacidad</a> y el <a href="/es/dpa/" className="underline">Acuerdo de Procesamiento de Datos</a>.</p>
            <p><strong className="text-text-primary">Si no está de acuerdo con estos Términos, no utilice el Servicio.</strong></p>
            <H3 id="13-capacidad-legal">1.3 Capacidad Legal</H3>
            <p>Al aceptar estos Términos, usted declara que:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Tiene capacidad legal para celebrar contratos vinculantes</li><li>Tiene al menos 18 años de edad</li><li>Si actúa en nombre de una empresa, tiene autoridad para vincular a dicha empresa</li><li>Cumplirá con todas las leyes aplicables en su uso del Servicio</li></ul>
            <H3 id="14-documentos-del-contrato">1.4 Documentos del Contrato</H3>
            <p>El contrato completo entre las partes está compuesto por:</p>
            <ol className="list-decimal pl-5 space-y-2"><li>Estos Términos del Servicio</li><li>La Política de Privacidad</li><li>El Acuerdo de Procesamiento de Datos (DPA)</li><li>Los términos específicos del Plan contratado</li><li>Cualquier acuerdo adicional firmado entre las partes</li></ol>
            <p>En caso de conflicto, prevalecerá el orden indicado, con una excepción: en materia de protección de datos prevalece siempre el DPA. Un acuerdo posterior firmado puede modificar expresamente a los anteriores.</p>
            <hr className="my-8 border-warm-100" />
            <H id="2-definiciones">2. Definiciones</H>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Término</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Definición</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Servicio</strong></td><td className="px-3 py-2 align-top">La plataforma de analítica web Sealmetrics, incluyendo el software, APIs, dashboard, documentación y funcionalidades asociadas</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Cliente</strong></td><td className="px-3 py-2 align-top">La persona física o jurídica que contrata el Servicio</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Usuario</strong></td><td className="px-3 py-2 align-top">Cualquier persona autorizada por el Cliente para acceder al Servicio</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Cuenta</strong></td><td className="px-3 py-2 align-top">El registro del Cliente en la plataforma que permite acceder al Servicio</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Sitio Web del Cliente</strong></td><td className="px-3 py-2 align-top">El/los sitio(s) web del Cliente donde se instala el código de tracking</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Datos de Analytics</strong></td><td className="px-3 py-2 align-top">Los datos de navegación recopilados por el Servicio en el Sitio Web del Cliente</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Visitante</strong></td><td className="px-3 py-2 align-top">Persona que navega por el Sitio Web del Cliente</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Código de Tracking</strong></td><td className="px-3 py-2 align-top">El fragmento de código JavaScript que se instala en el Sitio Web del Cliente</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Dashboard</strong></td><td className="px-3 py-2 align-top">La interfaz web donde el Cliente visualiza sus datos de analytics</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">API</strong></td><td className="px-3 py-2 align-top">La interfaz de programación que permite acceder a los datos programáticamente</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Plan</strong></td><td className="px-3 py-2 align-top">El nivel de servicio contratado (Free, Pro, Business, Enterprise)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Período de Facturación</strong></td><td className="px-3 py-2 align-top">El ciclo de facturación (mensual o anual)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">LENS</strong></td><td className="px-3 py-2 align-top">El motor de insights basado en inteligencia artificial</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Contenido del Cliente</strong></td><td className="px-3 py-2 align-top">Cualquier dato, información o material proporcionado por el Cliente</td></tr></tbody></table></div>
            <hr className="my-8 border-warm-100" />
            <H id="3-descripción-del-servicio">3. Descripción del Servicio</H>
            <H3 id="31-funcionalidades-principales">3.1 Funcionalidades Principales</H3>
            <p>Sealmetrics proporciona una plataforma de analítica web que incluye:</p>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Tracking de visitantes</strong>: Recopilación de datos de navegación mediante código JavaScript</li><li><strong className="text-text-primary">Dashboard de analytics</strong>: Visualización de métricas, gráficos e informes</li><li><strong className="text-text-primary">Seguimiento de conversiones</strong>: Registro de eventos y conversiones configurables</li><li><strong className="text-text-primary">Análisis de fuentes de tráfico</strong>: Identificación del origen de los visitantes</li><li><strong className="text-text-primary">LENS (Insights con IA)</strong>: Generación automática de insights y recomendaciones</li><li><strong className="text-text-primary">Chat conversacional</strong>: Asistente para consultar datos en lenguaje natural</li><li><strong className="text-text-primary">API de acceso</strong>: Integración programática con los datos</li><li><strong className="text-text-primary">Exportación de datos</strong>: Descarga de informes en diversos formatos</li></ul>
            <H3 id="32-funcionalidades-según-plan">3.2 Funcionalidades según Plan</H3>
            <p>Las funcionalidades disponibles varían según el Plan contratado. El detalle actualizado está disponible en <a href="/es/pricing/" className="underline">sealmetrics.com/pricing</a>.</p>
            <H3 id="33-modificaciones-del-servicio">3.3 Modificaciones del Servicio</H3>
            <p>Sealmetrics se reserva el derecho de:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Añadir nuevas funcionalidades sin coste adicional</li><li>Modificar funcionalidades existentes con previo aviso</li><li>Descontinuar funcionalidades con al menos 30 días de antelación</li><li>Realizar mantenimientos programados con aviso previo</li></ul>
            <p>Notificaremos los cambios significativos por email y/o en el Dashboard.</p>
            <hr className="my-8 border-warm-100" />
            <H id="4-registro-y-cuentas">4. Registro y Cuentas</H>
            <H3 id="41-creación-de-cuenta">4.1 Creación de Cuenta</H3>
            <p>Para utilizar el Servicio debe crear una Cuenta proporcionando:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Dirección de email válida</li><li>Nombre y apellidos o razón social</li><li>Contraseña segura</li><li>Información de facturación (para planes de pago)</li></ul>
            <H3 id="42-veracidad-de-la-información">4.2 Veracidad de la Información</H3>
            <p>Usted se compromete a:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Proporcionar información veraz, actual y completa</li><li>Mantener actualizada su información de cuenta</li><li>No suplantar la identidad de otra persona o entidad</li></ul>
            <H3 id="43-seguridad-de-la-cuenta">4.3 Seguridad de la Cuenta</H3>
            <p>Usted es responsable de:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Mantener la confidencialidad de sus credenciales</li><li>Todas las actividades realizadas bajo su Cuenta</li><li>Notificar inmediatamente cualquier uso no autorizado</li></ul>
            <p>Sealmetrics no será responsable de pérdidas derivadas del uso no autorizado de su Cuenta si usted no ha protegido adecuadamente sus credenciales.</p>
            <H3 id="44-múltiples-usuarios">4.4 Múltiples Usuarios</H3>
            <p>Según su Plan, puede invitar a otros Usuarios a su Cuenta:</p>
            <ul className="list-disc pl-5 space-y-2"><li>El Cliente es responsable de las acciones de todos sus Usuarios</li><li>Debe asignar roles y permisos apropiados</li><li>Debe revocar accesos cuando un Usuario ya no deba tenerlo</li></ul>
            <H3 id="45-una-cuenta-por-entidad">4.5 Una Cuenta por Entidad</H3>
            <p>Cada Cliente debe tener una única Cuenta. No está permitido crear múltiples cuentas para eludir límites del Plan o por cualquier otro motivo.</p>
            <hr className="my-8 border-warm-100" />
            <H id="5-planes-y-precios">5. Planes y Precios</H>
            <H3 id="51-planes-disponibles">5.1 Planes Disponibles</H3>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Plan</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Descripción</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Agentic</strong> (gratuito)</td><td className="px-3 py-2 align-top">Autoservicio con límite total de eventos humanos; dashboard completo, píxeles y MCP</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Growth</strong></td><td className="px-3 py-2 align-top">Suscripción mensual/anual con límite mensual de eventos humanos; MCP, BigQuery, API completa y LENS con clave propia (BYOK)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Scale</strong></td><td className="px-3 py-2 align-top">Suscripción mensual/anual con mayor límite de eventos; incluye IA privada gestionada (Seal AI) con tokens incluidos, webhooks y soporte prioritario</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Enterprise</strong></td><td className="px-3 py-2 align-top">Plan anual personalizado: eventos ilimitados, IA privada exclusiva, procesamiento aislado y gestor de cuenta dedicado</td></tr></tbody></table></div>
            <p>Add-on disponible: <strong className="text-text-primary">Private AI</strong> (paquetes de tokens de Seal AI) para los planes que no lo incluyen.</p>
            <p>Los detalles actualizados de cada Plan están en <a href="/es/pricing/" className="underline">sealmetrics.com/pricing</a>.</p>
            <H3 id="52-límites-de-uso">5.2 Límites de Uso</H3>
            <p>Cada Plan tiene límites de:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Eventos humanos mensuales o totales (según el Plan)</li><li>Acceso a funcionalidades (Seal AI/LENS, API, BigQuery, webhooks, etc.)</li></ul>
            <p>La retención de datos es fija e idéntica en todos los Planes (ver Política de Retención y Anexo 1 del DPA).</p>
            <p>Si excede los límites de su Plan:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Le notificaremos del exceso</li><li>Podrá actualizar a un Plan superior</li><li>El exceso continuado puede resultar en restricciones del Servicio</li></ul>
            <H3 id="53-cambios-de-plan">5.3 Cambios de Plan</H3>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Upgrade</strong>: Efectivo inmediatamente. Se prorratea el coste.</li><li><strong className="text-text-primary">Downgrade</strong>: Efectivo al inicio del siguiente período de facturación.</li><li><strong className="text-text-primary">Cancelación</strong>: Ver Sección 16 (Terminación).</li></ul>
            <H3 id="54-precios">5.4 Precios</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Los precios están publicados en nuestra web y pueden variar según el Plan</li><li>Los precios no incluyen impuestos aplicables (IVA, etc.)</li><li>Nos reservamos el derecho de modificar precios con antelación razonable</li><li>Los cambios de precio no afectan al período ya pagado</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="6-facturación-y-pagos">6. Facturación y Pagos</H>
            <H3 id="61-período-de-facturación">6.1 Período de Facturación</H3>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Mensual</strong>: Facturación el mismo día de cada mes</li><li><strong className="text-text-primary">Anual</strong>: Facturación una vez al año (con descuento aplicable)</li></ul>
            <H3 id="62-métodos-de-pago">6.2 Métodos de Pago</H3>
            <p>Aceptamos:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Tarjeta de crédito/débito (Visa, Mastercard, American Express)</li><li>Domiciliación bancaria SEPA (planes anuales, Enterprise)</li><li>Transferencia bancaria (Enterprise, previa aprobación)</li></ul>
            <H3 id="63-facturación-automática">6.3 Facturación Automática</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Los pagos se cargan automáticamente al método de pago registrado</li><li>Recibirá factura por email tras cada cargo</li><li>Las facturas están disponibles en el Dashboard</li></ul>
            <H3 id="64-impagos">6.4 Impagos</H3>
            <p>En caso de impago:</p>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Día</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Acción</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">0</td><td className="px-3 py-2 align-top">Intento de cobro fallido, notificación por email</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">3</td><td className="px-3 py-2 align-top">Segundo intento de cobro, recordatorio</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">7</td><td className="px-3 py-2 align-top">Tercer intento de cobro, aviso de suspensión</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">14</td><td className="px-3 py-2 align-top">Suspensión del Servicio (acceso solo lectura)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">30</td><td className="px-3 py-2 align-top">Terminación de la Cuenta y eliminación de datos</td></tr></tbody></table></div>
            <H3 id="65-disputas-de-facturación">6.5 Disputas de Facturación</H3>
            <p>Si considera que un cargo es incorrecto:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Contacte con billing@sealmetrics.com en un plazo de 30 días</li><li>Proporcione detalles del cargo disputado</li><li>Investigaremos y responderemos en 10 días hábiles</li><li>Si procede, emitiremos crédito en cuotas futuras</li></ul>
            <H3 id="66-reembolsos">6.6 Reembolsos</H3>
            <ul className="list-disc pl-5 space-y-2"><li>No se ofrecen reembolsos: los importes abonados no son reembolsables</li><li><strong className="text-text-primary">Errores de facturación</strong>: los cargos incorrectos se compensan mediante crédito en las siguientes cuotas del Servicio</li></ul>
            <H3 id="67-impuestos">6.7 Impuestos</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Los precios no incluyen IVA u otros impuestos</li><li>Se aplicará el IVA según la ubicación del Cliente</li><li>Los Clientes con NIF-IVA intracomunitario válido pueden solicitar exención</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="7-uso-del-servicio">7. Uso del Servicio</H>
            <H3 id="71-licencia-de-uso">7.1 Licencia de Uso</H3>
            <p>Sealmetrics le otorga una licencia limitada, no exclusiva, no transferible y revocable para:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Acceder y utilizar el Servicio según estos Términos</li><li>Instalar el Código de Tracking en sus Sitios Web</li><li>Visualizar y exportar sus Datos de Analytics</li><li>Utilizar la API según la documentación</li></ul>
            <H3 id="72-restricciones">7.2 Restricciones</H3>
            <p>Usted NO puede:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Sublicenciar, vender o transferir el acceso al Servicio</li><li>Modificar, descompilar o realizar ingeniería inversa del software</li><li>Utilizar el Servicio para fines ilegales</li><li>Interferir con el funcionamiento del Servicio</li><li>Acceder a datos de otros Clientes</li><li>Eludir medidas de seguridad o límites del Plan</li><li>Utilizar el Servicio para competir directamente con Sealmetrics</li></ul>
            <H3 id="73-instalación-del-código-de-tracking">7.3 Instalación del Código de Tracking</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Usted es responsable de instalar correctamente el Código de Tracking</li><li>Debe tener derecho legal a instalar código en el Sitio Web</li><li>Debe informar a los Visitantes en la política de privacidad del Sitio Web, conforme a la Sección 10.3 y la cláusula 5.1 del DPA</li><li>El Código debe instalarse según nuestra documentación</li></ul>
            <H3 id="74-uso-de-la-api">7.4 Uso de la API</H3>
            <ul className="list-disc pl-5 space-y-2"><li>El uso de la API está sujeto a límites de rate según su Plan</li><li>Debe proteger sus credenciales de API</li><li>No puede utilizar la API para crear un servicio competidor</li><li>Nos reservamos el derecho de modificar la API con previo aviso</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="8-uso-aceptable">8. Uso Aceptable</H>
            <H3 id="81-obligaciones-del-cliente">8.1 Obligaciones del Cliente</H3>
            <p>Usted se compromete a:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Cumplir todas las leyes aplicables, incluyendo RGPD y ePrivacy</li><li>Obtener el consentimiento de los Visitantes cuando la normativa aplicable al Sitio Web lo exija</li><li>Tener una política de privacidad que describa fielmente el tratamiento que realiza el Servicio, sin calificar de &quot;anónimos&quot; los datos tratados (Sección 10.3 y cláusula 5.1 del DPA)</li><li>No recopilar datos de categorías especiales (salud, origen étnico, etc.) sin base legal</li><li>No utilizar el Servicio para rastrear menores de forma identificable</li><li>Mantener la seguridad de su Cuenta y credenciales</li></ul>
            <H3 id="82-prohibiciones">8.2 Prohibiciones</H3>
            <p>Está prohibido utilizar el Servicio para:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Actividades ilegales o fraudulentas</li><li>Infringir derechos de terceros (privacidad, propiedad intelectual)</li><li>Distribuir malware, spam o contenido malicioso</li><li>Realizar ataques a la infraestructura (DDoS, etc.)</li><li>Recopilar datos sin consentimiento donde sea requerido</li><li>Enviar datos personales a través de propiedades, parámetros de URL o nombres de campaña (cláusula 5.2 del DPA) y, en ningún caso, categorías especiales de datos</li><li>Cualquier actividad que pueda dañar a Sealmetrics o a terceros</li></ul>
            <H3 id="83-sitios-web-prohibidos">8.3 Sitios Web Prohibidos</H3>
            <p>No puede utilizar el Servicio en sitios que:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Promuevan actividades ilegales</li><li>Contengan material de abuso de menores</li><li>Distribuyan malware</li><li>Promuevan odio, violencia o discriminación</li><li>Infrinjan derechos de propiedad intelectual sistemáticamente</li></ul>
            <H3 id="84-consecuencias-del-incumplimiento">8.4 Consecuencias del Incumplimiento</H3>
            <p>Ante incumplimiento del uso aceptable, podemos:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Suspender el acceso temporal o permanentemente</li><li>Eliminar la Cuenta sin reembolso</li><li>Tomar acciones legales si procede</li><li>Reportar a las autoridades si es requerido por ley</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="9-propiedad-intelectual">9. Propiedad Intelectual</H>
            <H3 id="91-propiedad-de-sealmetrics">9.1 Propiedad de Sealmetrics</H3>
            <p>Sealmetrics es titular de todos los derechos sobre:</p>
            <ul className="list-disc pl-5 space-y-2"><li>El software, código y tecnología del Servicio</li><li>Las marcas, logos y nombres comerciales</li><li>La documentación y materiales de marketing</li><li>Los algoritmos e innovaciones técnicas</li><li>El diseño y la interfaz del Dashboard</li></ul>
            <H3 id="92-licencia-limitada">9.2 Licencia Limitada</H3>
            <p>Estos Términos no le otorgan propiedad sobre el Servicio, solo una licencia de uso limitada según lo descrito.</p>
            <H3 id="93-propiedad-del-cliente">9.3 Propiedad del Cliente</H3>
            <p>El Cliente mantiene todos los derechos sobre:</p>
            <ul className="list-disc pl-5 space-y-2"><li>El Contenido de su Sitio Web</li><li>Sus datos de negocio</li><li>Sus configuraciones personalizadas</li></ul>
            <H3 id="94-datos-de-analytics">9.4 Datos de Analytics</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Los Datos de Analytics recopilados son propiedad del Cliente</li><li>Sealmetrics actúa como Encargado del Tratamiento</li><li>No utilizamos sus datos para fines propios: ni entrenamiento de modelos, ni benchmarking entre clientes, ni cesión (cláusula 3.1 del DPA)</li></ul>
            <H3 id="95-feedback">9.5 Feedback</H3>
            <p>Si nos proporciona sugerencias, ideas o feedback sobre el Servicio:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Nos otorga licencia gratuita e irrevocable para utilizarlas</li><li>Podemos implementarlas sin obligación de compensación</li><li>No está obligado a proporcionar feedback</li></ul>
            <H3 id="96-marcas">9.6 Marcas</H3>
            <ul className="list-disc pl-5 space-y-2"><li>No puede utilizar las marcas de Sealmetrics sin autorización</li><li>Puede indicar que utiliza Sealmetrics como cliente</li><li>No puede implicar patrocinio o afiliación sin acuerdo</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="10-datos-y-privacidad">10. Datos y Privacidad</H>
            <H3 id="101-política-de-privacidad">10.1 Política de Privacidad</H3>
            <p>El tratamiento de datos personales se rige por nuestra <a href="/es/privacy/" className="underline">Política de Privacidad</a>, que forma parte de estos Términos.</p>
            <H3 id="102-acuerdo-de-procesamiento-de-datos-dpa">10.2 Acuerdo de Procesamiento de Datos (DPA)</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Sealmetrics actúa como Encargado del Tratamiento de los Datos de Analytics</li><li>El Cliente actúa como Responsable del Tratamiento</li><li>El <a href="/es/dpa/" className="underline">DPA</a> establece las obligaciones de cada parte</li><li>El DPA forma parte integrante de estos Términos</li></ul>
            <H3 id="103-obligaciones-del-cliente">10.3 Obligaciones del Cliente</H3>
            <p>Como Responsable del Tratamiento, el Cliente debe:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Tener base legal para el tratamiento de los datos de los Visitantes</li><li><strong className="text-text-primary">Informar a los Visitantes</strong> en la política de privacidad de cada Sitio Web conforme a la cláusula 5.1 del DPA:<ul className="list-disc pl-5 mt-2 space-y-2"><li>usando como base el texto modelo que Sealmetrics publica en <a href="/es/privacy-template/" className="underline">https://sealmetrics.com/es/privacy-template</a>;</li><li>incluyendo los bloques de las funcionalidades que tenga activadas;</li><li>sin describir los datos como &quot;anónimos&quot;</li></ul></li><li><strong className="text-text-primary">Mantener esa información al día</strong>: actualizarla en un plazo de 30 días cuando Sealmetrics le notifique un cambio en el tratamiento, y antes de activar una funcionalidad que requiera información adicional</li><li><strong className="text-text-primary">Confirmar a Sealmetrics</strong> que ha realizado esas actualizaciones, respondiendo al email de aviso (o, cuando esté disponible, en el dashboard). La confirmación es una declaración del Cliente y queda registrada (usuario, fecha y versión del texto). La falta de confirmación no exime al Cliente de su obligación</li><li>Obtener el consentimiento de los Visitantes cuando la normativa aplicable lo exija</li><li>Responder a las solicitudes de derechos de los Visitantes</li><li>Notificarnos cualquier instrucción respecto a los datos</li></ul>
            <H3 id="104-uso-de-inteligencia-artificial-lens">10.4 Uso de Inteligencia Artificial (LENS)</H3>
            <ul className="list-disc pl-5 space-y-2"><li>El proveedor de IA por defecto es &quot;Seal AI&quot;, operado íntegramente en la Unión Europea (inferencia en Scaleway, París, sin retención de contenido ni entrenamiento con datos del Cliente)</li><li>Trabaja sobre los informes de analítica (cifras agregadas y desgloses, incluidos los valores de las propiedades de conversión que configure el Cliente), no sobre perfiles de visitantes</li><li>El historial de conversaciones del chat se conserva en la Cuenta del Cliente; la aplicación de un plazo máximo de conservación está en implementación</li><li>Si el Cliente conecta su propia clave de un proveedor externo (BYOK), ese proveedor actúa por designación directa del Cliente (cláusula 6.1 del DPA)</li><li>Más información en la Política de Privacidad y el DPA</li></ul>
            <H3 id="105-subprocesadores">10.5 Subprocesadores</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Utilizamos subprocesadores para prestar el Servicio</li><li>La lista actualizada está publicada en <a href="/es/dpa/" className="underline">sealmetrics.com/dpa</a></li><li>Notificamos cambios con antelación razonable que permite ejercer la oposición (cláusula 4.3 del DPA)</li></ul>
            <H3 id="106-transferencias-internacionales">10.6 Transferencias Internacionales</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Los datos de visitantes se tratan exclusivamente en la Unión Europea</li><li>Las únicas transferencias (emails de usuarios de cuenta) están protegidas por SCCs/DPF</li><li>Más detalles en la cláusula 7 del DPA</li></ul>
            <H3 id="107-seguridad">10.7 Seguridad</H3>
            <p>Implementamos medidas de seguridad técnicas y organizativas, incluyendo:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Cifrado en tránsito (TLS 1.2+) y cifrado de secretos de aplicación en reposo</li><li>Control de acceso basado en roles</li><li>Monitorización y logging de seguridad</li><li>Copias de seguridad regulares</li></ul>
            <p>El detalle y el estado de cada medida figuran en el Anexo 2 del DPA. Sealmetrics no dispone actualmente de certificaciones de terceros (como ISO 27001 o SOC 2).</p>
            <H3 id="108-brechas-de-seguridad">10.8 Brechas de Seguridad</H3>
            <p>En caso de brecha de seguridad:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Le notificaremos sin dilación indebida</li><li>Proporcionaremos información para cumplir sus obligaciones RGPD</li><li>Colaboraremos en la gestión del incidente</li></ul>
            <H3 id="109-cambios-en-el-tratamiento-y-texto-modelo-de-privacidad">10.9 Cambios en el Tratamiento y Texto Modelo de Privacidad</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Sealmetrics mantiene publicado en <a href="/es/privacy-template/" className="underline">https://sealmetrics.com/es/privacy-template</a> (y, cuando esté disponible, en el dashboard) un texto modelo de información a los Visitantes, versionado y adaptado a la configuración de cada sitio, y responde de su exactitud técnica (cláusula 3.6 del DPA)</li><li>Notificaremos por email cualquier cambio en el tratamiento que afecte a esa información, con al menos 30 días de antelación, salvo que el cambio reduzca el tratamiento o responda a motivos legales o de seguridad</li><li>La adaptación jurídica del texto a su caso y su publicación corresponden al Cliente</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="11-confidencialidad">11. Confidencialidad</H>
            <H3 id="111-información-confidencial">11.1 Información Confidencial</H3>
            <p>Cada parte se compromete a mantener confidencial:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Información técnica, comercial o financiera de la otra parte</li><li>Términos específicos de acuerdos Enterprise</li><li>Cualquier información marcada como confidencial</li><li>Los Datos de Analytics del Cliente</li></ul>
            <H3 id="112-excepciones">11.2 Excepciones</H3>
            <p>No se considera confidencial la información que:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Sea de dominio público (sin incumplimiento)</li><li>Ya fuera conocida por la parte receptora</li><li>Sea recibida legítimamente de un tercero</li><li>Sea desarrollada independientemente</li><li>Deba divulgarse por obligación legal</li></ul>
            <H3 id="113-duración">11.3 Duración</H3>
            <p>Las obligaciones de confidencialidad permanecen vigentes durante la relación contractual y durante <strong className="text-text-primary">3 años</strong> después de su terminación.</p>
            <hr className="my-8 border-warm-100" />
            <H id="12-disponibilidad-y-soporte">12. Disponibilidad y Soporte</H>
            <H3 id="121-disponibilidad-del-servicio">12.1 Disponibilidad del Servicio</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Objetivo de disponibilidad: <strong className="text-text-primary">99.9%</strong> (excluido mantenimiento programado)</li><li>Los mantenimientos programados se notifican con antelación razonable</li><li>Los mantenimientos de emergencia pueden realizarse sin previo aviso</li></ul>
            {/* BORRADOR legal, pendiente de Rafa y del abogado. */}
            <p><strong className="text-text-primary">Datos en tiempo real (todos los planes).</strong> Sealmetrics garantiza que, en todos los planes, el Servicio procesa los datos en tiempo real: los eventos aceptados por el plano de medición se procesan de forma continua, sin esperar a un cierre diario, y se incorporan a los informes, a la API y al servidor MCP. El tiempo real está activo por defecto. Los eventos nuevos aparecen normalmente en los informes en menos de 2 minutos; es una cifra habitual, no un plazo contractual. Los informes son siempre agregados: el Servicio no ofrece una vista en vivo de visitantes individuales. Esta garantía no se aplica durante los mantenimientos indicados arriba ni en los supuestos de la Sección 18.6 (Fuerza Mayor). No da derecho a créditos de servicio: los créditos existen solo en el SLA del Servicio para los planes Scale y Enterprise (Sección 12.2 y §2 bis de ese documento). Se aplica la Sección 14.</p>
            <H3 id="122-sla-service-level-agreement">12.2 SLA (Service Level Agreement)</H3>
            <p>Para los planes <strong className="text-text-primary">Scale y Enterprise</strong> aplica el Acuerdo de Nivel de Servicio de Sealmetrics (documento &quot;SLA del Servicio&quot;), que establece:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Compromisos de disponibilidad diferenciados por plano de servicio (ingesta de medición y panel/API)</li><li>Créditos de servicio por incumplimiento (remedio único, en coherencia con la cláusula 8.3 del DPA y la Sección 14 de estos Términos)</li><li>Tiempos de respuesta de soporte por severidad</li></ul>
            <p>Para los planes Agentic y Growth, la disponibilidad del §12.1 es un objetivo operativo sin compromiso contractual de crédito.</p>
            <H3 id="123-soporte-técnico">12.3 Soporte Técnico</H3>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Plan</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Canal</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Agentic</td><td className="px-3 py-2 align-top">Documentación (autoservicio)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Growth</td><td className="px-3 py-2 align-top">Email</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Scale</td><td className="px-3 py-2 align-top">Email, soporte prioritario</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Enterprise</td><td className="px-3 py-2 align-top">Email, gestor de cuenta dedicado</td></tr></tbody></table></div>
            <H3 id="124-exclusiones-de-soporte">12.4 Exclusiones de Soporte</H3>
            <p>El soporte no incluye:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Desarrollo personalizado</li><li>Integración con sistemas del Cliente</li><li>Formación presencial (salvo acuerdo)</li><li>Problemas causados por uso incorrecto</li><li>Problemas en el Sitio Web del Cliente</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="13-garantías-y-exenciones">13. Garantías y Exenciones</H>
            <H3 id="131-garantías-de-sealmetrics">13.1 Garantías de Sealmetrics</H3>
            <p>Sealmetrics garantiza que:</p>
            <ul className="list-disc pl-5 space-y-2"><li>El Servicio funcionará sustancialmente según la documentación</li><li>Implementamos medidas de seguridad razonables</li><li>Cumplimos con las leyes aplicables en la prestación del Servicio</li><li>Tenemos derecho a otorgar la licencia del Servicio</li></ul>
            <H3 id="132-exención-de-garantías">13.2 Exención de Garantías</H3>
            <p>SALVO LO EXPRESAMENTE INDICADO, EL SERVICIO SE PROPORCIONA &quot;TAL CUAL&quot; Y &quot;SEGÚN DISPONIBILIDAD&quot;.</p>
            <p>Sealmetrics NO garantiza que:</p>
            <ul className="list-disc pl-5 space-y-2"><li>El Servicio será ininterrumpido o libre de errores</li><li>Los resultados obtenidos serán precisos o completos</li><li>El Servicio cumplirá todos sus requisitos específicos</li><li>Todos los errores serán corregidos</li></ul>
            <H3 id="133-exclusión-de-garantías-implícitas">13.3 Exclusión de Garantías Implícitas</H3>
            <p>EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, EXCLUIMOS TODAS LAS GARANTÍAS IMPLÍCITAS, INCLUYENDO:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Comerciabilidad</li><li>Idoneidad para un propósito particular</li><li>No infracción</li><li>Exactitud de los datos</li></ul>
            <H3 id="134-uso-de-ia">13.4 Uso de IA</H3>
            <p>Los insights generados por LENS (IA) son orientativos:</p>
            <ul className="list-disc pl-5 space-y-2"><li>No sustituyen el juicio profesional</li><li>Pueden contener inexactitudes</li><li>Deben verificarse antes de tomar decisiones importantes</li><li>Sealmetrics no garantiza la precisión de los insights de IA</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="14-limitación-de-responsabilidad">14. Limitación de Responsabilidad</H>
            <H3 id="141-exclusión-de-daños-indirectos">14.1 Exclusión de Daños Indirectos</H3>
            <p>EN NINGÚN CASO SEALMETRICS SERÁ RESPONSABLE DE:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Pérdida de beneficios o ingresos</li><li>Pérdida de datos (más allá de la restauración desde backup)</li><li>Pérdida de negocio o clientela</li><li>Daños indirectos, incidentales, especiales o consecuentes</li><li>Costes de adquisición de servicios sustitutos</li></ul>
            <p>INCLUSO SI SE HA ADVERTIDO DE LA POSIBILIDAD DE TALES DAÑOS.</p>
            <H3 id="142-límite-de-responsabilidad">14.2 Límite de Responsabilidad</H3>
            <p>EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, EL ÚNICO REMEDIO DEL CLIENTE FRENTE A SEALMETRICS CONSISTE EN CRÉDITOS O CONDONACIÓN DE CUOTAS FUTURAS DEL SERVICIO, HASTA UN MÁXIMO AGREGADO EQUIVALENTE A LAS CUOTAS DE LOS 12 MESES ANTERIORES AL HECHO CAUSANTE. EN NINGÚN CASO PROCEDERÁ LA DEVOLUCIÓN DE IMPORTES YA ABONADOS NI PAGO DINERARIO ALGUNO. Este régimen coincide con la cláusula 8 del DPA.</p>
            <H3 id="143-excepciones">14.3 Excepciones</H3>
            <p>Las limitaciones anteriores NO aplican a:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Dolo o culpa grave (Art. 1102 CC)</li><li>Muerte o lesiones personales por negligencia</li><li>Cualquier responsabilidad que la ley no permita excluir o limitar</li></ul>
            <H3 id="144-base-del-acuerdo">14.4 Base del Acuerdo</H3>
            <p>Las limitaciones de responsabilidad son un elemento esencial del acuerdo y reflejan la asignación de riesgos entre las partes. Los precios del Servicio se han establecido considerando estas limitaciones.</p>
            <hr className="my-8 border-warm-100" />
            <H id="15-indemnización">15. Indemnización</H>
            <H3 id="151-indemnización-por-el-cliente">15.1 Indemnización por el Cliente</H3>
            <p>El Cliente se compromete a indemnizar y mantener indemne a Sealmetrics de cualquier reclamación, daño, pérdida, responsabilidad y gasto (incluyendo honorarios legales) derivados de:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Incumplimiento de estos Términos por el Cliente</li><li>Uso del Servicio por el Cliente o sus Usuarios</li><li>Violación de derechos de terceros</li><li>Incumplimiento de leyes de protección de datos por el Cliente</li><li>Contenido del Sitio Web del Cliente</li></ul>
            <H3 id="152-sin-indemnizaciones-de-sealmetrics">15.2 Sin indemnizaciones de Sealmetrics</H3>
            <p>Sealmetrics no asume frente al Cliente obligaciones de indemnización distintas de las que resulten imperativamente de la ley (cláusula 14.3). Si el Servicio fuese objeto de una reclamación de terceros por propiedad intelectual, Sealmetrics podrá, a su elección: obtener licencia para continuar prestándolo, modificarlo para que no infrinja, sustituirlo por un servicio funcionalmente equivalente, o terminarlo con condonación de las cuotas futuras no disfrutadas. Estos son los únicos recursos del Cliente en tal caso.</p>
            <hr className="my-8 border-warm-100" />
            <H id="16-duración-y-terminación">16. Duración y Terminación</H>
            <H3 id="161-duración">16.1 Duración</H3>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Plan Agentic</strong>: Indefinido hasta terminación por cualquier parte</li><li><strong className="text-text-primary">Planes de pago</strong>: Por el período contratado (mensual/anual), renovable automáticamente</li></ul>
            <H3 id="162-renovación-automática">16.2 Renovación Automática</H3>
            <p>Los planes de pago se renuevan automáticamente por períodos iguales salvo que:</p>
            <ul className="list-disc pl-5 space-y-2"><li>El Cliente cancele antes del fin del período</li><li>Sealmetrics notifique la no renovación con 30 días de antelación</li></ul>
            <H3 id="163-cancelación-por-el-cliente">16.3 Cancelación por el Cliente</H3>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Plan mensual</strong>: Puede cancelar en cualquier momento. Efectivo al fin del mes en curso.</li><li><strong className="text-text-primary">Plan anual</strong>: Puede cancelar en cualquier momento. Efectivo al fin del año en curso. No hay reembolso de meses restantes.</li></ul>
            <p>Para cancelar: Configuración &gt; Suscripción &gt; Cancelar, o email a billing@sealmetrics.com</p>
            <H3 id="164-terminación-por-sealmetrics">16.4 Terminación por Sealmetrics</H3>
            <p>Podemos terminar o suspender su cuenta:</p>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Motivo</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Aviso</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Efecto</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Incumplimiento material no subsanado</td><td className="px-3 py-2 align-top">15 días para subsanar</td><td className="px-3 py-2 align-top">Terminación</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Uso prohibido</td><td className="px-3 py-2 align-top">Inmediato</td><td className="px-3 py-2 align-top">Suspensión/Terminación</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Impago (30+ días)</td><td className="px-3 py-2 align-top">Según Sección 6.4</td><td className="px-3 py-2 align-top">Terminación</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Actividad ilegal</td><td className="px-3 py-2 align-top">Inmediato</td><td className="px-3 py-2 align-top">Terminación</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Cese del Servicio</td><td className="px-3 py-2 align-top">90 días</td><td className="px-3 py-2 align-top">Terminación</td></tr></tbody></table></div>
            <H3 id="165-efectos-de-la-terminación">16.5 Efectos de la Terminación</H3>
            <p>Tras la terminación:</p>
            <ol className="list-decimal pl-5 space-y-2"><li><strong className="text-text-primary">Acceso</strong>: Se revoca inmediatamente (o al fin del período pagado)</li><li><strong className="text-text-primary">Datos</strong>: Disponibles para exportación durante 30 días</li><li><strong className="text-text-primary">Eliminación</strong>: Datos eliminados tras 30-60 días (ver Política de Retención)</li><li><strong className="text-text-primary">Facturación</strong>: Se facturan servicios hasta la fecha de terminación</li><li><strong className="text-text-primary">Obligaciones pendientes</strong>: Sobreviven a la terminación (pagos debidos, confidencialidad, indemnización)</li></ol>
            <H3 id="166-exportación-de-datos">16.6 Exportación de Datos</H3>
            <p>Antes de la eliminación, puede:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Exportar datos desde el Dashboard</li><li>Solicitar exportación completa a support@sealmetrics.com</li><li>Utilizar la API para extraer datos</li></ul>
            <H3 id="167-supervivencia">16.7 Supervivencia</H3>
            <p>Las siguientes secciones sobreviven a la terminación: Definiciones, Propiedad Intelectual, Confidencialidad, Limitación de Responsabilidad, Indemnización, Ley Aplicable.</p>
            <hr className="my-8 border-warm-100" />
            <H id="17-modificaciones">17. Modificaciones</H>
            <H3 id="171-modificación-de-los-términos">17.1 Modificación de los Términos</H3>
            <p>Podemos modificar estos Términos ocasionalmente. Cuando lo hagamos:</p>
            <ol className="list-decimal pl-5 space-y-2"><li>Publicaremos los Términos actualizados en nuestra web</li><li>Actualizaremos la fecha de &quot;Última actualización&quot;</li><li>Para cambios materiales, notificaremos por email con al menos <strong className="text-text-primary">30 días de antelación</strong></li></ol>
            <H3 id="172-aceptación-de-cambios">17.2 Aceptación de Cambios</H3>
            <ul className="list-disc pl-5 space-y-2"><li>El uso continuado del Servicio tras la notificación constituye aceptación</li><li>Si no está de acuerdo, puede cancelar antes de que los cambios entren en vigor</li><li>Los cambios no afectan retroactivamente a períodos ya pagados</li></ul>
            <H3 id="173-cambios-por-requisitos-legales">17.3 Cambios por Requisitos Legales</H3>
            <p>Podemos realizar cambios inmediatos sin previo aviso cuando sean necesarios para cumplir con la ley o responder a emergencias de seguridad.</p>
            <hr className="my-8 border-warm-100" />
            <H id="18-disposiciones-generales">18. Disposiciones Generales</H>
            <H3 id="181-acuerdo-completo">18.1 Acuerdo Completo</H3>
            <p>Estos Términos, junto con la Política de Privacidad y el DPA, constituyen el acuerdo completo entre las partes y sustituyen cualquier acuerdo o comunicación anterior.</p>
            <H3 id="182-independencia-de-las-cláusulas">18.2 Independencia de las Cláusulas</H3>
            <p>Si alguna cláusula se considera inválida o inaplicable:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Dicha cláusula se limitará o eliminará en la medida mínima necesaria</li><li>Las demás cláusulas permanecerán en pleno vigor</li></ul>
            <H3 id="183-renuncia">18.3 Renuncia</H3>
            <p>La no exigencia del cumplimiento de cualquier disposición no constituye renuncia al derecho de exigirlo posteriormente.</p>
            <H3 id="184-cesión">18.4 Cesión</H3>
            <ul className="list-disc pl-5 space-y-2"><li>El Cliente no puede ceder estos Términos sin consentimiento previo por escrito</li><li>Sealmetrics puede ceder libremente en caso de fusión, adquisición o venta de activos</li><li>Notificaremos cualquier cesión</li></ul>
            <H3 id="185-relación-entre-las-partes">18.5 Relación entre las Partes</H3>
            <p>Nada en estos Términos crea una relación de:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Empleo</li><li>Agencia</li><li>Joint venture</li><li>Sociedad</li></ul>
            <p>Cada parte actúa como contratista independiente.</p>
            <H3 id="186-fuerza-mayor">18.6 Fuerza Mayor</H3>
            <p>Ninguna parte será responsable por incumplimientos debidos a causas fuera de su control razonable (desastres naturales, guerras, pandemias, fallos de terceros, etc.), siempre que notifique prontamente y tome medidas razonables para mitigar.</p>
            <H3 id="187-notificaciones">18.7 Notificaciones</H3>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Tipo</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Método Válido</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Notificaciones legales a Sealmetrics</td><td className="px-3 py-2 align-top">Email a legal@sealmetrics.com o correo certificado</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Notificaciones al Cliente</td><td className="px-3 py-2 align-top">Email registrado en la cuenta</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Notificaciones del Servicio</td><td className="px-3 py-2 align-top">Email o mensaje en el Dashboard</td></tr></tbody></table></div>
            <H3 id="188-idioma">18.8 Idioma</H3>
            <p>En caso de discrepancia entre versiones en diferentes idiomas, prevalecerá la versión en español.</p>
            <hr className="my-8 border-warm-100" />
            <H id="19-ley-aplicable-y-jurisdicción">19. Ley Aplicable y Jurisdicción</H>
            <H3 id="191-ley-aplicable">19.1 Ley Aplicable</H3>
            <p>Estos Términos se regirán e interpretarán de acuerdo con las leyes de <strong className="text-text-primary">España</strong>, sin perjuicio de las normas sobre conflicto de leyes.</p>
            <H3 id="192-jurisdicción">19.2 Jurisdicción</H3>
            <p>Para cualquier disputa derivada de estos Términos, las partes se someten a la jurisdicción exclusiva de los tribunales de <strong className="text-text-primary">Barcelona, España</strong>.</p>
            <H3 id="193-consumidores-en-la-ue">19.3 Consumidores en la UE</H3>
            <p>Si usted es consumidor residente en la UE, nada en esta sección limita sus derechos legales como consumidor ni la jurisdicción de los tribunales de su lugar de residencia.</p>
            <H3 id="194-resolución-alternativa-de-disputas">19.4 Resolución Alternativa de Disputas</H3>
            <p>Para disputas menores, ambas partes acuerdan intentar resolver amistosamente antes de acudir a los tribunales. Puede contactarnos en legal@sealmetrics.com.</p>
            <p>Si es consumidor en la UE, puede acudir a las entidades de resolución alternativa de litigios de consumo de su país, que la Comisión Europea enumera en https://consumer-redress.ec.europa.eu/list-alternative-dispute-resolution-adr-bodies_es</p>
            <hr className="my-8 border-warm-100" />
            <H id="20-contacto">20. Contacto</H>
            <H3 id="201-información-de-contacto">20.1 Información de Contacto</H3>
            <p><strong className="text-text-primary">Sealmetrics S.L.</strong></p>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Asunto</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Contacto</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">General</strong></td><td className="px-3 py-2 align-top">info@sealmetrics.com</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Soporte técnico</strong></td><td className="px-3 py-2 align-top">support@sealmetrics.com</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Facturación</strong></td><td className="px-3 py-2 align-top">billing@sealmetrics.com</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Privacidad</strong></td><td className="px-3 py-2 align-top">privacy@sealmetrics.com</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Legal</strong></td><td className="px-3 py-2 align-top">legal@sealmetrics.com</td></tr></tbody></table></div>
            <p><strong className="text-text-primary">Dirección postal:</strong><br />Carrer de Tirso de Molina 36, 08940 Cornellà de Llobregat, Barcelona<br />España</p>
            <H3 id="202-horario-de-atención">20.2 Horario de Atención</H3>
            <p>Soporte en días laborables en España, por los canales indicados en la Sección 12.3.</p>
            <hr className="my-8 border-warm-100" />
            <H id="historial-de-versiones">Historial de Versiones</H>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Versión</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Fecha</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Cambios</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">1.0</td><td className="px-3 py-2 align-top">2025</td><td className="px-3 py-2 align-top">Versión inicial</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">2.0</td><td className="px-3 py-2 align-top">2026-07-30</td><td className="px-3 py-2 align-top">Reescritura tras una auditoría interna: remedio único en créditos, sin indemnizaciones convencionales, DPA prevalente, Seal AI, marca Sealmetrics</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">2.2</td><td className="px-3 py-2 align-top">2026-12-04</td><td className="px-3 py-2 align-top">10.3 y 10.9: el texto modelo se publica en sealmetrics.com/es/privacy-template, los cambios se notifican por email y el Cliente confirma respondiendo al aviso; el dashboard pasa a ser un canal adicional cuando esté disponible</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">2.1</td><td className="px-3 py-2 align-top">2026-09-24</td><td className="px-3 py-2 align-top">Transparencia (Guidelines 04/2026 del CEPD, Ejemplo 9): 7.3, 8.1, 8.2 y 10.3 concretan la obligación del Cliente de informar a los Visitantes con el texto modelo, mantenerlo al día (30 días) y confirmarlo en el dashboard; nueva 10.9 (texto modelo y aviso de cambios); 10.4 IA descrita según su funcionamiento real (desgloses, historial del chat); 10.7 sin cifrado AES-256 no acreditado ni referencia a certificaciones inexistentes; eliminados marcadores pendientes (idioma prevalente: español; dirección; horario); cabecera de versión corregida. Ajustes del 30-sep-2026, antes de publicar: 19.4 remite a las entidades de resolución alternativa de litigios en lugar de la plataforma ODR de la UE, cerrada el 20-jul-2025 (Reglamento (UE) 2024/3228)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">v2.3/v2.4 (decide Rafa)</td><td className="px-3 py-2 align-top">2026-12-09 (borrador)</td><td className="px-3 py-2 align-top">12.1: datos en tiempo real garantizados en todos los planes; sin créditos de servicio fuera del SLA del Servicio</td></tr></tbody></table></div>

          <p className="pt-6 border-t border-warm-100 text-[0.85rem] text-text-tertiary">
            Al utilizar Sealmetrics, usted acepta estos Términos del Servicio.
            © 2026 Sealmetrics S.L. Todos los derechos reservados. También
            disponible:{" "}
            <a href="/terms/" className="underline">
              English version
            </a>{" "}
            ·{" "}
            <a href="/privacy/" className="underline">
              Política de Privacidad
            </a>{" "}
            ·{" "}
            <a href="/es/dpa/" className="underline">
              DPA
            </a>{" "}
            ·{" "}
            <a href="/security/" className="underline">
              Seguridad
            </a>
          </p>
        </div>
      </div>
    </section>
    </V5Page>
  );
}
