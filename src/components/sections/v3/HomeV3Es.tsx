import { ClientLogosGrid } from "./ClientLogos";

/* La lista de clientes y la rejilla viven en ClientLogos.tsx: una sola
   fuente para ES e EN, que antes tenían censos distintos. */

export function LogosStripEs() {
  return (
    <section className="py-16 sm:py-20 bg-paper-white border-t border-line-light">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="mb-9">
          <div className="flex justify-between items-baseline flex-wrap gap-4">
            {/* h2: encabezado de <section> de primer nivel, reutilizado en
                /es/about, /es/how-it-works, /es/pricing y otras, donde cae
                justo bajo el h1 de la página. Como h3 saltaba un nivel. */}
            <h2
              className="font-semibold text-ink tracking-[-0.02em] leading-[1.2]"
              style={{ fontSize: "var(--text-title)" }}
            >
              Fuente <em className="italic-accent">única de verdad</em> para marcas europeas
            </h2>
            <p className="font-mono text-label text-muted-light uppercase tracking-[0.1em] font-semibold">
              Equipos con <b className="text-ink">+5M€</b> anuales en paid media
            </p>
          </div>
          {/* La tira inglesa llevaba esta prueba y la española no. Cifras
              canónicas: Dreamplace de su case study, Palladium del JSON-LD de
              la home (35% son reservas, no tráfico — el 40% es el de tráfico). */}
          <p className="mt-3 text-small leading-[1.55] text-muted-light max-w-[68ch]">
            <b className="text-ink font-semibold">Dreamplace Hotels</b> mide un{" "}
            <b className="text-ink font-semibold">+30% más de tráfico</b> que GA y atribuye un{" "}
            <b className="text-ink font-semibold">15–20% más de ventas</b>, conciliado
            contra su CRM. <b className="text-ink font-semibold">Palladium Hotel Group</b> detectó
            el <b className="text-ink font-semibold">35% de reservas de GA4 sin canal</b> y mejoró
            el CPS en Display un <b className="text-ink font-semibold">+165%</b>.
          </p>
        </div>
        <ClientLogosGrid />
      </div>
    </section>
  );
}
