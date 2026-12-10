/* ============================================================
   Home v5 (EN at /, ES at /es/), built from the mockup v44.
   Server component; the four interactive pieces are client islands:
   HeroChat, SourceStage, AssistantPicker, ConnectDrawer (+ GuaranteeLink).
   Styles: ./home.css, scoped under .v5h.
   ============================================================ */
import Link from "next/link";
import { Actions, Button, Container, Eyebrow, H1, H2, H3, Section, V5Page } from "@/components/v5";
import { Picture } from "@/components/ui/Picture";
import { HOME_FAQ, REGISTER_URL, ROAS_TABLE, homeCopy, href, type Locale } from "./content";
import { OrcaMark, TileIcons } from "./icons";
import { HeroChat } from "./HeroChat";
import { SourceStage } from "./SourceStage";
import { AssistantPicker } from "./AssistantPicker";
import { ConnectDrawer } from "./ConnectDrawer";
import { GuaranteeLink } from "./GuaranteeLink";
import "./home.css";

const LOGOS: { src: string; alt: string; cls?: string }[] = [
  { src: "/logos/clients/incapto.svg", alt: "Incapto" },
  { src: "/logos/clients/palladium.svg", alt: "Palladium Hotel Group", cls: "lg" },
  { src: "/logos/clients/dreamplace.svg", alt: "Dreamplace Hotels", cls: "lg dp" },
  { src: "/logos/clients/crocs.svg", alt: "Crocs" },
  { src: "/logos/clients/desigual.svg", alt: "Desigual" },
  { src: "/logos/clients/juguettos.png", alt: "Juguettos" },
  { src: "/logos/clients/acciona.svg", alt: "Acciona" },
  { src: "La Tostadora", alt: "La Tostadora", cls: "wm" },
  { src: "/logos/clients/dormideo.png", alt: "Dormideo" },
  { src: "/logos/clients/3cat.png", alt: "3Cat" },
  { src: "Rightboat", alt: "Rightboat", cls: "wm" },
];

function LogoSet({ hidden }: { hidden?: boolean }) {
  return (
    <div className="mset" aria-hidden={hidden || undefined} data-md={hidden ? "skip" : undefined}>
      {LOGOS.map((l) =>
        l.cls === "wm" ? (
          <span key={l.alt} className="wm">
            {l.alt}
          </span>
        ) : (
          <Picture
            key={l.alt}
            src={l.src}
            alt={hidden ? "" : l.alt}
            width={170}
            height={44}
            className={l.cls}
          />
        ),
      )}
    </div>
  );
}

const Arrow = () => <span aria-hidden="true">→</span>;

