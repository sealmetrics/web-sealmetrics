import type { ReactNode } from "react";
import { START_LABEL, START_PATH } from "@/lib/start";

/**
 * "Why can Sealmetrics measure without consent and the others cannot?" — the
 * question customers ask by Slack, answered for the marketer rather than for
 * the DPO (the DPO already has /cookieless-analytics and /gdpr-analytics).
 *
 * Every product fact follows the claims approved by the founder on
 * 2026-10-08: nothing is stored on the device; the session identifier is
 * ephemeral: the browser-side hash is re-keyed on our servers with a daily
 * key that is destroyed, so visits cannot be linked across days; the IP is compared on the fly against a public list of automated
 * traffic and discarded; reports are always aggregated; analytics data is
 * processed in the EU. What the page deliberately does NOT say:
 * "anonymous", "no fingerprinting", "100% GDPR compliant", "measures 100%"
 * and "no banner needed" without a jurisdiction caveat.
 *
 * Regulatory statements are conditional and link to the authority's own
 * publication or to the site's country analyses. Germany is "our reading, not
 * settled", the same wording as llms.txt.
 *
 * The by-country table was checked against the compliance-agent's corpus on
 * 2026-10-13 (one question per row, answers with citation and date):
 *   - France: confirmed. CNIL conditions as written here (04/07/2025 version).
 *   - Italy: confirmed. The Garante equates analytics to technical cookies
 *     under four conditions (no singling out, IP masked, one site, aggregate
 *     statistics; a third party may not combine the data). Linee guida 2021.
 *   - Germany: confirmed as not settled. The DSK declines to declare audience
 *     measurement exempt and evaluates case by case; its only example without
 *     consent is a simple page counter that captures nothing else. GDPR
 *     legitimate interest does not satisfy §25 TDDDG on its own.
 *   - Spain and the UK: not confirmable on the first pass (the corpus held
 *     the AEPD's general cookie guide but not its specific guide on
 *     audience-measurement tools, and only the index of the ICO guidance).
 *     Both documents were added to the corpus the same day and the rows were
 *     re-checked: Spain confirmed (AEPD guide, v. January 2024) and the UK
 *     confirmed (ICO "What are the exceptions?": sole statistical purpose,
 *     aggregate output, clear information and a simple, free means to
 *     object; no advertising, no tracking).
 */

export const WHY_NO_CONSENT_PUBLISHED = "2026-10-13";
export const WHY_NO_CONSENT_MODIFIED = "2026-10-13";

export type WhyNoConsentContent = {
  route: string;
  breadcrumbs: { label: string; href?: string }[];
  eyebrow: string;
  h1: ReactNode;
  heroBody: string;
  heroPrimary: { label: string; href: string };
  heroSecondary: { label: string; href: string };
  heroMicro: string;
  byline: { byLabel: string; authorName: string; authorHref: string; dateLabel: string; date: string; dateDisplay: string };
  /** The two things a marketer must know before reading on. */
  frame: { title: string; stays: { tag: string; title: string; body: string }; changes: { tag: string; title: string; body: string } };

  answerLabel: string;
  answer: ReactNode;

  browser: {
    tag: string;
    title: ReactNode;
    body: string;
    /** Example domain drawn in the browser bar, in the page's language. */
    domain: string;
    cookie: { label: string; storage: string; cookieLine: string; lines: string[]; remote: string[]; banner: string; accept: string; verdict: string };
    seal: { label: string; storage: string; empty: string; emptyNote: string; remote: string[]; banner: string; verdict: string };
  };

  pipeline: {
    tag: string;
    title: ReactNode;
    body: string;
    steps: { code: string; title: string; lines: string[]; highlight?: string[] }[];
    retentionLabel: string;
    retention: [string, string][];
  };

  rule: {
    tag: string;
    title: ReactNode;
    body: string;
    colA: string;
    colB: string;
    questions: { label: string; question: string; note: string; a: { mark: "no" | "ok" | "mid"; title: string; body: string }; b: { mark: "no" | "ok" | "mid"; title: string; body: string } }[];
    resultLabel: string;
    resultA: { title: string; body: string };
    resultB: { title: string; body: string };
  };

  checklist: { tag: string; title: ReactNode; body: string; headers: [string, string, string]; rows: { condition: string; note?: string; a: string; b: string; aMark: "no" | "ok" | "mid"; bMark: "no" | "ok" | "mid" }[] };

  scope: { tag: string; title: ReactNode; body: string; yes: { title: string; items: ReactNode[] }; no: { title: string; items: ReactNode[] } };

  install: { tag: string; title: ReactNode; body: string; bad: { label: string; code: string; verdict: string }; good: { label: string; code: string; verdict: string } };

  countries: { tag: string; title: ReactNode; body: string; headers: [string, string, string, string]; rows: { country: string; authority: ReactNode; status: string; statusMark: "ok" | "mid"; note: ReactNode }[] };

  legal: {
    tag: string;
    title: ReactNode;
    body: string;
    copyLabel: string;
    copiedLabel: string;
    dpo: { title: string; text: string };
    policy: { title: string; text: string };
    give: ReactNode;
    yours: ReactNode;
  };

  trial: { tag: string; title: ReactNode; body: string; steps: { when: string; title: string; body: ReactNode }[]; proof: { eyebrow: string; value: string; body: string; href: string; readCase: string } };

  faqTag: string;
  faqTitle: ReactNode;
  faq: { question: string; answer: string }[];

  notSaid: { title: string; body: string };

  final: { tag: string; title: ReactNode; body: string; primary: { label: string; href: string }; secondary: { label: string; href: string } };
};

const link = "sig-wnc-inline";
const CNIL_GUIDANCE = "https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience";
const AEPD_GUIDE = "https://www.aepd.es/guias/guia-cookies.pdf";
const AEPD_AUDIENCE_GUIDE = "https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf";
const DSK_GUIDANCE = "https://www.datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf";
const GARANTE_GUIDELINES = "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876";
const ICO_STORAGE_GUIDANCE = "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/";

