import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqSection } from "@/components/ui/FaqSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { Actions, Button, Container, Eyebrow, H1, H2, Lede, Section, V5Page } from "@/components/v5";
import { startContent } from "@/lib/content/start";
import { getAlternates } from "@/lib/i18n/navigation";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { ogImage, ogImageEs } from "@/lib/seo/og";
import { START_PATH, type StartLocale } from "@/lib/start";
import { StartPicker } from "./StartPicker";

const SITE = "https://sealmetrics.com";

export function startMetadata(locale: StartLocale): Metadata {
  const t = startContent[locale];
  const path = START_PATH[locale];
  const url = `${SITE}${path}`;
  const image = locale === "es" ? ogImageEs(path) : ogImage(path);
  return {
    title: t.meta.title,
    description: t.meta.description,
    openGraph: {
      title: t.meta.title,
      description: t.meta.social,
      type: "website",
      images: [image],
      url,
      siteName: "Sealmetrics",
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      site: "@sealmetrics",
      title: t.meta.title,
      description: t.meta.social,
      images: [image],
    },
    alternates: { canonical: url, languages: getAlternates("/start") },
  };
}

export function StartPage({ locale }: { locale: StartLocale }) {
  const t = startContent[locale];
  const path = START_PATH[locale].replace(/\/$/, "");

  return (
    <V5Page>
      <JsonLd data={breadcrumbSchema([{ name: t.crumb, url: path }], locale)} />
      <JsonLd data={faqPageSchema(t.faq, path)} />

      <Section ground="night" className="pt-28 md:pt-32">
        <Container>
          <Breadcrumbs items={[{ label: t.crumb }]} locale={locale} tone="dark" flush />
          <div className="mt-8 max-w-text">
            <Eyebrow onDark>{t.eyebrow}</Eyebrow>
            <H1 className="mt-4 text-text-dark">{t.h1}</H1>
            <Lede onDark className="mt-5">
              {t.lede}
            </Lede>
            <p className="mt-4 font-mono text-label uppercase tracking-[0.06em] text-acid">{t.offer}</p>
          </div>

          <H2 className="mt-14 text-text-dark">{t.pickH2}</H2>
          <StartPicker t={t} />
        </Container>
      </Section>

      <Section ground="paper">
        <Container>
          <H2>{t.stepsH2}</H2>
          <ol className="mt-8 grid list-none gap-6 p-0 md:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step.title} className="rounded-card bg-paper-white p-6 shadow-float">
                <p className="font-mono text-label uppercase tracking-[0.06em] text-acid-ink">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-h3 font-semibold tracking-[-0.03em] text-ink">{step.title}</h3>
                <p className="mt-2 text-body leading-[1.65] text-muted-light">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section ground="paper-white">
        <Container>
          <div className="max-w-text">
            <H2>{t.salesH2}</H2>
            <p className="mt-4 text-body leading-[1.7] text-muted-light">{t.salesText}</p>
            <Actions className="mt-6">
              <Button href={t.salesHref} variant="ghost-light">
                {t.salesCta} <span aria-hidden>→</span>
              </Button>
            </Actions>
            <FaqSection items={t.faq} locale={locale} />
          </div>
        </Container>
      </Section>
    </V5Page>
  );
}
