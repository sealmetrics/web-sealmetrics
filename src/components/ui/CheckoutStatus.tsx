import Link from "next/link";

type Action = { label: string; href: string };

/**
 * Landing for the Quaderno checkout redirects (/checkout/success and
 * /checkout/cancel). A page for the person who just paid, or just didn't —
 * both routes are noindex and Disallowed for every crawler in robots.txt.
 */
export function CheckoutStatus({
  eyebrow,
  title,
  emphasis,
  body,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  emphasis: string;
  body: string[];
  primary: Action;
  secondary: Action;
}) {
  return (
    <section className="bg-paper-white border-b border-hairline min-h-[70vh]">
      <div className="mx-auto w-[min(var(--container-page),calc(100%_-_32px))] pt-16 pb-20 md:pt-20 pb-20">
        <div className="max-w-mid">
          <span className="eyebrow mb-6 block">{eyebrow}</span>
          <h1 className="h-display mt-4">
            {title} <em>{emphasis}</em>
          </h1>
          {body.map((p) => (
            <p key={p} className="mt-8 text-lede leading-[1.6] text-muted-light max-w-[68ch]">
              {p}
            </p>
          ))}
          <div data-md="skip" className="mt-12 flex flex-wrap gap-4">
            <Link
              href={primary.href}
              className="inline-flex items-center h-[46px] px-5 rounded-pill bg-acid text-black font-medium shadow-acid transition-transform hover:-translate-y-px"
            >
              {primary.label}
            </Link>
            <Link
              href={secondary.href}
              className="inline-flex items-center h-[46px] px-5 rounded-pill border border-line-light-2 text-ink font-medium transition-colors hover:bg-paper"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
