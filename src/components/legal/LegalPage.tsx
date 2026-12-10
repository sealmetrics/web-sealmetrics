import Link from "next/link";
import type { ReactNode } from "react";
import { V5Page } from "@/components/v5";
import {
  LEGAL_DOCUMENTS,
  formatLegalDate,
  loadLegalDocument,
  type LegalDocumentId,
  type LegalLocale,
} from "@/lib/legal/documents";
import { LegalDocument } from "./LegalDocument";

const TEXT = {
  en: {
    eyebrow: "Legal",
    updated: "Last updated",
    version: "Version",
    other: "Versión en español",
    related: { privacy: "Privacy Policy", dpa: "Data Processing Agreement", terms: "Terms of Service", security: "Security" },
  },
  es: {
    eyebrow: "Legal",
    updated: "Última actualización",
    version: "Versión",
    other: "English version",
    related: { privacy: "Política de Privacidad", dpa: "Acuerdo de Encargo (DPA)", terms: "Términos del Servicio", security: "Seguridad" },
  },
} as const;

/**
 * The shell of a legal page rendered from sealmetrics2 Markdown: heading, the
 * version and date the document states, and the canonical text.
 */
export function LegalPage({
  doc,
  locale,
  title,
  alternate,
  intro,
  copyBlocks = false,
}: {
  doc: LegalDocumentId;
  locale: LegalLocale;
  title: string;
  alternate: string;
  intro?: ReactNode;
  copyBlocks?: boolean;
}) {
  const t = TEXT[locale];
  const facts = LEGAL_DOCUMENTS[doc];
  const { body } = loadLegalDocument(doc, locale);
  const prefix = locale === "es" ? "/es" : "";
  const related = ["privacy", "dpa", "terms", "security"] as const;

  return (
    <V5Page>
    <section className="pt-12 pb-20 bg-white">
      <div className="mx-auto w-[min(var(--container-text),calc(100%_-_32px))]">
        <span className="inline-block text-label font-medium tracking-[0.08em] uppercase text-text-tertiary mb-6">
          {t.eyebrow}
        </span>
        <h1 className="headline-hero mb-4">{title}</h1>
        <p className="text-small text-text-tertiary mb-6">
          {t.version} {facts.version} · {t.updated}: {formatLegalDate(facts.updated, locale)} ·{" "}
          <a href={alternate} className="underline">
            {t.other}
          </a>
        </p>
        {intro}
        <LegalDocument markdown={body} locale={locale} copyBlocks={copyBlocks} />
        <div className="mt-12 pt-8 border-t border-warm-100 flex flex-wrap gap-6 text-small">
          {related.map((id) => (
            <Link
              key={id}
              href={`${prefix}/${id}/`}
              className="text-text-secondary no-underline hover:text-text-primary transition-colors"
            >
              {t.related[id]}
            </Link>
          ))}
        </div>
      </div>
    </section>
    </V5Page>
  );
}