export const whyNoConsentEn: WhyNoConsentContent = {
  route: "/when-is-consent-required",
  breadcrumbs: [{ label: "Home", href: "/" }, { label: "Consent and measurement" }],
  eyebrow: "The question customers ask",
  h1: <>What the consent rules ask of analytics, <em>and how Sealmetrics is built</em></>,
  heroBody:
    "The law does not forbid measuring. It makes storing or reading things on the visitor's device conditional on permission, with an exemption, under conditions, for counting the audience of the site itself. Sealmetrics is cookieless and stores nothing on the device. This page shows how it works, so your DPO can judge it against your authority's rules.",
  heroPrimary: { label: START_LABEL.en, href: START_PATH.en },
  heroSecondary: { label: "The package for your legal team", href: "/dpa/" },
  heroMicro: "Visitor data hosted and processed in the EU · DPA included · not legal advice",
  byline: { byLabel: "By", authorName: "Rafa Jiménez", authorHref: "/authors/rafa-jimenez/", dateLabel: "Published", date: WHY_NO_CONSENT_PUBLISHED, dateDisplay: "13 October 2026" },
  frame: {
    title: "Before you read on: what changes and what does not",
    stays: { tag: "What does not change", title: "The banner stays if you keep GA4, the Meta pixel or remarketing", body: "Those tools write to the device and need consent. Sealmetrics does not replace them in that, and it does not let you remove the banner on their behalf." },
    changes: { tag: "What changes", title: "Your measurement no longer relies on cookies", body: "Sealmetrics sets no cookies and stores nothing on the device. Reports are aggregate counts. No persistent identifier is stored: the device hash computed in the browser is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days." },
  },

  answerLabel: "Quick answer",
  answer: (
    <p>
      Consent for web measurement is required by the ePrivacy rules whenever a
      tool stores or reads information on the visitor&apos;s device, with two
      exemptions: what the site strictly needs to work and, under conditions,
      audience measurement for the site itself. A cookie-based tool such as GA4
      writes a two-year identifier, reuses it across sites and feeds advertising,
      so it falls outside the exemption and needs a banner. Sealmetrics writes
      nothing to the device; it reads a few standard browser properties (screen
      size, languages, time zone, device capabilities) to compute a session
      identifier, which our servers re-key with a daily key destroyed at 04:00, does not store the IP address, and reports only
      aggregate counts for the site itself. Whether consent is required depends
      on your authority and on what you measure; see{" "}
      <a className={link} href="/gdpr-analytics/">/gdpr-analytics</a>. The
      exemption has conditions, each country applies it its own way, and the
      banner stays for any other tool that needs it.
    </p>
  ),

  browser: {
    tag: "1 / 4 · In the browser",
    domain: "your-store.com",
    title: <>What a cookie tool does <em>to the visitor&apos;s device</em></>,
    body: "When the page loads, the GA4 script (or almost any analytics script) writes a cookie with an identifier that follows the visitor for two years, on that site and, through Google's network, on many others. Writing to the device is what the European ePrivacy rules (Art. 5(3)) make conditional on consent. That is why the banner appears.",
    cookie: {
      label: "Cookie-based tool",
      storage: "Device storage",
      cookieLine: "_ga = GA1.2.1735…",
      lines: ["expires in 2 years", "same ID on every visit", "IP and User-Agent kept"],
      remote: ["US servers", "and advertising"],
      banner: "We use cookies. Accept?",
      accept: "Accept",
      verdict: "Writes to the device, reuses the ID across sites and hands it to third parties. Needs a banner, and loses everyone who says no.",
    },
    seal: {
      label: "Sealmetrics",
      storage: "Device storage",
      empty: "empty",
      emptyNote: "no cookie, no localStorage, no ID",
      remote: ["EU only", "your own domain"],
      banner: "nothing stored on the device",
      verdict: "Writes nothing to the device. What it reads serves only to count this site's audience, in aggregate.",
    },
  },

  pipeline: {
    tag: "2 / 4 · The data that does reach us",
    title: <>What we do with it, <em>step by step</em></>,
    body: "If nothing is stored in the browser, how do we know two pageviews belong to the same visit? With an ephemeral identifier computed on the fly that expires. We do not keep it and neither does the visitor.",
    steps: [
      { code: "A · The request arrives", title: "What the browser sends and the script reads", lines: ["Page, source (UTM), time, time zone,", "browser, screen and device capabilities."], highlight: ["The IP is not stored: it is compared", "against a public list of automated traffic and discarded."] },
      { code: "B · Ephemeral ID", title: "A calculation with a daily key", lines: ["Those values plus a secret key", "of the day make the session identifier."], highlight: ["At 04:00 the key is destroyed.", "The stored ID cannot be rebuilt."] },
      { code: "C · Session", title: "Two hours, then it ends", lines: ["It joins the pages of one visit.", "Come back tomorrow and you are a", "new visit. There are no returning visitors."] },
      { code: "D · Report", title: "Always a count", lines: ["\"142 visits from Google Ads", "to this landing page.\"", "Never \"visitor A came back", "three times.\""] },
    ],
    retentionLabel: "Retention, the same on every plan",
    retention: [["Technical log", "1 day"], ["Hourly aggregates", "90 days"], ["Daily aggregates and conversions", "24 months"]],
  },

  rule: {
    tag: "3 / 4 · The rule",
    title: <>The three questions <em>that decide it</em></>,
    body: "The European rule (ePrivacy, Art. 5(3)) says: storing or reading information on the visitor's equipment needs their consent, unless it is what the site strictly needs to work or, under conditions, audience measurement. Every tool goes through the same three questions. What changes is the answer.",
    colA: "Cookie-based analytics (GA4)",
    colB: "Sealmetrics",
    questions: [
      {
        label: "Question 1",
        question: "Does it touch the visitor's device?",
        note: "Writing a cookie counts. Reading properties of the browser or device (language, screen, time zone) also counts as access.",
        a: { mark: "no", title: "Yes, it writes", body: "Leaves a cookie with an ID that lasts two years and reads it on every visit." },
        b: { mark: "mid", title: "It only reads, it writes nothing", body: "It reads a few standard browser properties with JavaScript and writes nothing. Reading is also access, so the rule applies and we move to question 2." },
      },
      {
        label: "Question 2",
        question: "Is it used only to count this site's audience?",
        note: "This is the condition of the exemption: no profiles, no cross-site matching, no handing the data to third parties.",
        a: { mark: "no", title: "No", body: "The same ID serves Google's advertising network and is matched across sites." },
        b: { mark: "ok", title: "Yes", body: "Counts for this site and nothing else. No profiles, no advertising use." },
      },
      {
        label: "Question 3",
        question: "Does the identifier expire and stay unrecoverable?",
        note: "The exemption requires that a person cannot be followed over time.",
        a: { mark: "no", title: "No", body: "Same ID for two years. It recognises you every time you return." },
        b: { mark: "ok", title: "Yes", body: "The stored identifier is re-keyed daily and that key is destroyed. Tomorrow you are a new visit." },
      },
    ],
    resultLabel: "Result",
    resultA: { title: "Consent is required. Banner.", body: "The Meta pixel and the \"cookieless\" analytics that keep a visitor ID in localStorage land here too." },
    resultB: { title: "Cookieless, aggregate, no persistent identifier.", body: "Whether that is enough for the exemption is for your authority to decide, and depends on what you measure. How each country applies it is in the table below." },
  },

  checklist: {
    tag: "4 / 4 · The conditions",
    title: <>What a DPO checks, <em>one by one</em></>,
    body: "This is not a product label. It is how the system is built, and every row can be verified in the DPA and in the public documentation.",
    headers: ["Condition", "Cookie-based analytics (GA4)", "Sealmetrics"],
    rows: [
      { condition: "Writes no cookie and no localStorage on the device", a: "No", b: "Yes", aMark: "no", bMark: "ok" },
      { condition: "No persistent visitor identifier", note: "No stored persistent identifier (re-keyed daily)", a: "No · _ga, 2 years", b: "Yes", aMark: "no", bMark: "ok" },
      { condition: "Does not store the IP address", note: "Used on the fly to discard automated traffic, then discarded. Country is derived from the time zone.", a: "No", b: "Yes", aMark: "no", bMark: "ok" },
      { condition: "Only the site's own audience, no cross-site matching", a: "No · Google network", b: "Yes", aMark: "no", bMark: "ok" },
      { condition: "No behavioural profiles, no advertising use", a: "No", b: "Yes", aMark: "no", bMark: "ok" },
      { condition: "Analytics data processed only in the EU", a: "No · US by default", b: "Yes · EU", aMark: "no", bMark: "ok" },
      { condition: "Fixed, limited retention", a: "Configurable · 2 or 14 months", b: "Yes · 1 d / 90 d / 24 m", aMark: "mid", bMark: "ok" },
      { condition: "Reports are always aggregated", a: "No · user explorer", b: "Yes", aMark: "no", bMark: "ok" },
      { condition: "First-party: the pixel is served from your own domain", a: "No", b: "Yes, with the first-party setup · ~0.85 KB compressed", aMark: "no", bMark: "ok" },
    ],
  },

  scope: {
    tag: "What you get",
    title: <>What you have, <em>and what you do not</em></>,
    body: "Measuring without a persistent identifier has a price, and we would rather tell you ourselves. This is what the product does today, not a promise.",
    yes: {
      title: "Yes, without cookies",
      items: [
        <><strong>Visits and pageviews</strong> by channel, campaign, source and landing page.</>,
        <><strong>Conversions and sales</strong> with their value, attributed last-click.</>,
        <><strong>Conversions and revenue by source</strong> for every campaign carrying UTM parameters.</>,
        <><strong>A side-by-side with GA4</strong> from day one.</>,
        <><strong>Attribution</strong> (conversions with value, revenue by source) is a separate purpose: review it with your DPO.</>,
      ],
    },
    no: {
      title: "No, because we recognise nobody",
      items: [
        <><strong>Returning visitors.</strong> Whoever comes back tomorrow is a new visit.</>,
        <><strong>User-level data</strong>, cohorts, retention or funnels across days.</>,
        <><strong>Remarketing audiences.</strong> That still needs consent, with any tool.</>,
        <><strong>Cross-device.</strong> Your phone and your laptop are two visits.</>,
        <><strong>Multi-touch attribution</strong> across sessions on different days.</>,
      ],
    },
  },

  install: {
    tag: "The installation mistake",
    title: <>The one mistake <em>that changes the assessment</em></>,
    body: "The tracker stores nothing on the device, but it records the URL of every page. If your URLs, campaign names or custom properties carry names or emails, personal data reaches your analytics and the assessment changes, whatever the tool. Keep them out.",
    bad: { label: "Wrong: personal data in the URL", code: "https://your-store.com/thank-you\n  ?email=ana%40example.com\n  &utm_campaign=ana-garcia\n// every hit carries a name and an email", verdict: "Personal data reaches your analytics. Your DPO has to assess it again." },
    good: { label: "Right: nothing personal in the URL", code: "https://your-store.com/thank-you\n  ?order=confirmed\n  &utm_campaign=winter-sale\n// pages, sources and campaigns only", verdict: "Only what audience measurement needs. Keep custom properties and conversion values free of names and emails too." },
  },

  countries: {
    tag: "By country",
    title: <>How each authority <em>applies the exemption</em></>,
    body: "The rule is European, but each authority spells out the exemption. Look at the countries you sell in. Each row links to the authority's own publication or to our analysis of it.",
    headers: ["Country", "Authority and document", "Audience measurement without consent", "Worth knowing"],
    rows: [
      { country: "Spain", authority: <>AEPD · <a className={link} href={AEPD_GUIDE}>Guía sobre el uso de las cookies</a> and its <a className={link} href={AEPD_AUDIENCE_GUIDE}>guide on cookies for audience-measurement tools</a></>, status: "Exemption with conditions", statusMark: "ok", note: <>Inform in the privacy policy and keep the purpose to the site&apos;s own audience. <a className={link} href="/gdpr-analytics/spain/">Our analysis for Spain</a>.</> },
      { country: "France", authority: <>CNIL · <a className={link} href={CNIL_GUIDANCE}>Solutions pour les outils de mesure d&apos;audience</a></>, status: "Exemption with conditions", statusMark: "ok", note: <>The reference document: limited purpose, no cross-site matching, bounded retention. <a className={link} href="/gdpr-analytics/france/">Our analysis for France</a>.</> },
      { country: "Italy", authority: <>Garante · <a className={link} href={GARANTE_GUIDELINES}>Linee guida cookie e altri strumenti di tracciamento</a> (10 June 2021)</>, status: "Exemption with conditions", statusMark: "ok", note: "The Garante treats analytics like technical cookies when it cannot single anyone out, the IP is masked, it measures one site only and produces aggregate statistics; a third-party provider may not combine the data with anything else." },
      { country: "Germany", authority: <>DSK · <a className={link} href={DSK_GUIDANCE}>OH Digitale Dienste</a> (version 1.2, November 2024, paras. 87–90) · §25 TDDDG</>, status: "Not settled", statusMark: "mid", note: <>The DSK declines to declare audience measurement exempt and assesses it case by case; its only example without consent is a simple page counter that captures nothing else, and GDPR legitimate interest does not satisfy §25 on its own. It is not settled: review with your adviser. <a className={link} href="/gdpr-analytics/germany/">Our analysis for Germany</a>.</> },
      { country: "United Kingdom", authority: <>ICO · <a className={link} href={ICO_STORAGE_GUIDANCE}>Guidance on the use of storage and access technologies</a>, &ldquo;What are the exceptions?&rdquo;</>, status: "Exemption with conditions", statusMark: "ok", note: <>Outside the EU the basis is PECR, not ePrivacy. The ICO&apos;s statistical-purposes exception applies when the sole purpose is statistics about the use of the site, the output is aggregate and identifies nobody, there is no advertising or tracking, and the visitor gets clear information and a simple, free way to object. Sealmetrics does not yet provide a built-in opt-out; until it does, the site must offer one. <a className={link} href="/blog/uk-pecr-analytics-exemption/">The UK PECR analytics exemption, explained</a>.</> },
    ],
  },

  legal: {
    tag: "For your legal team",
    title: <>Ready to paste <em>to your DPO</em></>,
    body: "You do not have to defend it yourself. Paste this to legal and ask us for the document package.",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    dpo: {
      title: "Summary for the DPO",
      text: "We want to use Sealmetrics to measure the audience of our website. It writes no cookies and nothing else to the visitor's device. It reads standard technical properties of the browser and device (e.g. browser, languages, time zone, screen, device capabilities) in order to compute an ephemeral session identifier. No persistent identifier is stored: that hash is re-keyed on the vendor's servers with a daily key that is then destroyed, so visits cannot be linked across days or matched across sites. In Shopify stores, the session value is also attached to the cart to attribute the order. It does not store the IP address. Reports are always aggregated. Analytics data is processed only in the EU, with fixed retention: technical log 1 day, hourly aggregates 90 days, daily aggregates and conversions 24 months. The vendor has self-assessed it against the AEPD and CNIL audience-measurement criteria (not a certification); whether it fits the exemption to Art. 5(3) ePrivacy depends on our authority and on what we measure. The session identifier is pseudonymised, not anonymous, with legitimate interest (Art. 6(1)(f) GDPR) as its basis. The vendor provides a DPA and a Security Overview; further documentation on request.",
    },
    policy: {
      title: "Paragraph for your privacy policy",
      text: "Audience measurement. We use Sealmetrics to measure the audience of this website. It installs no cookies and stores nothing on your device. When a page loads, it reads technical characteristics of your browser and device (such as browser type, language, time zone and screen size) to compute an ephemeral session identifier, which is re-keyed every day so visits cannot be linked across days, and it does not store your IP address. The data is processed in the European Union in aggregate form, on the basis of our legitimate interest in knowing the audience of our website. You can object by [method provided by the site].",
    },
    give: <><strong>What we give you:</strong> the <a className={link} href="/dpa/">DPA</a>, the Security Overview, and further documentation on request.</>,
    yours: <><strong>What stays yours:</strong> informing in the privacy policy, and deciding with your DPO whether your authority requires consent. The duty to inform stays either way. Sealmetrics does not yet provide a built-in opt-out, so the way to object in the policy paragraph above is yours to provide.</>,
  },

  trial: {
    tag: "30 days in parallel",
    title: <>You do not have to believe this page. <em>Measure it.</em></>,
    body: "Install it next to GA4, change nothing, and compare at day 30.",
    steps: [
      { when: "Day 1", title: "Install the pixel", body: "5 to 30 minutes depending on the platform. First data within the hour." },
      { when: "Days 1 to 30", title: "Change nothing", body: "GA4 keeps running. Sealmetrics measures beside it, on the same UTM parameters." },
      { when: "Day 30", title: "Compare visits and sales", body: "By channel and campaign. The gap between the two varies from site to site: that is why it has to be measured." },
      { when: "Before you start", title: "Estimate your loss", body: <>The <a className={link} href="/data-loss-calculator/">data loss calculator</a> gives you a first figure from your traffic and your acceptance rate.</> },
    ],
    proof: { eyebrow: "Measured case · Incapto, Shopify store", value: "GA4 missed 29% of visits", body: "Over 48 days, Sealmetrics recorded 96% of real orders against the store's back office. Your figure will be different: measure it.", href: "/case-studies/incapto/", readCase: "Read the case" },
  },

  faqTag: "FAQ",
  faqTitle: <>What customers <em>actually ask</em></>,
  faq: [
    { question: "Can I remove the cookie banner?", answer: "Not on the strength of Sealmetrics alone. If you keep GA4, the Meta pixel, remarketing or a third-party chat, the banner is still needed for them. For Sealmetrics itself, whether consent is required depends on your authority and on what you measure: decide it with your DPO." },
    { question: "Is this not fingerprinting?", answer: "Technically, the hash computed in the browser is a device fingerprint, but it is never written to the device and never kept in a persistent form. What makes fingerprinting a problem is that it creates an identifier that persists and lets a person be followed over time and across sites. What we store is re-keyed with a key of the day that is destroyed at 04:00: the next day not even we can link it to the previous one, and it is never matched across sites. While it lasts it is pseudonymised data, which is why it has its own legal basis (legitimate interest)." },
    { question: "Do I keep using GA4?", answer: "Yes, if you want to. They run side by side without conflict, and that is what we recommend for the first 30 days. Many customers keep GA4 for what they already had built and use Sealmetrics as the source of the real figure for visits and sales." },
    { question: "What about remarketing?", answer: "Sealmetrics does no remarketing and builds no audiences, because that requires recognising the person. If you need it, it still goes through consent with whichever tool you use. What we give you is the aggregate measurement of what those campaigns bring." },
    { question: "What happens in Germany?", answer: "Germany applies the strictest reading of what counts as accessing the device (§25 TDDDG). The DSK does not extend the exemption to audience measurement, and the tracker reads device properties via JavaScript, which may count as access. It is not settled: review it with your adviser with our legal package in hand." },
    { question: "Why does \"cookieless\" not settle the consent question?", answer: "Because \"no cookies\" is not the same as \"no identifier\". Many tools replace the cookie with a visitor ID in localStorage or a hash that never expires. For the rule that is the same as a cookie. Reading counts too: Sealmetrics writes nothing but reads browser properties, which is why the exemption's conditions matter. What counts is whether you write anything, and whether what you read serves anything beyond counting this site's audience." },
    { question: "What personal data does Sealmetrics process?", answer: "We store nothing on the device. The session identifier is pseudonymised, not anonymous. No persistent identifier is stored: the device hash computed in the browser is re-keyed on our servers with a daily key that is then destroyed, so visits cannot be linked across days. In Shopify stores, the session value is also attached to the cart to attribute the order. Reports are always aggregated. We do not store the IP: it is compared on the fly against a public list of automated traffic and discarded." },
  ],

  notSaid: {
    title: "What this page deliberately does not say",
    body: "We do not say \"anonymous\": the session identifier, while it lasts, is pseudonymised data with its own legal basis (legitimate interest). We do not say \"100% GDPR compliant\": we say designed with GDPR in mind, self-assessed and not certified. And we do not say \"no banner needed\": the exemption has conditions, each country applies it its own way, and whether consent is required depends on your authority and on what you measure. This is not legal advice.",
  },

  final: {
    tag: "Next step",
    title: <>Run it next to GA4 <em>for 30 days.</em></>,
    body: "Connect Sealmetrics to your assistant and create the account there, then keep GA4 running beside it. Your DPO can read the DPA and the Security Overview in the meantime. No card; the first million human events are free, in total.",
    primary: { label: START_LABEL.en, href: START_PATH.en },
    secondary: { label: "Read the DPA", href: "/dpa/" },
  },
};

