"use client";

/* Simulated AI chat with the Sealmetrics MCP server (hero). Example data, and
   the window says so twice: in its title bar and in the caption below it.
   No storage of any kind; state lives in this component only.
   With prefers-reduced-motion the sessions appear at once, with no typing and
   no moving cursor. */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "./content";
import { CHAT, FUNNEL, type Cell, type SessionKey } from "./chat-data";
import { OutlookMark, SlackMark, TeamsMark, WhatsAppMark } from "./icons";

type View = "all" | "cam" | "bol";
const KEYS: SessionKey[] = ["roas", "funnel", "products", "supervision"];

function funnelRows(view: View) {
  if (view !== "all") return FUNNEL[view];
  return FUNNEL.cam.map((r, i) => [r[0], ...r.slice(1).map((v, j) => (v as number) + (FUNNEL.bol[i][j + 1] as number))]) as typeof FUNNEL.cam;
}

export function HeroChat({ locale }: { locale: Locale }) {
  const T = CHAT[locale];
  const es = locale === "es";
  const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, es ? "." : ",");
  const pct = (r: number) => (r * 100).toFixed(0) + (es ? " %" : "%");

  // Server render and no-JS: the first session, finished.
  const [key, setKey] = useState<SessionKey>("roas");
  const [typed, setTyped] = useState("");
  const [userMsg, setUserMsg] = useState<string | null>(T.sessions.roas.prompt);
  const [lead, setLead] = useState<string | null>(T.sessions.roas.lead);
  const [art, setArt] = useState(true);
  const [view, setView] = useState<View>("all");
  const [menu, setMenu] = useState(false);
  const [ask, setAsk] = useState(false);
  const [pressed, setPressed] = useState<string | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, on: false, click: false });
  const [rowsAnim, setRowsAnim] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const run = useRef(0);
  const reduce = useRef(false);

  const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, reduce.current ? 0 : ms));

  const el = (sel: string) => root.current?.querySelector<HTMLElement>(sel) ?? null;

  const moveTo = async (sel: string) => {
    const target = el(sel);
    const box = root.current;
    if (!target || !box) return;
    const r = target.getBoundingClientRect();
    const c = box.getBoundingClientRect();
    setCursor((s) => ({ ...s, on: true, x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height / 2 }));
    await sleep(950);
  };
  const click = async (id: string) => {
    setCursor((s) => ({ ...s, click: true }));
    setPressed(id);
    await sleep(180);
    setCursor((s) => ({ ...s, click: false }));
    setPressed(null);
  };
  const typeInto = (set: (v: string) => void, text: string, id: number, ms: number) =>
    new Promise<boolean>((res) => {
      if (reduce.current) {
        set(text);
        return res(run.current === id);
      }
      let i = 0;
      const step = () => {
        if (run.current !== id) return res(false);
        if (i <= text.length) {
          set(text.slice(0, i));
          i++;
          setTimeout(step, ms);
        } else res(true);
      };
      step();
    });

  const play = useCallback(
    async (k: SessionKey) => {
      const id = ++run.current;
      const S = T.sessions[k];
      const still = () => run.current === id;
      const motion = !reduce.current;
      setKey(k);
      setUserMsg(null);
      setLead(null);
      setArt(false);
      setTyped("");
      setMenu(false);
      setAsk(false);
      setView("all");
      setRowsAnim(motion);
      if (motion) {
        await moveTo(`[data-s="${k}"]`);
        if (!still()) return;
        await click(`s-${k}`);
        if (!still()) return;
        setCursor((s) => ({ ...s, on: false }));
        await sleep(250);
        if (!still()) return;
        if (!(await typeInto(setTyped, S.prompt, id, 26))) return;
        await sleep(350);
      }
      setTyped("");
      setUserMsg(S.prompt);
      await sleep(300);
      if (!still()) return;
      setLead("");
      if (!(await typeInto(setLead, S.lead, id, 14))) return;
      await sleep(250);
      if (!still()) return;
      setArt(true);
      if (k === "funnel" && motion) {
        await sleep(900);
        if (!still()) return;
        for (const next of ["cam", "bol"] as View[]) {
          await moveTo("[data-filter]");
          if (!still()) return;
          await click("filter");
          setMenu(true);
          await sleep(250);
          if (!still()) return;
          await moveTo(`[data-c="${next}"]`);
          if (!still()) return;
          await click(`c-${next}`);
          setMenu(false);
          setRowsAnim(false);
          setView(next);
          await sleep(next === "cam" ? 700 : 1600);
          if (!still()) return;
        }
        setCursor((s) => ({ ...s, on: false }));
        play("products");
        return;
      }
      if (k === "supervision") {
        await sleep(1100);
        if (!still()) return;
        setAsk(true);
      }
      setCursor((s) => ({ ...s, on: false }));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale],
  );

  // Start once, when the window is first on screen.
  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = root.current;
    if (!node || reduce.current) return;
    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !done) {
          done = true;
          io.disconnect();
          play("roas");
        }
      },
      { threshold: 0.35 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      run.current++;
    };
  }, [play]);

  const S = T.sessions[key];
  const viewName = view === "all" ? T.all : T[view];

  const cell = (c: Cell) => (typeof c === "object" ? c.v : c);
  const cls = (c: Cell) => (typeof c === "object" ? c.cls : undefined);

  let table: ReactNode = null;
  if (key === "funnel") {
    const rows = funnelRows(view);
    const t = [0, 0, 0, 0, 0, 0];
    rows.forEach((r) => r.slice(1).forEach((v, j) => (t[j + 1] += v as number)));
    const avg: Record<number, number> = { 2: t[2] / t[1], 3: t[3] / t[2], 4: t[4] / t[3], 5: t[5] / t[4] };
    const mark = (rate: number, a: number) => (rate / a >= 1.1 ? "up" : rate / a <= 0.9 ? "dn" : undefined);
    table = (
      <>
        <thead>
          <tr>
            {T.funnelHead.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody key={`f-${view}`}>
          {rows.map((r, i) => (
            <tr key={r[0]} style={{ ["--d" as string]: rowsAnim ? `${i * 0.12}s` : "0s" }}>
              <th scope="row">{r[0] === "Orgánico" ? T.organic : r[0]}</th>
              <td>{fmt(r[1])}</td>
              {[2, 3, 4, 5].map((c) => {
                const rate = (r[c] as number) / (r[c - 1] as number);
                return (
                  <td key={c} className={mark(rate, avg[c])}>
                    {fmt(r[c] as number)}
                    <small>{pct(rate)}</small>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
        <tfoot key={`t-${view}`}>
          <tr>
            <th scope="row">{T.total}</th>
            <td>{fmt(t[1])}</td>
            {[2, 3, 4, 5].map((c) => (
              <td key={c}>
                {fmt(t[c])}
                <small>{pct(avg[c])}</small>
              </td>
            ))}
          </tr>
        </tfoot>
      </>
    );
  } else if (S.head && S.rows) {
    table = (
      <>
        <thead>
          <tr>
            {S.head.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody key={`b-${key}`}>
          {S.rows.map((r, i) => (
            <tr key={i} style={{ ["--d" as string]: rowsAnim ? `${i * 0.12}s` : "0s" }}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th scope="row" key={j}>
                    {cell(c)}
                  </th>
                ) : (
                  <td key={j} className={cls(c)}>
                    {cell(c)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </>
    );
  }

  const note = key === "funnel" ? T.note.replace("{c}", viewName) : S.note;

  return (
    <div className="hv-full">
      <div className="cd" ref={root} role="group" aria-label={T.tag} data-md="skip">
        <div className="cd-bar">
          <span className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>Claude</span>
          <span className="cd-tag">{T.tag}</span>
        </div>
        <div className="cd-body">
          <div className="cd-side">
            <span className="cd-new">+ {T.newChat}</span>
            {KEYS.map((k) => (
              <button
                key={k}
                type="button"
                data-s={k}
                aria-pressed={key === k}
                className={`cd-s${key === k ? " on" : ""}${pressed === `s-${k}` ? " press" : ""}`}
                onClick={() => play(k)}
              >
                {T.sessions[k].side}
              </button>
            ))}
          </div>
          <div className="cd-main">
            {userMsg ? <div className="cd-u">{userMsg}</div> : null}
            {lead !== null ? (
              <div className="cd-a">
                <p>{lead}</p>
              </div>
            ) : null}
            <div className={`cd-art${art ? " show" : ""}`}>
              <div className="cd-art-h">
                <span className="cd-ttl">{S.title}</span>
                {key === "funnel" ? (
                  <div className="cd-fwrap">
                    <button
                      type="button"
                      data-filter
                      className={`cd-filter${pressed === "filter" ? " press" : ""}`}
                      aria-expanded={menu}
                      onClick={() => setMenu((m) => !m)}
                    >
                      {T.filter}: {viewName} <span aria-hidden="true">▾</span>
                    </button>
                    <div className={`cd-menu${menu ? " open" : ""}`}>
                      {(["all", "cam", "bol"] as View[]).map((c) => (
                        <button
                          key={c}
                          type="button"
                          data-c={c}
                          className={`${view === c ? "cur" : ""}${pressed === `c-${c}` ? " hl" : ""}`}
                          onClick={() => {
                            setRowsAnim(false);
                            setView(c);
                            setMenu(false);
                          }}
                        >
                          {c === "all" ? T.all : T[c]}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
              <div className="cd-ft">
                <table className="cd-tab">{table}</table>
              </div>
              <p className="cd-note">{note}</p>
            </div>
            {ask ? (
              <div className="cd-ask">
                <p>{T.ask}</p>
                <div className="cd-chips">
                  <span className="cd-chip">
                    <OutlookMark />
                    Outlook
                  </span>
                  <span className="cd-chip">
                    <TeamsMark />
                    Teams
                  </span>
                  <span className="cd-chip">
                    <WhatsAppMark />
                    WhatsApp
                  </span>
                  <span className="cd-chip">
                    <SlackMark />
                    Slack
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <div className="cd-input">
          <span>{typed}</span>
          <span className="caret" aria-hidden="true" />
          <button className="cd-replay" type="button" onClick={() => play(key)}>
            {T.replay}
          </button>
        </div>
        <div
          className={`cd-cursor${cursor.on ? " on" : ""}${cursor.click ? " click" : ""}`}
          style={{ transform: `translate(${cursor.x}px,${cursor.y}px)` }}
          aria-hidden="true"
        >
          <svg width="20" height="24" viewBox="0 0 20 24">
            <path d="M2 2 L2 19 L6.5 15 L9.5 22 L12 21 L9 14 L15 14 Z" fill="#fff" stroke="#111" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <span>Marketer</span>
        </div>
      </div>
      <p className="who9">{T.who}</p>
    </div>
  );
}
