"use client";

import { useState } from "react";
import Link from "next/link";

type Locale = "en" | "es";

interface Item { q: string; a: string; }

interface Props {
  locale?: Locale;
  items: Item[];
  eyebrow?: string;
  titleEn?: React.ReactNode;
  titleEs?: React.ReactNode;
  ledeEn?: string;
  ledeEs?: string;
  bgClass?: string;
}

export function FaqAccordionV3({
  locale = "en",
  items,
  eyebrow = "FAQ",
  titleEn,
  titleEs,
  ledeEn,
  ledeEs,
  bgClass = "bg-v5-paper",
}: Props) {
  const [openIdx, setOpenIdx] = useState(0);
  const title = locale === "es" ? (titleEs || titleEn) : titleEn;
  const lede = locale === "es" ? (ledeEs || ledeEn) : ledeEn;

  return (
    <section className={`py-28 border-t border-v5-line-light ${bgClass}`}>
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-16 items-end mb-14">
          <div>
            <span className="eyebrow mb-5">{eyebrow}</span>
            {title && <h2 className="h-section mt-5">{title}</h2>}
          </div>
          {lede && (
            <p className="text-[18px] leading-[1.55] text-v5-muted-light max-w-[54ch]">
              {lede}
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-[1fr_1.8fr] gap-12 md:gap-20">
          <div>
            <p className="text-[16px] text-v5-muted-light leading-[1.55] mb-5">
              {locale === "es"
                ? "¿Más preguntas? Nuestro equipo — incluido el founder — está a un mensaje."
                : "Still have questions? Our team — including the founder — is one message away."}
            </p>
            <Link
              href={locale === "es" ? "/es/demo" : "/demo"}
              className="inline-flex items-center gap-2 bg-v5-night text-white px-7 py-3.5 rounded-v5-pill text-[15px] font-semibold no-underline hover:-translate-y-px transition-colors"
            >
              {locale === "es" ? "Escríbenos" : "Talk to us"} →
            </Link>
          </div>

          <div className="flex flex-col gap-2.5">
            {items.map((item, i) => {
              const isOpen = i === openIdx;
              return (
                <button
                  key={item.q}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`w-full text-left border rounded-v5 px-7 py-5 transition-all ${
                    isOpen ? "bg-v5-night text-white border-ink" : "bg-white border-v5-line-light hover:border-v5-line-light-2"
                  }`}
                >
                  <div className="flex justify-between items-center gap-6">
                    {/* h3 under the section h2 — question-shaped headings are
                        what AI engines lift with the paragraph below them. */}
                    <h3 className={`text-[16px] font-semibold tracking-[-0.015em] ${isOpen ? "text-white" : "text-v5-ink"}`}>
                      {item.q}
                    </h3>
                    <span
                      className={`w-7 h-7 rounded-v5 flex items-center justify-center text-[18px] font-normal shrink-0 transition-transform ${
                        isOpen ? "bg-brand text-v5-ink rotate-45" : "bg-v5-paper text-v5-muted-light"
                      }`}
                    >
                      +
                    </span>
                  </div>
                  {/* Always in the DOM, hidden when collapsed. It carries
                      data-speakable, so rendering it only on click meant the
                      speakable selector pointed at nothing in the served HTML. */}
                  <p
                    hidden={!isOpen}
                    data-speakable
                    className="faq-answer mt-3.5 text-[14.5px] leading-[1.65] text-white/80 max-w-[62ch]"
                  >
                    {item.a}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
