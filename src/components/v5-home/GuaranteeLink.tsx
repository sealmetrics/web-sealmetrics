"use client";

/* Hero link to the guarantee answer: jumps to it and opens it. */
export function GuaranteeLink({ label }: { label: string }) {
  return (
    <a
      href="#faq-g"
      onClick={() => {
        const d = document.getElementById("faq-g");
        if (d instanceof HTMLDetailsElement) d.open = true;
      }}
    >
      {label} <span aria-hidden="true">→</span>
    </a>
  );
}
