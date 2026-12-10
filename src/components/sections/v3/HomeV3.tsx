import { ClientLogosGrid } from "./ClientLogos";

/* La lista de clientes y la rejilla viven en ClientLogos.tsx: una sola
   fuente para ES e EN, que antes tenían censos distintos. */

export function LogosStrip() {
  return (
    <section className="py-16 sm:py-20 bg-paper-white border-t border-line-light">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))]">
        <div className="mb-9">
          {/* h2: this is a top-level <section> heading reused across /about,
              /how-it-works, /pricing and others, where it lands directly under
              the page h1. As an h3 it skipped a level on every one of them. */}
          <h2
            className="font-semibold text-ink tracking-[-0.02em] leading-[1.2]"
            style={{ fontSize: "var(--text-title)" }}
          >
            The <em className="italic-accent">single source of truth</em> eCommerce signs against
          </h2>
          <p className="mt-3 text-small leading-[1.55] text-muted-light max-w-[68ch]">
            <b className="text-ink font-semibold">Dreamplace Hotels</b> measures <b className="text-ink font-semibold">+30% more traffic</b> than GA and attributes <b className="text-ink font-semibold">15–20% more sales</b>, reconciled against their CRM. <b className="text-ink font-semibold">Palladium Hotel Group</b> found <b className="text-ink font-semibold">35% of GA4 bookings without a channel</b> and improved Display CPS by <b className="text-ink font-semibold">+165%</b>.
          </p>
        </div>
        <ClientLogosGrid />
      </div>
    </section>
  );
}