export const whyNoConsentEs: WhyNoConsentContent = {
  route: "/es/cuando-hace-falta-consentimiento",
  breadcrumbs: [{ label: "Inicio", href: "/es/" }, { label: "Consentimiento y medición" }],
  eyebrow: "Lo que nos preguntan los clientes",
  h1: <>Qué exige la norma de consentimiento a la analítica <em>y cómo está hecho Sealmetrics</em></>,
  heroBody:
    "La ley no prohíbe medir. Condiciona a la autorización del visitante guardar o leer cosas en su dispositivo, con una excepción, sujeta a condiciones, para contar la audiencia del propio sitio. Sealmetrics no usa cookies ni guarda nada en el dispositivo. Esta página explica cómo funciona para que tu DPO lo valore con las reglas de tu autoridad.",
  heroPrimary: { label: START_LABEL.es, href: START_PATH.es },
  heroSecondary: { label: "El paquete para tu equipo legal", href: "/es/dpa/" },
  heroMicro: "Datos de visitantes alojados y procesados en la UE · DPA incluido · no es asesoramiento legal",
  byline: { byLabel: "Por", authorName: "Rafa Jiménez", authorHref: "/es/authors/rafa-jimenez/", dateLabel: "Publicado", date: WHY_NO_CONSENT_PUBLISHED, dateDisplay: "13 de octubre de 2026" },
  frame: {
    title: "Antes de seguir: lo que cambia y lo que no",
    stays: { tag: "Lo que no cambia", title: "El banner se queda si sigues usando GA4, el píxel de Meta o remarketing", body: "Esas herramientas escriben en el dispositivo y necesitan consentimiento. Sealmetrics no las sustituye en eso ni te permite quitar el banner por ellas." },
    changes: { tag: "Lo que sí cambia", title: "Tu medición deja de depender de las cookies", body: "Sealmetrics no instala cookies ni guarda nada en el dispositivo. Los informes son recuentos agregados. No se guarda ningún identificador persistente: el hash del dispositivo que calcula el navegador se vuelve a cifrar en nuestros servidores con una clave diaria que después se destruye, así que no se pueden enlazar visitas de días distintos." },
  },

  answerLabel: "Respuesta rápida",
  answer: (
    <p>
      El consentimiento para medir una web lo exige la normativa ePrivacy
      siempre que una herramienta guarda o lee información en el dispositivo del
      visitante, con dos excepciones: lo que el sitio necesita estrictamente para
      funcionar y, con condiciones, la medición de audiencia del propio sitio.
      Una herramienta con cookies como GA4 escribe un identificador de dos años,
      lo reutiliza entre sitios y alimenta publicidad, así que queda fuera de la
      excepción y necesita banner. Sealmetrics no escribe nada en el
      dispositivo; lee unas pocas propiedades estándar del navegador (tamaño de
      pantalla, idiomas, zona horaria, capacidades del dispositivo) para calcular
      un identificador de sesión, que nuestros servidores vuelven a cifrar con una
      clave diaria que se destruye a las 04:00, no guarda la dirección IP y solo entrega recuentos agregados
      del propio sitio. Si hace falta consentimiento depende de tu autoridad y
      de lo que midas; ver{" "}
      <a className={link} href="/es/gdpr-analytics/">/es/gdpr-analytics</a>. La
      excepción tiene condiciones, cada país la aplica a su manera, y el banner
      se queda para cualquier otra herramienta que lo necesite.
    </p>
  ),

  browser: {
    tag: "1 / 4 · En el navegador",
    domain: "tu-tienda.com",
    title: <>Lo que una herramienta con cookies hace <em>en el dispositivo del visitante</em></>,
    body: "Al cargar la página, el script de GA4 (o de casi cualquier analítica) escribe una cookie con un identificador que sigue al visitante durante dos años, en ese sitio y, a través de la red de Google, en muchos otros. Escribir en el dispositivo es lo que la normativa europea ePrivacy (art. 5.3) condiciona al consentimiento. Por eso aparece el banner.",
    cookie: {
      label: "Herramienta con cookies",
      storage: "Almacenamiento del dispositivo",
      cookieLine: "_ga = GA1.2.1735…",
      lines: ["caduca en 2 años", "mismo ID en cada visita", "IP y User-Agent guardados"],
      remote: ["servidores en EE. UU.", "y publicidad"],
      banner: "Usamos cookies. ¿Aceptas?",
      accept: "Aceptar",
      verdict: "Escribe en el dispositivo, reutiliza el ID entre sitios y lo cede a terceros. Necesita banner, y pierde a todo el que dice que no.",
    },
    seal: {
      label: "Sealmetrics",
      storage: "Almacenamiento del dispositivo",
      empty: "vacío",
      emptyNote: "ni cookie, ni localStorage, ni ID",
      remote: ["solo en la UE", "tu propio dominio"],
      banner: "nada guardado en el dispositivo",
      verdict: "No escribe nada en el dispositivo. Lo que lee sirve solo para contar la audiencia de este sitio, de forma agregada.",
    },
  },

  pipeline: {
    tag: "2 / 4 · El dato que sí nos llega",
    title: <>Qué hacemos con él, <em>paso a paso</em></>,
    body: "Si no guardamos nada en el navegador, ¿cómo sabemos que dos páginas vistas son de la misma visita? Con un identificador efímero que se calcula al vuelo y caduca. No lo guardamos nosotros ni lo guarda el visitante.",
    steps: [
      { code: "A · Llega la petición", title: "Lo que envía el navegador y lee el script", lines: ["Página, origen (UTM), hora, zona horaria,", "navegador, pantalla y capacidades del dispositivo."], highlight: ["La IP no se guarda: se compara con", "una lista pública de tráfico automatizado y se desecha."] },
      { code: "B · ID efímero", title: "Un cálculo con una clave diaria", lines: ["Esos datos más una clave secreta", "del día forman el identificador de sesión."], highlight: ["A las 04:00 la clave se destruye.", "El ID guardado no se puede rehacer."] },
      { code: "C · Sesión", title: "Dura 2 horas y se acaba", lines: ["Une las páginas de una misma visita.", "Si vuelves mañana, eres una visita", "nueva. No hay recurrentes."] },
      { code: "D · Informe", title: "Siempre un recuento", lines: ["«142 visitas desde Google Ads", "a esta landing».", "Nunca «la visitante A volvió", "tres veces»."] },
    ],
    retentionLabel: "Retención, igual en todos los planes",
    retention: [["Log técnico", "1 día"], ["Agregados por hora", "90 días"], ["Agregados por día y conversiones", "24 meses"]],
  },

  rule: {
    tag: "3 / 4 · La regla",
    title: <>Las tres preguntas <em>que lo deciden</em></>,
    body: "La norma europea (ePrivacy, art. 5.3) dice: para guardar o leer información en el equipo del visitante hace falta su consentimiento, salvo que sea lo imprescindible para que la web funcione o, con condiciones, para contar la audiencia. Todas las herramientas pasan por las mismas tres preguntas. Lo que cambia es la respuesta.",
    colA: "Analítica con cookies (GA4)",
    colB: "Sealmetrics",
    questions: [
      {
        label: "Pregunta 1",
        question: "¿Toca el dispositivo del visitante?",
        note: "Escribir una cookie cuenta. Leer propiedades del navegador o del dispositivo (idioma, pantalla, zona horaria) también cuenta como acceso.",
        a: { mark: "no", title: "Sí: escribe", body: "Deja una cookie con un ID que dura dos años y la lee en cada visita." },
        b: { mark: "mid", title: "Solo lee, no escribe nada", body: "Lee con JavaScript unas pocas propiedades estándar del navegador y no escribe nada. Como leer también es acceso, la regla se aplica y pasamos a la pregunta 2." },
      },
      {
        label: "Pregunta 2",
        question: "¿Lo usa solo para contar la audiencia de este sitio?",
        note: "Es la condición de la excepción: nada de perfiles, nada de cruzar con otros sitios, nada de ceder el dato a terceros.",
        a: { mark: "no", title: "No", body: "El mismo ID sirve a la red publicitaria de Google y se cruza entre sitios." },
        b: { mark: "ok", title: "Sí", body: "Recuentos de este sitio y nada más. Sin perfiles, sin uso publicitario." },
      },
      {
        label: "Pregunta 3",
        question: "¿El identificador caduca y no se puede rehacer?",
        note: "La excepción exige que no se pueda seguir a una persona en el tiempo.",
        a: { mark: "no", title: "No", body: "Mismo ID durante dos años. Te reconoce cada vez que vuelves." },
        b: { mark: "ok", title: "Sí", body: "El identificador guardado se vuelve a cifrar cada día y esa clave se destruye. Mañana eres una visita nueva." },
      },
    ],
    resultLabel: "Resultado",
    resultA: { title: "Hace falta consentimiento. Banner.", body: "Aquí caen también el píxel de Meta y la analítica «sin cookies» que guarda un ID de visitante en localStorage." },
    resultB: { title: "Sin cookies, agregado y sin identificador persistente.", body: "Si eso basta para la excepción lo decide tu autoridad, y depende de lo que midas. Cómo la aplica cada país, en la tabla de más abajo." },
  },

  checklist: {
    tag: "4 / 4 · Las condiciones",
    title: <>Lo que comprueba un DPO, <em>una a una</em></>,
    body: "No es una etiqueta de producto. Es cómo está construido el sistema, y cada fila se puede verificar en el DPA y en la documentación pública.",
    headers: ["Condición", "Analítica con cookies (GA4)", "Sealmetrics"],
    rows: [
      { condition: "No escribe cookies ni localStorage en el dispositivo", a: "No", b: "Sí", aMark: "no", bMark: "ok" },
      { condition: "Sin identificador persistente de visitante", note: "Sin identificador persistente guardado (se vuelve a cifrar cada día)", a: "No · _ga, 2 años", b: "Sí", aMark: "no", bMark: "ok" },
      { condition: "No guarda la dirección IP", note: "Se usa al vuelo para descartar tráfico automatizado y se desecha. El país sale de la zona horaria.", a: "No", b: "Sí", aMark: "no", bMark: "ok" },
      { condition: "Solo la audiencia del propio sitio, sin cruzar con otros", a: "No · red de Google", b: "Sí", aMark: "no", bMark: "ok" },
      { condition: "Sin perfiles de comportamiento ni uso publicitario", a: "No", b: "Sí", aMark: "no", bMark: "ok" },
      { condition: "Datos de analítica procesados solo en la UE", a: "No · EE. UU. por defecto", b: "Sí · UE", aMark: "no", bMark: "ok" },
      { condition: "Retención fija y limitada", a: "Configurable · 2 o 14 meses", b: "Sí · 1 d / 90 d / 24 m", aMark: "mid", bMark: "ok" },
      { condition: "Informes siempre agregados", a: "No · explorador por usuario", b: "Sí", aMark: "no", bMark: "ok" },
      { condition: "Primera parte: el píxel se sirve desde tu propio dominio", a: "No", b: "Sí, con la configuración de primera parte · ~0,85 KB comprimido", aMark: "no", bMark: "ok" },
    ],
  },

  scope: {
    tag: "Lo que obtienes",
    title: <>Lo que tienes, <em>y lo que no</em></>,
    body: "Medir sin identificador persistente tiene un precio, y preferimos decírtelo nosotros. Esto es lo que hace el producto hoy, no una promesa.",
    yes: {
      title: "Sí, sin cookies",
      items: [
        <><strong>Visitas y páginas vistas</strong> por canal, campaña, fuente y landing.</>,
        <><strong>Conversiones y ventas</strong> con su importe, atribuidas a último clic.</>,
        <><strong>Conversiones e ingresos por fuente</strong> de cada campaña con parámetros UTM.</>,
        <><strong>Comparación con GA4</strong> desde el primer día, en paralelo.</>,
        <><strong>La atribución</strong> (conversiones con importe, ingresos por fuente) es una finalidad distinta: revísala con tu DPO.</>,
      ],
    },
    no: {
      title: "No, porque no reconocemos a nadie",
      items: [
        <><strong>Visitantes recurrentes.</strong> Quien vuelve mañana es una visita nueva.</>,
        <><strong>Datos por usuario</strong>, cohortes, retención o embudos entre días.</>,
        <><strong>Audiencias de remarketing.</strong> Eso sigue necesitando consentimiento, con cualquier herramienta.</>,
        <><strong>Cross-device.</strong> Tu móvil y tu portátil son dos visitas.</>,
        <><strong>Atribución multitoque</strong> entre sesiones de distintos días.</>,
      ],
    },
  },

  install: {
    tag: "El error de instalación",
    title: <>El error que <em>cambia la evaluación</em></>,
    body: "El tracker no guarda nada en el dispositivo, pero registra la URL de cada página. Si tus URL, tus nombres de campaña o tus propiedades personalizadas llevan nombres o emails, llegan datos personales a tu analítica y la evaluación cambia, uses la herramienta que uses. Déjalos fuera.",
    bad: { label: "Mal: datos personales en la URL", code: "https://tu-tienda.com/gracias\n  ?email=ana%40ejemplo.com\n  &utm_campaign=ana-garcia\n// cada hit lleva un nombre y un email", verdict: "Llegan datos personales a tu analítica. Tu DPO tiene que volver a evaluarlo." },
    good: { label: "Bien: nada personal en la URL", code: "https://tu-tienda.com/gracias\n  ?pedido=confirmado\n  &utm_campaign=rebajas-invierno\n// solo páginas, fuentes y campañas", verdict: "Solo lo que necesita la medición de audiencia. Deja también sin nombres ni emails las propiedades personalizadas y los valores de conversión." },
  },

  countries: {
    tag: "Por país",
    title: <>Cómo aplica cada autoridad <em>la excepción</em></>,
    body: "La regla es europea, pero la excepción la concreta cada autoridad. Mira los países donde vendes. Cada fila enlaza a la publicación de la autoridad o a nuestro análisis de ella.",
    headers: ["País", "Autoridad y documento", "Medición de audiencia sin consentimiento", "Qué conviene saber"],
    rows: [
      { country: "España", authority: <>AEPD · <a className={link} href={AEPD_GUIDE}>Guía sobre el uso de las cookies</a> y su <a className={link} href={AEPD_AUDIENCE_GUIDE}>guía sobre cookies para herramientas de medición de audiencia</a></>, status: "Excepción con condiciones", statusMark: "ok", note: <>Informar en la política de privacidad y limitar la finalidad a la audiencia del propio sitio. <a className={link} href="/es/gdpr-analytics/spain/">Nuestro análisis para España</a>.</> },
      { country: "Francia", authority: <>CNIL · <a className={link} href={CNIL_GUIDANCE}>Solutions pour les outils de mesure d&apos;audience</a></>, status: "Excepción con condiciones", statusMark: "ok", note: <>El documento de referencia: finalidad limitada, sin cruce entre sitios, retención acotada. <a className={link} href="/gdpr-analytics/france/">Nuestro análisis para Francia</a> (en inglés).</> },
      { country: "Italia", authority: <>Garante · <a className={link} href={GARANTE_GUIDELINES}>Linee guida cookie e altri strumenti di tracciamento</a> (10 de junio de 2021)</>, status: "Excepción con condiciones", statusMark: "ok", note: "El Garante equipara la analítica a las cookies técnicas cuando no puede identificar a nadie, la IP va enmascarada, mide un solo sitio y produce estadísticas agregadas; un proveedor tercero no puede combinar los datos con nada más." },
      { country: "Alemania", authority: <>DSK · <a className={link} href={DSK_GUIDANCE}>OH Digitale Dienste</a> (versión 1.2, noviembre de 2024, apdos. 87–90) · §25 TDDDG</>, status: "No está asentado", statusMark: "mid", note: <>La DSK no declara exenta la medición de audiencia y la evalúa caso por caso; su único ejemplo sin consentimiento es un contador simple de páginas vistas que no capte nada más, y el interés legítimo del RGPD no basta por sí solo para el §25. No está asentado: revísalo con tu asesor. <a className={link} href="/gdpr-analytics/germany/">Nuestro análisis para Alemania</a> (en inglés).</> },
      { country: "Reino Unido", authority: <>ICO · <a className={link} href={ICO_STORAGE_GUIDANCE}>Guidance on the use of storage and access technologies</a>, «What are the exceptions?»</>, status: "Excepción con condiciones", statusMark: "ok", note: <>Fuera de la UE la base es PECR, no ePrivacy. La excepción de fines estadísticos del ICO aplica cuando el único propósito es la estadística de uso del sitio, el resultado es agregado y no identifica a nadie, no hay publicidad ni seguimiento, y el visitante recibe información clara y un medio simple y gratuito de oponerse. Sealmetrics aún no ofrece un mecanismo de oposición propio; hasta que lo tenga, debe ofrecerlo el sitio. <a className={link} href="/blog/uk-pecr-analytics-exemption/">La excepción de analítica de PECR, explicada</a> (en inglés).</> },
    ],
  },

  legal: {
    tag: "Para tu equipo legal",
    title: <>Listo para pegar <em>a tu DPO</em></>,
    body: "Tú no tienes que defenderlo. Pégales esto y pídenos el paquete de documentos.",
    copyLabel: "Copiar",
    copiedLabel: "Copiado",
    dpo: {
      title: "Resumen para el DPO",
      text: "Queremos usar Sealmetrics para medir la audiencia de nuestra web. No escribe cookies ni nada en el dispositivo del visitante. Lee propiedades técnicas estándar del navegador y del dispositivo (por ejemplo, navegador, idiomas, zona horaria, pantalla, capacidades del dispositivo) para calcular un identificador de sesión efímero. No se guarda ningún identificador persistente: ese hash se vuelve a cifrar en los servidores del proveedor con una clave diaria que después se destruye, así que no se pueden enlazar visitas de días distintos ni cruzarlas entre sitios. En las tiendas Shopify, el valor de sesión también se asocia al carrito para atribuir el pedido. No almacena la dirección IP. Los informes son siempre agregados. Los datos de analítica se procesan solo en la UE, con retención fija: log técnico 1 día, agregados por hora 90 días, agregados por día y conversiones 24 meses. El proveedor lo ha autoevaluado con los criterios de medición de audiencia de la AEPD y la CNIL (no es una certificación); si encaja en la excepción del art. 5.3 de ePrivacy depende de nuestra autoridad y de lo que midamos. El identificador de sesión es un dato seudonimizado, no anónimo, con base en el interés legítimo (art. 6.1.f RGPD). El proveedor facilita el DPA y un Security Overview; más documentación a petición.",
    },
    policy: {
      title: "Párrafo para tu política de privacidad",
      text: "Medición de audiencia. Utilizamos Sealmetrics para medir la audiencia de este sitio. No instala cookies ni guarda información en tu dispositivo. Al cargar la página, lee características técnicas de tu navegador y tu dispositivo (como el tipo de navegador, el idioma, la zona horaria y el tamaño de pantalla) para calcular un identificador de sesión efímero, que se vuelve a cifrar cada día para que no se puedan enlazar visitas de días distintos, y no almacena tu dirección IP. Los datos se tratan en la Unión Europea en forma agregada, sobre la base de nuestro interés legítimo en conocer la audiencia de nuestro sitio. Puedes oponerte mediante [método que ofrezca el sitio].",
    },
    give: <><strong>Lo que te damos:</strong> el <a className={link} href="/es/dpa/">DPA</a>, el Security Overview y más documentación a petición.</>,
    yours: <><strong>Lo que te toca a ti:</strong> informar en la política de privacidad y decidir con tu DPO si tu autoridad exige consentimiento. La obligación de informar se mantiene en cualquier caso. Sealmetrics aún no ofrece un mecanismo de oposición propio, así que el medio para oponerse del párrafo de la política lo tienes que poner tú.</>,
  },

  trial: {
    tag: "30 días en paralelo",
    title: <>No hace falta creerse esta página. <em>Mídelo.</em></>,
    body: "Instálalo junto a GA4, no toques nada y compara a los 30 días.",
    steps: [
      { when: "Día 1", title: "Instala el píxel", body: "De 5 a 30 minutos según la plataforma. Primeros datos en la primera hora." },
      { when: "Días 1 a 30", title: "No toques nada", body: "GA4 sigue igual. Sealmetrics mide a su lado, con los mismos parámetros UTM." },
      { when: "Día 30", title: "Compara visitas y ventas", body: "Por canal y campaña. La diferencia entre las dos varía de un sitio a otro: por eso hay que medirla." },
      { when: "Antes de empezar", title: "Estima tu pérdida", body: <>La <a className={link} href="/es/data-loss-calculator/">calculadora de pérdida de datos</a> te da una primera cifra con tu tráfico y tu tasa de aceptación.</> },
    ],
    proof: { eyebrow: "Caso medido · Incapto, tienda en Shopify", value: "GA4 no vio el 29% de las visitas", body: "En 48 días, Sealmetrics registró el 96% de los pedidos reales contra el back office de la tienda. Tu cifra será otra: mídela.", href: "/es/case-studies/incapto/", readCase: "Leer el caso" },
  },

  faqTag: "Preguntas",
  faqTitle: <>Lo que de verdad <em>nos preguntan</em></>,
  faq: [
    { question: "¿Puedo quitar el banner de cookies?", answer: "No por el hecho de usar Sealmetrics. Si mantienes GA4, el píxel de Meta, remarketing o un chat de terceros, el banner sigue haciendo falta por ellos. Para el propio Sealmetrics, si hace falta consentimiento depende de tu autoridad y de lo que midas: decídelo con tu DPO." },
    { question: "¿Esto no es fingerprinting?", answer: "Técnicamente, el hash que se calcula en el navegador es una huella del dispositivo, pero nunca se escribe en el dispositivo ni se guarda de forma persistente. Lo que hace problemático al fingerprinting es que crea un identificador que persiste y permite seguir a una persona en el tiempo y entre sitios. Lo que guardamos se vuelve a cifrar con una clave del día que se destruye a las 04:00: al día siguiente ni nosotros podemos enlazarlo con el anterior, y nunca se cruza con otros sitios. Mientras dura es un dato seudonimizado, y por eso tiene base legal propia (interés legítimo)." },
    { question: "¿Sigo usando GA4?", answer: "Sí, si quieres. Conviven sin problema y es lo que recomendamos los primeros 30 días. Muchos clientes mantienen GA4 para lo que ya tenían montado y usan Sealmetrics como fuente de la cifra real de visitas y ventas." },
    { question: "¿Y el remarketing?", answer: "Sealmetrics no hace remarketing ni crea audiencias, porque eso exige reconocer a la persona. Si lo necesitas, sigue pasando por consentimiento con la herramienta que uses. Lo que te damos es la medición agregada de lo que esas campañas traen." },
    { question: "¿Qué pasa en Alemania?", answer: "Alemania aplica la lectura más estricta de qué es acceder al dispositivo (§25 TDDDG). La DSK no extiende la excepción a la medición de audiencia, y el tracker lee propiedades del dispositivo con JavaScript, lo que puede contar como acceso. No está asentado: revísalo con tu asesor con nuestro paquete legal en la mano." },
    { question: "¿Por qué «sin cookies» no resuelve la cuestión del consentimiento?", answer: "Porque «sin cookies» no es lo mismo que «sin identificador». Muchas herramientas sustituyen la cookie por un ID de visitante en localStorage o por un hash que no caduca. Para la norma es lo mismo que una cookie. Leer también cuenta: Sealmetrics no escribe nada, pero lee propiedades del navegador, y por eso importan las condiciones de la excepción. Lo que cuenta es si escribes algo y si lo que lees sirve para algo más que contar la audiencia de este sitio." },
    { question: "¿Qué datos personales trata Sealmetrics?", answer: "No guardamos nada en el dispositivo. El identificador de sesión es un dato seudonimizado, no anónimo. No se guarda ningún identificador persistente: el hash del dispositivo que calcula el navegador se vuelve a cifrar en nuestros servidores con una clave diaria que después se destruye, así que no se pueden enlazar visitas de días distintos. En las tiendas Shopify, el valor de sesión también se asocia al carrito para atribuir el pedido. Los informes son siempre agregados. No almacenamos la IP: se compara al instante con una lista pública de tráfico automatizado y se desecha." },
  ],

  notSaid: {
    title: "Lo que esta página no dice, a propósito",
    body: "No decimos «anónimo»: el identificador de sesión, mientras dura, es un dato seudonimizado con su base legal (interés legítimo). No decimos «100 % conforme con el RGPD»: decimos diseñado para cumplir el RGPD, autoevaluado y sin certificar. Y no decimos «no necesitas banner»: la excepción tiene condiciones, cada país la aplica a su manera y si hace falta consentimiento depende de tu autoridad y de lo que midas. Esto no es asesoramiento legal.",
  },

  final: {
    tag: "Siguiente paso",
    title: <>Pruébalo junto a GA4 <em>durante 30 días.</em></>,
    body: "Conecta Sealmetrics a tu asistente, crea la cuenta ahí mismo y deja GA4 funcionando al lado. Mientras tanto, tu DPO puede leer el DPA y el Security Overview. Sin tarjeta; el primer millón de eventos humanos es gratis, en total.",
    primary: { label: START_LABEL.es, href: START_PATH.es },
    secondary: { label: "Leer el DPA", href: "/es/dpa/" },
  },
};