export function V5Home({ locale }: { locale: Locale }) {
  const c = homeCopy(locale);
  const h = (p: string) => href(locale, p);
  const roas = ROAS_TABLE[locale];
  const faq = HOME_FAQ[locale];

  return (
    <V5Page className="v5h">
      {/* ---------- HERO ---------- */}
      <Section ground="night" className="h6" id="top">
        <div className="rays" aria-hidden="true" />
        <Container className="h6-grid">
          <div className="h6-copy">
            <a className="announce6" href="#activate">
              {c.hero.announce} <span aria-hidden="true">›</span>
            </a>
            <H1 className="h1">
              {c.hero.h1}
              <span className="glow">{c.hero.h1Glow}</span>
            </H1>
            <p className="sub10">{c.hero.sub}</p>
            <p className="proof10">{c.hero.proof}</p>
            <p className="use10">
              <span className="ics" aria-hidden="true">
                <img src="/logos/tools/claude.svg" alt="" className="inv" width={20} height={20} />
                <img src="/logos/tools/openai.svg" alt="" className="inv" width={20} height={20} />
                <img src="/logos/tools/cursor.svg" alt="" className="inv" width={20} height={20} />
                <OrcaMark className="orca" />
              </span>
              <span>{c.hero.use}</span>
            </p>
            <Actions className="actions9">
              <Button href={REGISTER_URL} variant="acid" className="btn-lg">
                {c.hero.cta} <Arrow />
              </Button>
              <Button href="#roas" variant="ghost-dark">
                {c.hero.ghost}
              </Button>
            </Actions>
            <p className="offer9">{c.hero.offer}</p>
            <p className="guar6">
              {c.hero.guarantee} <GuaranteeLink label={c.hero.guaranteeLink} />
            </p>
            <p className="have10">
              <a href="#activate">{c.hero.have}</a>
            </p>
          </div>
          <div className="hv10">
            <HeroChat locale={locale} />
          </div>
        </Container>
      </Section>

      {/* ---------- LOGOS ---------- */}
      <Section ground="night" as="div" className="logos6">
        <p>{c.logos}</p>
        <div className="marq">
          <div className="mtrack">
            <LogoSet />
            <LogoSet hidden />
          </div>
        </div>
      </Section>

      {/* ---------- WHY THE SOURCE MATTERS ---------- */}
      <Section ground="night" className="src10" id="source" labelledBy="v5h-source">
        <Container className="grid10">
          <div>
            <Eyebrow onDark>{c.source.eyebrow}</Eyebrow>
            <H2 id="v5h-source" className="display">
              {c.source.h2}
              <span className="glow">{c.source.h2Glow}</span>
            </H2>
            <p className="big10">{c.source.big}</p>
            <p className="b">{c.source.b1}</p>
            <p className="b">{c.source.b2}</p>
          </div>
          <SourceStage locale={locale} />
        </Container>
      </Section>

      <div className="to-light" aria-hidden="true" />

      {/* ---------- REAL ROAS ---------- */}
      <Section ground="paper" className="light6 roas11" id="roas" labelledBy="v5h-roas">
        <Container>
          <div className="head6">
            <Eyebrow>{c.roas.eyebrow}</Eyebrow>
            <H2 id="v5h-roas" className="display">
              {c.roas.h2}
              <span className="soft">{c.roas.h2Soft}</span>
            </H2>
            <p className="sub6">{c.roas.sub}</p>
          </div>
          <div className="roas11-wrap">
            <table className="roas11-t">
              <thead>
                <tr>
                  {roas.head.map((t) => (
                    <th scope="col" key={t}>
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {roas.rows.map((r) => (
                  <tr key={r.cells[0]}>
                    {r.cells.map((v, i) =>
                      i === 0 ? (
                        <th scope="row" key={i}>
                          {v}
                        </th>
                      ) : (
                        <td key={i} className={i === r.cells.length - 1 ? r.delta : undefined}>
                          {v}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="roas11-n">{c.roas.note}</p>
          <Actions className="center">
            <Button href={REGISTER_URL} variant="acid">
              {c.hero.cta} <Arrow />
            </Button>
          </Actions>
        </Container>
      </Section>

      {/* ---------- PROOF ---------- */}
      <Section ground="paper" className="light6 proof6" id="proof" labelledBy="v5h-proof">
        <Container>
          <div className="head6">
            <Eyebrow>{c.proof.eyebrow}</Eyebrow>
            <H2 id="v5h-proof" className="display">
              {c.proof.h2}
            </H2>
          </div>
          <p className="sub6 lead">{c.proof.sub}</p>
          <div className="inc9">
            <div className="l">
              <Picture src="/logos/clients/incapto.svg" alt="Incapto" width={160} height={40} className="logo" />
              <div className="big">
                <div>
                  <b>{c.proof.revenue}</b>
                  <span>{c.proof.revenueL}</span>
                </div>
                <div>
                  <b>{c.proof.orders}</b>
                  <span>{c.proof.ordersL}</span>
                </div>
              </div>
              <div className="bar9" aria-hidden="true" data-md="skip">
                <div className="row">
                  <span>{c.proof.barRevenue}</span>
                  <span className="tr">
                    <i style={{ width: "96.53%" }} />
                  </span>
                  <b>{c.proof.gapRevenue}</b>
                </div>
                <div className="row">
                  <span>{c.proof.barOrders}</span>
                  <span className="tr">
                    <i style={{ width: "95.71%" }} />
                  </span>
                  <b>{c.proof.gapOrders}</b>
                </div>
                <div className="lg9">
                  <span>
                    <i />
                    {c.proof.legendRec}
                  </span>
                  <span>
                    <i className="g" />
                    {c.proof.legendGap}
                  </span>
                </div>
              </div>
            </div>
            <div className="r">
              <H3 className="cmp">{c.proof.compared}</H3>
              <dl>
                {c.proof.dl.map(([k, v]) => (
                  <div key={k} className="dlrow">
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="ga">{c.proof.ga}</p>
              <p className="nt">{c.proof.nt}</p>
              <Link className="case" href={h("/case-studies/incapto/")}>
                {c.proof.caseLink}
              </Link>
            </div>
          </div>
          <p className="ev10">{c.proof.ev}</p>
          <div className="co6">
            <div className="co">
              <div className="ch">
                <Picture src="/logos/clients/palladium-dark.svg" alt="Palladium Hotel Group" width={200} height={62} className="lg" />
              </div>
              <div className="fig big">
                <b>{c.proof.palladium.big}</b>
                <span>{c.proof.palladium.bigL}</span>
              </div>
              <div className="fig">
                <b>35%</b>
                <span>{c.proof.palladium.f2L}</span>
              </div>
              <div className="fig">
                <b>40%</b>
                <span>{c.proof.palladium.f3L}</span>
              </div>
              <p className="cv">{c.proof.palladium.cv}</p>
              <Link href={h("/case-studies/palladium-hotel-group/")}>{c.proof.palladium.link}</Link>
            </div>
            <div className="co">
              <div className="ch">
                <Picture src="/logos/clients/dreamplace.svg" alt="Dreamplace Hotels" width={240} height={84} className="dp" />
              </div>
              <div className="fig big">
                <b>15–20%</b>
                <span>{c.proof.dreamplace.bigL}</span>
              </div>
              <div className="fig">
                <b>30%</b>
                <span>{c.proof.dreamplace.f2L}</span>
              </div>
              <p className="cv">{c.proof.dreamplace.cv}</p>
              <Link href={h("/case-studies/dreamplace-hotels/")}>{c.proof.dreamplace.link}</Link>
            </div>
          </div>
          <figure className="q6">
            <blockquote className="border-l-0">{c.proof.quote}</blockquote>
            <figcaption className="who">
              <Picture src="/logos/clients/palladium.svg" alt="" width={200} height={72} />
              <span>Toni Andújar · Digital &amp; Direct Sales Director</span>
            </figcaption>
          </figure>
          <div className="cta9" data-md="skip">
            <p>
              <b>{c.proof.ctaB}</b>
              {c.proof.ctaP}
            </p>
            <Button href={REGISTER_URL} variant="acid">
              {c.hero.cta} <Arrow />
            </Button>
            <Link className="tlink9" href={h("/demo/")}>
              {c.proof.demo}
            </Link>
          </div>
        </Container>
      </Section>

      <div className="to-dark" aria-hidden="true" />

      {/* ---------- VERIFIED ANALYTICS ---------- */}
      <Section ground="night" className="why6" labelledBy="v5h-why">
        <Container>
          <div className="head6 center">
            <p className="bigcat">{c.why.bigcat}</p>
            <H2 id="v5h-why" className="display">
              {c.why.h2}
              <span className="glow">{c.why.h2Glow}</span>
            </H2>
            <p className="sub6">{c.why.sub}</p>
          </div>
          <div className="wg6">
            {c.why.tiles.map((t) => (
              <div className="wt" key={t.h}>
                <span className="wi" aria-hidden="true">
                  {TileIcons[t.icon as keyof typeof TileIcons]}
                </span>
                <H3>{t.h}</H3>
                <p>{t.p}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------- ACTIVATION ---------- */}
      <Section ground="night" className="act10" id="activate" labelledBy="v5h-act">
        <Container>
          <div className="head6">
            <Eyebrow onDark>{c.act.eyebrow}</Eyebrow>
            <H2 id="v5h-act" className="display">
              {c.act.h2}
              <span className="warm">{c.act.h2Warm}</span>
            </H2>
          </div>
          <ol className="steps10">
            {c.act.steps.map((s, i) => (
              <li className="s" key={s.name} id={`step-${i + 1}`}>
                <span className="n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <H3>{s.name}</H3>
                <p>{s.text}</p>
                {i === 0 ? (
                  <div data-md="skip">
                    <Button href={REGISTER_URL} variant="acid" className="btn-sm">
                      {c.hero.cta} <Arrow />
                    </Button>
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
          <div className="pick10">
            <H3>{c.act.pickH}</H3>
            <p className="sub">{c.act.pickSub}</p>
            <AssistantPicker locale={locale} />
          </div>
          <ConnectDrawer locale={locale} />
        </Container>
      </Section>

      <div className="to-light" aria-hidden="true" />

      {/* ---------- OFFER AND FAQ ---------- */}
      <Section ground="paper" className="light6 faq6" id="offer" labelledBy="v5h-faq">
        <Container className="faqgrid">
          <div className="faqside">
            <H2 id="v5h-faq" className="display">
              {c.faq.h2}
            </H2>
            <div className="offer8" data-md="skip">
              <span className="k">{c.faq.offerK}</span>
              <p className="o">{c.faq.offer}</p>
              <Button href={REGISTER_URL} variant="acid">
                {c.hero.cta} <Arrow />
              </Button>
              <Link className="tlink9" href={h("/pricing/")}>
                {c.faq.plans}
              </Link>
            </div>
            <div className="qa8">
              <p className="qk">{c.faq.qk}</p>
              <p data-speakable>{c.faq.what}</p>
            </div>
          </div>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.question} id={f.id} open={f.open} className={f.id === "faq-g" ? "g" : undefined}>
                <summary>{f.question}</summary>
                <p className="faq-answer">{f.linked ?? f.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------- CLOSE ---------- */}
      <Section ground="night" className="close6" labelledBy="v5h-close">
        <Container>
          <Eyebrow onDark>{c.close.eyebrow}</Eyebrow>
          <H2 id="v5h-close" className="display">
            {c.close.h2}
            <span className="glow">{c.close.h2Glow}</span>
          </H2>
          <Actions className="center">
            <Button href={REGISTER_URL} variant="acid" className="btn-lg">
              {c.hero.cta} <Arrow />
            </Button>
          </Actions>
          <p className="offer9">{c.hero.offer}</p>
          <p className="alt9" data-md="skip">
            <a className="tlink9" href="#activate">
              {c.close.have}
            </a>{" "}
            ·{" "}
            <Link className="tlink9" href={h("/demo/")}>
              {c.close.demo}
            </Link>
          </p>
        </Container>
      </Section>
    </V5Page>
  );
}
