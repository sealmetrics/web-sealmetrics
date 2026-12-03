import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/v5";

type Locale = "en" | "es";

interface RelatedPage {
  href: string;
  title: string;
  desc: string;
}

interface Props {
  locale?: Locale;
  eyebrow?: string;
  titleEn?: string;
  titleEs?: string;
  pages: RelatedPage[];
}

export function RelatedPagesV3({
  locale = "en",
  eyebrow,
  titleEn = "Related comparisons",
  titleEs = "Comparativas relacionadas",
  pages,
}: Props) {
  const title = locale === "es" ? titleEs : titleEn;
  const label = eyebrow || (locale === "es" ? "También podría interesarte" : "You might also want");

  return (
    <Section ground="paper" className="border-t border-line-light">
      <Container>
        <div className="mb-8">
          <Eyebrow>{label}</Eyebrow>
          <h2
            className="font-semibold text-ink tracking-[-0.03em] leading-[1.2]"
            style={{ fontSize: "clamp(24px, 2.6vw, 34px)" }}
          >
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group block rounded-card border border-line-light bg-paper-white p-6 no-underline shadow-float transition-all hover:-translate-y-0.5 hover:border-line-light-2"
            >
              <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-ink mb-2 leading-[1.25] group-hover:text-acid-ink transition-colors">
                {p.title}
              </h3>
              <p className="text-[13.5px] leading-[1.55] text-muted-light mb-3">{p.desc}</p>
              <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-acid-ink inline-flex items-center gap-1">
                {locale === "es" ? "Leer" : "Read"} →
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
