"use client";

/* "Why the source matters" scene: illustrative values (platforms 164, cookie
   analytics 70, store 100). Frame 0 is rendered on the server, so the three
   figures are on the page before any script runs. It plays once when seen;
   with prefers-reduced-motion it jumps to its last frame. */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "./content";

const BASE = 240, K = 1.06, DX = 30, DY = -16, W = 96;
const X = { P: 14, A: 244, R: 452 };
const SEG = [
  { k: "Google", v: 60 },
  { k: "Meta", v: 50 },
  { k: "TikTok", v: 24 },
  { k: "SEO", v: 30 },
];
const PAL = {
  seg: [
    ["#6f736c", "#8b8f87", "#565a54"],
    ["#5f635d", "#7b7f78", "#4a4e48"],
    ["#52564f", "#6d716a", "#3f433d"],
    ["#464a44", "#61655e", "#353933"],
  ],
  A: ["#8b8f87", "#aeb2aa", "#666a63"],
  R: ["#FFFDF7", "#ffffff", "#cfcabb"],
  LIME: ["#CBFF3D", "#e4ff96", "#98c41c"],
};
const RED = "#B5423B";
const pts = (p: number[][]) => p.map((q) => q.join(",")).join(" ");

function Cube({ x, y = BASE, h, c, top, red }: { x: number; y?: number; h: number; c: string[]; top: boolean; red?: boolean }) {
  const stroke = red ? { stroke: RED, strokeWidth: 2.5, strokeLinejoin: "round" as const } : {};
  return (
    <>
      <polygon points={pts([[x + W, y], [x + W, y - h], [x + W + DX, y - h + DY], [x + W + DX, y + DY]])} fill={c[2]} {...stroke} />
      <polygon points={pts([[x, y], [x + W, y], [x + W, y - h], [x, y - h]])} fill={c[0]} {...stroke} />
      {top ? <polygon points={pts([[x, y - h], [x + W, y - h], [x + W + DX, y - h + DY], [x + DX, y - h + DY]])} fill={c[1]} /> : null}
    </>
  );
}

const COPY = {
  en: {
    labels: [["ADS + SEO", "ADS + SEO"], ["COOKIE ANALYTICS", "COOKIES"], ["YOUR STORE (REFERENCE)", "YOUR STORE"]],
    compares: ["SEALMETRICS COMPARES WITH THIS", "COMPARED WITH THIS"],
    stamp: "STORE",
    act1: "NOT COMPARED",
    act2: "COMPARE WITH YOUR SALES",
    replay: "Replay",
    sr: "Illustrative example: your ads and SEO add up to 164, cookie analytics says 70 and your real sales are 100. An AI agent decides on 164 or on 70. Sealmetrics compares your analytics with your real sales, so you see the gap before deciding.",
    a: (
      <>
        Your ads and SEO add up to <b>164</b>. Cookie analytics says <b>70</b>. Your store recorded <b>100</b>.
      </>
    ),
    b: (
      <>
        <span className="red">Your agent decides on 164 or on 70.</span> And it doesn&apos;t doubt.
      </>
    ),
    c: <span className="hl">Sealmetrics compares your analytics with your real sales. You see the gap before deciding.</span>,
  },
  es: {
    labels: [["ANUNCIOS + SEO", "ANUNCIOS + SEO"], ["ANALÍTICA CON COOKIES", "COOKIES"], ["TU TIENDA (REFERENCIA)", "TU TIENDA"]],
    compares: ["SEALMETRICS COMPARA CON ESTO", "SE COMPARA CON ESTO"],
    stamp: "TIENDA",
    act1: "SIN COMPARAR",
    act2: "COMPARA CON TUS VENTAS",
    replay: "Otra vez",
    sr: "Ejemplo ilustrativo: tus anuncios y el SEO suman 164, la analítica con cookies dice 70 y tus ventas reales son 100. Un agente de IA decide con 164 o con 70. Sealmetrics compara tu analítica con tus ventas reales, para que veas la diferencia antes de decidir.",
    a: (
      <>
        Tus anuncios y el SEO suman <b>164</b>. Tu analítica con cookies dice <b>70</b>. Tu tienda registró <b>100</b>.
      </>
    ),
    b: (
      <>
        <span className="red">Tu agente decide con 164 o con 70.</span> Y no duda.
      </>
    ),
    c: <span className="hl">Sealmetrics compara tu analítica con tus ventas reales. Ves la diferencia antes de decidir.</span>,
  },
};

const LBL_X = [90, 307, 515];
const RAY = { x: 196, y: 228 };
const top = (x: number, v: number) => ({ x: x + W / 2 + DX / 2, y: BASE - v * K + DY / 2 });

