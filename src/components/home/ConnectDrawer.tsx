"use client";

/* "Already use the Sealmetrics package…?" opens a side panel with the three
   ways in. A native <dialog> gives focus trapping and Escape for free. */
import { useRef, useState } from "react";
import { REGISTER_URL, type Locale } from "./content";
import { startHref } from "@/lib/start";
import { CopyBtn, useCopy } from "./AssistantPicker";

const TXT = {
  en: {
    alt: "Already use the Sealmetrics package in Claude Desktop or Codex?",
    open: "Create the account from there →",
    close: "Close",
    badge: "Connect it to your agent",
    h: "Two ways in. Pick yours.",
    offer: "First million events free, in total and with no expiry. No credit card.",
    tabs: ["New account", "I have an account", "Other assistant"],
    pasteH: "Paste this in Claude Desktop or Codex",
    pasteSub: "Needs the Sealmetrics package. Your agent asks you to accept the Terms first.",
    prompt: "Create a Sealmetrics analytics site for [your domain]",
    copyPrompt: "Copy the prompt",
    mcpH: "Add the remote MCP server",
    copyUrl: "Copy the MCP server URL",
    mcpSub: "Claude, ChatGPT, Cursor, Codex and VS Code. In ChatGPT it depends on your plan. Read-only.",
    other: "Connect Sealmetrics from your assistant's directory, or with a one-click install in Cursor and VS Code. You create the account in the connector's own sign-in window.",
    cta: "Start now →",
    web: "I'd rather open the account on the web →",
  },
  es: {
    alt: "¿Ya usas el paquete de Sealmetrics en Claude Desktop o Codex?",
    open: "Crea la cuenta desde ahí →",
    close: "Cerrar",
    badge: "Conéctalo a tu agente",
    h: "Dos caminos. Elige el tuyo.",
    offer: "Primer millón de eventos gratis, en total y sin caducidad. Sin tarjeta de crédito.",
    tabs: ["Cuenta nueva", "Ya tengo cuenta", "Otro asistente"],
    pasteH: "Pega esto en Claude Desktop o Codex",
    pasteSub: "Necesita el paquete de Sealmetrics. Tu agente te pide aceptar los términos antes.",
    prompt: "Crea un sitio de analítica de Sealmetrics para [tu dominio]",
    copyPrompt: "Copiar el prompt",
    mcpH: "Añade el servidor MCP remoto",
    copyUrl: "Copiar la URL del servidor MCP",
    mcpSub: "Claude, ChatGPT, Cursor, Codex y VS Code. En ChatGPT depende de tu plan. Solo lectura.",
    other: "Conecta Sealmetrics desde el directorio de tu asistente, o con la instalación en un clic de Cursor y VS Code. La cuenta se crea en la propia ventana de inicio de sesión del conector.",
    cta: "Empieza ahora →",
    web: "Prefiero abrir la cuenta en la web →",
  },
};

export function ConnectDrawer({ locale }: { locale: Locale }) {
  const T = TXT[locale];
  const dlg = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(0);
  const { copy, mark, toastEl } = useCopy(locale);
  const pRef = useRef<HTMLSpanElement>(null);
  const uRef = useRef<HTMLSpanElement>(null);

  return (
    <>
      <p className="alt10">
        {T.alt}{" "}
        <button
          type="button"
          className="tlink9 linkbtn"
          onClick={() => {
            setTab(0);
            dlg.current?.showModal();
          }}
        >
          {T.open}
        </button>
      </p>
      <dialog
        ref={dlg}
        className="v5h-drawer"
        data-md="skip"
        aria-labelledby="v5h-drawer-h"
        onClick={(e) => {
          if (e.target === dlg.current) dlg.current?.close();
        }}
      >
        <div className="dr-in">
          <button type="button" className="iconbtn x" aria-label={T.close} onClick={() => dlg.current?.close()}>
            <span aria-hidden="true">✕</span>
          </button>
          <span className="dr-badge">{T.badge}</span>
          <h2 id="v5h-drawer-h" className="dr-h">
            {T.h}
          </h2>
          <p className="dr-offer">{T.offer}</p>
          <div className="seg" role="tablist">
            {T.tabs.map((t, i) => (
              <button key={t} type="button" role="tab" aria-selected={tab === i} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>
                {t}
              </button>
            ))}
          </div>
          {tab === 0 ? (
            <div className="pane" role="tabpanel">
              <p className="pt">{T.pasteH}</p>
              <p className="ps">{T.pasteSub}</p>
              <div className="box">
                <span ref={pRef}>{T.prompt}</span>
                <CopyBtn label={T.copyPrompt} state={mark.p} onClick={() => copy("p", pRef.current)} />
              </div>
            </div>
          ) : null}
          {tab === 1 ? (
            <div className="pane" role="tabpanel">
              <p className="pt">{T.mcpH}</p>
              <div className="box">
                <span ref={uRef}>https://mcp.sealmetrics.com/mcp</span>
                <CopyBtn label={T.copyUrl} state={mark.u} onClick={() => copy("u", uRef.current)} />
              </div>
              <p className="ps">{T.mcpSub}</p>
            </div>
          ) : null}
          {tab === 2 ? (
            <div className="pane" role="tabpanel">
              <div className="note">{T.other}</div>
              <a className="v5h-btn acid" href={startHref(locale)}>
                {T.cta}
              </a>
            </div>
          ) : null}
          <div className="sep" />
          <a className="v5h-btn ghost wide" href={REGISTER_URL}>
            {T.web}
          </a>
        </div>
        {toastEl}
      </dialog>
    </>
  );
}
