"use client";

/* The /start router: one card per place the visitor can begin, and the first
   prompts to paste. Every press fires `start_click` with the assistant, so the
   funnel shows which way in people choose. Copy uses the Clipboard API and,
   when it is refused, selects the text so it can be copied by hand. Nothing is
   stored on the device. */
import { useRef, useState } from "react";
import { micro } from "@/lib/analytics";
import type { StartContent, StartOption } from "@/lib/content/start";

const PILL =
  "inline-flex items-center justify-center gap-2 h-[46px] px-5 rounded-pill text-small font-medium no-underline transition-transform hover:-translate-y-px";
const PILL_ACID = `${PILL} bg-acid text-black shadow-acid`;
const PILL_GHOST = `${PILL} border border-line-dark-2 text-text-dark hover:border-white/40`;

function useCopy(t: Pick<StartContent, "copy" | "copied" | "copyFailed">) {
  const [state, setState] = useState<Record<string, string>>({});
  const copy = async (key: string, el: HTMLElement | null) => {
    if (!el) return;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(el.innerText.trim());
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      } catch {
        /* selection is best effort */
      }
    }
    setState((s) => ({ ...s, [key]: ok ? t.copied : t.copyFailed }));
    setTimeout(() => setState((s) => ({ ...s, [key]: "" })), 1800);
  };
  return { state, copy };
}

function OptionCard({
  option,
  primary,
  t,
  copyState,
  onCopy,
}: {
  option: StartOption;
  primary: boolean;
  t: StartContent;
  copyState?: string;
  onCopy: (el: HTMLElement | null) => void;
}) {
  const codeRef = useRef<HTMLElement>(null);
  const track = (action: string) => micro("start_click", { assistant: option.id, action });

  return (
    <li className="flex flex-col rounded-card border border-line-dark bg-night-2 p-6">
      <h3 className="text-h3 font-semibold tracking-[-0.03em] text-text-dark">{option.name}</h3>
      <p className="mt-1 font-mono text-label uppercase tracking-[0.06em] text-muted-dark">{option.where}</p>
      <p className="mt-4 text-small leading-[1.55] text-muted-dark">{option.note}</p>
      {option.help && (
        <p className="mt-2 text-small">
          <a
            href={option.help.href}
            target="_blank"
            rel="noopener"
            className="text-text-dark underline underline-offset-[3px] hover:text-white"
            onClick={() => micro("start_click", { assistant: option.id, action: "download" })}
          >
            {option.help.text} <span aria-hidden>→</span>
          </a>
        </p>
      )}

      {option.kind === "copy" && (
        <pre className="mt-4 overflow-x-auto rounded-box border border-line-dark bg-night p-3 font-mono text-small leading-[1.5] text-text-dark">
          <code ref={codeRef}>{option.code}</code>
        </pre>
      )}

      <div className="mt-auto pt-5">
        {option.kind === "link" ? (
          <a
            href={option.href}
            className={primary ? PILL_ACID : PILL_GHOST}
            onClick={() => track("open")}
            {...(/^https?:\/\//.test(option.href) ? { target: "_blank", rel: "noopener" } : {})}
          >
            {option.action} <span aria-hidden>→</span>
          </a>
        ) : (
          <button
            type="button"
            className={PILL_GHOST}
            onClick={() => {
              track("copy");
              onCopy(codeRef.current);
            }}
          >
            {copyState || option.action}
          </button>
        )}
      </div>
    </li>
  );
}

export function StartPicker({ t }: { t: StartContent }) {
  const { state, copy } = useCopy(t);
  const promptRefs = useRef<Array<HTMLElement | null>>([]);

  return (
    <>
      <ul className="mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3" data-md="skip">
        {t.options.map((option) => (
          <OptionCard
            key={option.id}
            option={option}
            primary={option.id === "claude" || option.id === "chatgpt"}
            t={t}
            copyState={state[option.id]}
            onCopy={(el) => copy(option.id, el)}
          />
        ))}
      </ul>

      <div className="mt-14">
        <h2 className="text-title font-semibold tracking-[-0.045em] text-text-dark">{t.promptH2}</h2>
        <p className="mt-2 text-body text-muted-dark">{t.promptLede}</p>
        <ul className="mt-5 grid list-none gap-3 p-0">
          {t.prompts.map((prompt, i) => (
            <li
              key={prompt}
              className="flex flex-col gap-3 rounded-box border border-line-dark bg-night-2 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <span
                ref={(el) => {
                  promptRefs.current[i] = el;
                }}
                className="font-mono text-small leading-[1.55] text-text-dark"
              >
                {prompt}
              </span>
              <button
                type="button"
                data-md="skip"
                className="shrink-0 self-start rounded-pill border border-line-dark-2 px-4 py-2 text-small text-text-dark hover:border-white/40 sm:self-auto"
                onClick={() => {
                  micro("start_click", { assistant: "prompt", action: "copy", prompt: String(i + 1) });
                  copy(`prompt-${i}`, promptRefs.current[i]);
                }}
              >
                {state[`prompt-${i}`] || t.copy}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
