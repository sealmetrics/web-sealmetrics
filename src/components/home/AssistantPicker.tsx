"use client";

/* "Choose your assistant": the icon row drives the human instruction, the MCP
   URL pill (assistants only) and the configuration block. Copy buttons use the
   Clipboard API and, when it is refused, select the text so the reader can copy
   it by hand. Nothing is stored. */
import { useRef, useState, type ReactNode } from "react";
import type { Locale } from "./content";
import { VsCodeMark } from "./icons";
import { CHATGPT_DIRECTORY_URL, CLAUDE_DIRECTORY_URL } from "@/lib/start";

const MCP_URL = "https://mcp.sealmetrics.com/mcp";

const K = ({ children }: { children: ReactNode }) => <span className="c-k">{children}</span>;
const Str = ({ children }: { children: ReactNode }) => <span className="c-s">{children}</span>;
const Cm = ({ children }: { children: ReactNode }) => <span className="c-c">{children}</span>;

type Item = { name: string; icon: ReactNode; file: string; human: ReactNode; code: ReactNode; mcp: boolean };

const mask = (src: string, color?: string) => (
  <i className="lg" style={{ ["--m" as string]: `url(${src})`, ...(color ? { background: color } : {}) }} />
);

function items(l: Locale): Item[] {
  const es = l === "es";
  return [
    {
      name: "Claude",
      icon: mask("/logos/tools/claude.svg", "#D97757"),
      file: "Claude.ai · Claude Desktop",
      mcp: true,
      human: es ? (
        <><b>Claude.ai o Claude Desktop:</b> <a className="tlink9" href={CLAUDE_DIRECTORY_URL}>abre Sealmetrics en el directorio de Claude</a> y pulsa Conectar; ahí mismo creas la cuenta o inicias sesión. También puedes añadirlo a mano: Ajustes → Conectores → Añadir conector personalizado, con la URL.</>
      ) : (
        <><b>Claude.ai or Claude Desktop:</b> <a className="tlink9" href={CLAUDE_DIRECTORY_URL}>open Sealmetrics in the Claude directory</a> and click Connect; you create the account or sign in right there. You can also add it by hand: Settings → Connectors → Add custom connector, with the URL.</>
      ),
      code: (
        <>
          <Cm># {es ? "Ajustes → Conectores → Añadir conector personalizado" : "Settings → Connectors → Add custom connector"}</Cm>
          {"\n"}
          {es ? "Nombre" : "Name"}: <Str>Sealmetrics</Str>
          {"\n"}URL:  <Str>{MCP_URL}</Str>
          {"\n\n"}
          <Cm># {es ? "Pulsa Añadir y, si te lo pide, Conectar." : "Click Add, then Connect if prompted."}</Cm>
        </>
      ),
    },
    {
      name: "ChatGPT",
      icon: mask("/logos/tools/openai.svg"),
      file: "ChatGPT",
      mcp: true,
      human: es ? (
        <><b>ChatGPT:</b> <a className="tlink9" href={CHATGPT_DIRECTORY_URL}>abre Sealmetrics en ChatGPT</a> y conecta la app; ahí mismo creas la cuenta o inicias sesión. La disponibilidad depende de tu plan. Después actívalo en el menú de herramientas del chat.</>
      ) : (
        <><b>ChatGPT:</b> <a className="tlink9" href={CHATGPT_DIRECTORY_URL}>open Sealmetrics in ChatGPT</a> and connect the app; you create the account or sign in right there. Availability depends on your plan. Then enable it in the chat tools menu.</>
      ),
      code: (
        <>
          <Cm># {es ? "Ajustes → Conectores → Crear / Añadir conector personalizado" : "Settings → Connectors → Create / Add custom connector"}</Cm>
          {"\n"}
          {es ? "Nombre" : "Name"}: <Str>Sealmetrics</Str>
          {"\n"}MCP Server URL: <Str>{MCP_URL}</Str>
          {"\n\n"}
          <Cm># {es ? "En planes con conectores o en modo desarrollador. Actívalo en el menú de herramientas del chat." : "On plans with connectors, or in developer mode. Enable it in the chat tools menu."}</Cm>
        </>
      ),
    },
    {
      name: "Cursor",
      icon: mask("/logos/tools/cursor.svg"),
      file: "~/.cursor/mcp.json",
      mcp: true,
      human: es ? (
        <><b>Cursor:</b> añade el servidor a ~/.cursor/mcp.json, recarga Cursor y confírmalo en Settings → MCP.</>
      ) : (
        <><b>Cursor:</b> add the server to ~/.cursor/mcp.json, reload Cursor and confirm it in Settings → MCP.</>
      ),
      code: (
        <>
          {"{\n  "}<K>&quot;mcpServers&quot;</K>{": {\n    "}<K>&quot;sealmetrics&quot;</K>{": {\n      "}<K>&quot;url&quot;</K>{": "}<Str>&quot;{MCP_URL}&quot;</Str>{"\n    }\n  }\n}"}
        </>
      ),
    },
    {
      name: "VS Code",
      icon: <VsCodeMark className="img" />,
      file: ".vscode/mcp.json",
      mcp: true,
      human: es ? <><b>VS Code:</b> añade el servidor a .vscode/mcp.json.</> : <><b>VS Code:</b> add the server to .vscode/mcp.json.</>,
      code: (
        <>
          {"{\n  "}<K>&quot;servers&quot;</K>{": {\n    "}<K>&quot;sealmetrics&quot;</K>{": {\n      "}<K>&quot;type&quot;</K>{": "}<Str>&quot;http&quot;</Str>{",\n      "}<K>&quot;url&quot;</K>{": "}<Str>&quot;{MCP_URL}&quot;</Str>{"\n    }\n  }\n}"}
        </>
      ),
    },
    {
      name: "Codex",
      icon: mask("/logos/tools/openai.svg"),
      file: "~/.codex/config.toml",
      mcp: true,
      human: es ? (
        <><b>Codex:</b> añade el servidor a ~/.codex/config.toml y reinicia Codex.</>
      ) : (
        <><b>Codex:</b> add the server to ~/.codex/config.toml and restart Codex.</>
      ),
      code: (
        <>
          <K>[mcp_servers.sealmetrics]</K>
          {"\nurl = "}<Str>&quot;{MCP_URL}&quot;</Str>
        </>
      ),
    },
    {
      name: "API",
      icon: <span className="api">{"{ }"}</span>,
      file: "API REST · X-API-Key",
      mcp: false,
      human: es ? (
        <><b>Tu propio agente, por API:</b> API REST con una clave de solo lectura en la cabecera X-API-Key. Las claves se crean en Ajustes → API Keys.</>
      ) : (
        <><b>Your own agent, through the API:</b> REST API with a read-only key in the X-API-Key header. Keys are created in Settings → API Keys.</>
      ),
      code: (
        <>
          {"curl "}<Str>&quot;https://my.sealmetrics.com/api/v1/stats/overview?site_id={es ? "TU_SITE_ID" : "YOUR_SITE_ID"}&amp;period=7d&quot;</Str>{" \\\n  -H "}<Str>&quot;X-API-Key: sm_{es ? "tu_clave" : "your_key"}&quot;</Str>
          {"\n\n"}
          <Cm># {es ? "Claves de solo lectura: Ajustes → API Keys" : "Read-only keys: Settings → API Keys"}</Cm>
        </>
      ),
    },
    {
      name: "BigQuery",
      icon: mask("/logos/brands/bigquery.svg", "#669DF6"),
      file: "BigQuery · fact_conversions",
      mcp: false,
      human: es ? (
        <><b>Tu propio agente o tu BI, por BigQuery:</b> Sealmetrics exporta los datos agregados a tu proyecto cada día o cada hora. Se configura en Ajustes → Integraciones → BigQuery.</>
      ) : (
        <><b>Your own agent or BI, through BigQuery:</b> Sealmetrics exports the aggregated data to your project daily or hourly. Set it up in Site Config → Integrations → BigQuery.</>
      ),
      code: (
        <>
          <K>SELECT</K>{" utm_source, utm_medium,\n  "}<K>SUM</K>{"(count) "}<K>AS</K>{" conversions, "}<K>SUM</K>{"(revenue) "}<K>AS</K>{" revenue\n"}
          <K>FROM</K> <Str>`{es ? "tu-proyecto" : "your-project"}.sealmetrics.fact_conversions`</Str>
          {"\n"}<K>WHERE</K>{" date >= "}<K>DATE_SUB</K>{"("}<K>CURRENT_DATE</K>{"(), "}<K>INTERVAL</K>{" 30 "}<K>DAY</K>{")\n"}
          <K>GROUP BY</K>{" utm_source, utm_medium\n"}
          <K>ORDER BY</K>{" revenue "}<K>DESC</K>
        </>
      ),
    },
  ];
}