export function SourceStage({ locale }: { locale: Locale }) {
  const C = COPY[locale];
  const [st, setSt] = useState({ red: false, lime: false, dim: false });
  const [cap, setCap] = useState<"a" | "b" | "c">("a");
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reduce = useRef(false);

  const q = (k: string) => root.current?.querySelector<SVGElement>(`[data-k="${k}"]`) ?? null;

  const tween = (ms: number, fn: (e: number) => void, done?: () => void) => {
    if (reduce.current) {
      fn(1);
      done?.();
      return;
    }
    const t0 = performance.now();
    const f = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      fn(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(f);
      else done?.();
    };
    requestAnimationFrame(f);
  };

  const sight = (k: string, to: { x: number; y: number }, color: string) => {
    const s = q(k);
    if (!s) return;
    s.setAttribute("stroke", color);
    s.setAttribute("opacity", "1");
    tween(420, (e) => {
      s.setAttribute("x1", String(RAY.x));
      s.setAttribute("y1", String(RAY.y));
      s.setAttribute("x2", String(RAY.x + (to.x - RAY.x) * e));
      s.setAttribute("y2", String(RAY.y + (to.y - RAY.y) * e));
    });
  };

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, reduce.current ? 0 : ms));
    setSt({ red: false, lime: false, dim: false });
    setCap("a");
    ["sight", "sight2", "beam"].forEach((k) => q(k)?.setAttribute("opacity", "0"));
    q("stamp")?.setAttribute("transform", "translate(560 60) rotate(-12) scale(0)");
    q("eyes")?.setAttribute("transform", "");
    q("robot")?.setAttribute("transform", "translate(196 218)");
    at(1300, () => {
      q("eyes")?.setAttribute("transform", "translate(-5 -3)");
      sight("sight", top(X.P, 164), RED);
    });
    at(1900, () => {
      q("eyes")?.setAttribute("transform", "translate(5 -2)");
      sight("sight2", top(X.A, 70), RED);
      setSt({ red: true, lime: false, dim: false });
      setCap("b");
    });
    at(3900, () => {
      const b = q("beam");
      if (!b) return;
      b.setAttribute("opacity", "1");
      tween(1000, (e) => b.setAttribute("x", String(-140 + e * 840)), () => b.setAttribute("opacity", "0"));
    });
    at(4300, () => {
      setSt({ red: false, lime: false, dim: true });
      ["sight", "sight2"].forEach((k) => q(k)?.setAttribute("opacity", "0"));
    });
    at(4600, () => {
      setSt({ red: false, lime: true, dim: true });
      setCap("c");
    });
    at(4950, () => {
      tween(380, (e) => q("stamp")?.setAttribute("transform", `translate(560 60) rotate(-12) scale(${e < 0.8 ? e * 1.25 : 1 + (1 - e) * 0.6})`));
      q("eyes")?.setAttribute("transform", "translate(6 -2)");
      q("robot")?.setAttribute("transform", "translate(212 216) rotate(4)");
      sight("sight", top(X.R, 100), "#CBFF3D");
    });
  }, []);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = root.current;
    if (!node) return;
    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !done) {
          done = true;
          io.disconnect();
          play();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    const pending = timers.current;
    return () => {
      io.disconnect();
      pending.forEach(clearTimeout);
    };
  }, [play]);

  const txt = (v: number, x: number, color: string, dimmed: boolean) => ({
    x: x + W / 2 + DX / 2,
    y: BASE - v * K + DY - 10,
    fill: color,
    opacity: dimmed ? 0.35 : 1,
  });
  const wrong = st.red ? "#ff8f86" : "#FFFDF7";

  // Floor grid, fixed.
  const floor: number[][] = [];
  for (let y = 204; y <= 310; y += 16) floor.push([0, y, 640, y]);
  for (let x = -300; x <= 700; x += 56) floor.push([x, 310, x + (110 * DX) / -DY, 200]);

  let y = BASE;
  const segs = SEG.map((s, i) => {
    const h = s.v * K;
    const out = { ...s, y, h, i };
    y -= h;
    return out;
  });

  return (
    <div className="stage6" ref={root}>
      <div className="s5-top" aria-hidden="true" data-md="skip">
        <span />
        <span className="st">
          <i className="dot" /> {cap === "c" ? C.act2 : C.act1}
        </span>
      </div>
      <p className="sr-only">{C.sr}</p>
      <svg className="iso" viewBox="0 0 640 312" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="v5h-beam" x1="0" x2="1">
            <stop offset="0" stopColor="#CBFF3D" stopOpacity="0" />
            <stop offset=".5" stopColor="#CBFF3D" stopOpacity=".5" />
            <stop offset="1" stopColor="#CBFF3D" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="v5h-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#CBFF3D" stopOpacity=".45" />
            <stop offset="1" stopColor="#CBFF3D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="v5h-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".4" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="v5h-floor">
            <rect x="0" y="196" width="640" height="120" fill="url(#v5h-fade)" />
          </mask>
        </defs>
        <g mask="url(#v5h-floor)" stroke="rgba(203,255,61,.2)" strokeWidth="1">
          {floor.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
        </g>
        <ellipse cx="520" cy="240" rx="120" ry="34" fill="url(#v5h-glow)" opacity={st.lime ? 1 : 0} />
        <g opacity={st.dim ? 0.3 : 1}>
          {segs.map((s) => (
            <g key={s.k}>
              <Cube x={X.P} y={s.y} h={s.h} c={PAL.seg[s.i]} top={s.i === SEG.length - 1} />
            </g>
          ))}
          {segs.map((s) => (
            <text key={`t${s.k}`} x={X.P + W / 2} y={s.y - s.h / 2 + 4} textAnchor="middle" className="seg" fill="#FFFFFF">
              {s.k} {s.v}
            </text>
          ))}
          {st.red ? (
            <polygon points={pts([[X.P, BASE], [X.P + W, BASE], [X.P + W, BASE - 164 * K], [X.P, BASE - 164 * K]])} fill="none" stroke={RED} strokeWidth="2.5" />
          ) : null}
        </g>
        <g opacity={st.dim ? 0.3 : 1}>
          <Cube x={X.A} h={70 * K} c={PAL.A} top red={st.red} />
        </g>
        <g>
          <Cube x={X.R} h={100 * K} c={st.lime ? PAL.LIME : PAL.R} top />
        </g>
        <text className="num" textAnchor="middle" {...txt(164, X.P, wrong, st.dim)}>164</text>
        <text className="num" textAnchor="middle" {...txt(70, X.A, wrong, st.dim)}>70</text>
        <text className="num" textAnchor="middle" {...txt(100, X.R, st.lime ? "#CBFF3D" : "#FFFDF7", false)}>100</text>
        {C.labels.map(([d, m], i) => (
          <text key={i} className="lbl" x={LBL_X[i]} y="280" textAnchor="middle">
            <tspan className="d">{d}</tspan>
            <tspan className="m">{m}</tspan>
          </text>
        ))}
        <text className="cmp" x="498" y="300" fill="#CBFF3D" textAnchor="middle" opacity={st.lime ? 1 : 0}>
          <tspan className="d">{C.compares[0]}</tspan>
          <tspan className="m">{C.compares[1]}</tspan>
        </text>
        <line data-k="sight" stroke={RED} strokeWidth="2" strokeDasharray="5 5" opacity="0" />
        <line data-k="sight2" stroke={RED} strokeWidth="2" strokeDasharray="5 5" opacity="0" />
        <rect data-k="beam" x="-140" y="10" width="120" height="270" fill="url(#v5h-beam)" opacity="0" />
        <g data-k="robot" transform="translate(196 218)">
          <ellipse cx="0" cy="60" rx="30" ry="6" fill="#000" opacity=".45" />
          <line x1="0" y1="-15" x2="0" y2="0" stroke="#8b918a" strokeWidth="2.2" />
          <circle className="ant" cx="0" cy="-17" r="5" fill="#CBFF3D" />
          <rect x="-30" y="-2" width="60" height="42" rx="13" fill="#3a403b" stroke="#8b918a" strokeWidth="1.5" />
          <rect x="-24" y="4" width="48" height="30" rx="9" fill="#0d100e" />
          <g data-k="eyes">
            <circle cx="-10" cy="19" r="6.5" fill="#CBFF3D" />
            <circle cx="10" cy="19" r="6.5" fill="#CBFF3D" />
            <circle cx="-8" cy="17" r="2" fill="#fff" opacity=".8" />
            <circle cx="12" cy="17" r="2" fill="#fff" opacity=".8" />
          </g>
          <rect x="-19" y="43" width="38" height="18" rx="7" fill="#3a403b" stroke="#8b918a" strokeWidth="1.5" />
        </g>
        <g data-k="stamp" transform="translate(560 60) rotate(-12) scale(0)">
          <circle r="36" fill="#CBFF3D" />
          <text y="5" textAnchor="middle" className="stamp">
            {C.stamp}
          </text>
        </g>
      </svg>
      <div className={`caption6${cap === "c" ? " right" : ""}`}>
        <span key={cap}>{C[cap]}</span>
      </div>
      <div className="s5-foot" data-md="skip">
        <div className="prog" aria-hidden="true">
          <i style={{ ["--p" as string]: 1 }} />
          <i style={{ ["--p" as string]: cap === "c" ? 1 : 0 }} />
        </div>
        <button type="button" className="replay5" onClick={play}>
          <span aria-hidden="true">↻</span> {C.replay}
        </button>
      </div>
    </div>
  );
}