const TXT = {
  en: {
    assistants: "Assistants · MCP",
    own: "Your own agents",
    see: "See the configuration",
    first: "First question",
    firstQ: "Brief me on last week in my store, against the previous week.",
    copyUrl: "Copy the MCP server URL",
    copyCfg: "Copy the configuration",
    copyQ: "Copy the first question",
    ok: "Copied.",
    fail: "Could not copy. The text is selected: copy it with Ctrl+C or Cmd+C.",
  },
  es: {
    assistants: "Asistentes · MCP",
    own: "Tus propios agentes",
    see: "Ver la configuración",
    first: "Primera pregunta",
    firstQ: "Resúmeme la última semana en mi tienda, frente a la anterior.",
    copyUrl: "Copiar la URL del servidor MCP",
    copyCfg: "Copiar la configuración",
    copyQ: "Copiar la primera pregunta",
    ok: "Copiado.",
    fail: "No se ha podido copiar. El texto está seleccionado: cópialo con Ctrl+C o Cmd+C.",
  },
};

export function useCopy(locale: Locale) {
  const [toast, setToast] = useState<string | null>(null);
  const [mark, setMark] = useState<Record<string, string>>({});
  const hide = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copy = async (key: string, el: HTMLElement | null) => {
    if (!el) return;
    const text = el.innerText.trim();
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await Promise.race([
          navigator.clipboard.writeText(text),
          new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 1500)),
        ]);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = window.getSelection();
        s?.removeAllRanges();
        s?.addRange(r);
      } catch {
        /* selection is best effort */
      }
    }
    setMark((m) => ({ ...m, [key]: ok ? "✓" : "!" }));
    setTimeout(() => setMark((m) => ({ ...m, [key]: "" })), 1600);
    setToast(ok ? TXT[locale].ok : TXT[locale].fail);
    if (hide.current) clearTimeout(hide.current);
    hide.current = setTimeout(() => setToast(null), 3200);
  };
  const toastEl = (
    <div className={`v5h-toast${toast ? " on" : ""}`} role="status" aria-live="polite">
      {toast}
    </div>
  );
  return { copy, mark, toastEl };
}

export function CopyBtn({ label, state, onClick }: { label: string; state?: string; onClick: () => void }) {
  return (
    <button type="button" className="iconbtn" aria-label={label} onClick={onClick}>
      <span aria-hidden="true">{state || "⧉"}</span>
    </button>
  );
}

export function AssistantPicker({ locale }: { locale: Locale }) {
  const T = TXT[locale];
  const list = items(locale);
  const [cur, setCur] = useState(0);
  const { copy, mark, toastEl } = useCopy(locale);
  const urlRef = useRef<HTMLElement>(null);
  const cfgRef = useRef<HTMLDivElement>(null);
  const qRef = useRef<HTMLSpanElement>(null);
  const it = list[cur];

  const btn = (i: number) => (
    <button key={list[i].name} type="button" aria-pressed={cur === i} className={cur === i ? "on" : ""} onClick={() => setCur(i)}>
      <span className="ic" aria-hidden="true">
        {list[i].icon}
      </span>
      {list[i].name}
    </button>
  );

  return (
    <>
      <div className="icons6" data-md="skip">
        <span className="glab10">{T.assistants}</span>
        {[0, 1, 2, 3, 4].map(btn)}
        <span className="glab10">{T.own}</span>
        {[5, 6].map(btn)}
      </div>
      <p className="human10" aria-live="polite">
        {it.human}
      </p>
      {it.mcp ? (
        <div className="pillcode">
          <span className="dim">URL</span>
          <b ref={urlRef}>{MCP_URL}</b>
          <CopyBtn label={T.copyUrl} state={mark.url} onClick={() => copy("url", urlRef.current)} />
        </div>
      ) : null}
      <details className="cfg10" data-md="skip">
        <summary>{T.see}</summary>
        <div className="code">
          <div className="ctabs">
            <span className="file">{it.file}</span>
            <CopyBtn label={T.copyCfg} state={mark.cfg} onClick={() => copy("cfg", cfgRef.current)} />
          </div>
          <div className="cbody" ref={cfgRef}>
            {it.code}
          </div>
        </div>
      </details>
      <div className="first10">
        <span className="k">{T.first}</span>
        <span className="qbox">
          <span ref={qRef}>{T.firstQ}</span>
          <CopyBtn label={T.copyQ} state={mark.q} onClick={() => copy("q", qRef.current)} />
        </span>
      </div>
      {toastEl}
    </>
  );
}
