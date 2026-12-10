export interface BlogAuthor {
  name: string;
  url?: string;
  jobTitle?: string;
}

export const AUTHORS = {
  rafa: {
    name: "Rafa Jiménez",
    url: "/authors/rafa-jimenez",
    jobTitle: "Founder, Sealmetrics",
  } satisfies BlogAuthor,
  sealmetrics: {
    name: "Sealmetrics Team",
    url: "/about",
  } satisfies BlogAuthor,
};

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** Publication date, ISO. Also the sitemap <lastmod> floor. */
  date: string;
  /**
   * Last real content revision, ISO. Author-set and never derived — see
   * CLAUDE.md. Lives HERE rather than in the page so that the sitemap, the
   * Article schema and the visible byline all read one value; when it lived in
   * each page's articleSchema() call the sitemap could not see it and
   * under-reported freshness on every revised post.
   */
  dateModified?: string;
  /**
   * The Spanish page's own revision date, when the translation was revised on a
   * different day than the English original. Six posts are in that position.
   * Falls back to `dateModified`.
   */
  dateModifiedEs?: string;
  /**
   * The Spanish page's own publication date, when the translation was
   * published after the English original. Without it the Spanish Article would
   * claim to exist since the English date. Falls back to `date`.
   */
  dateEs?: string;
  category: string;
  readTime: string;
  author?: BlogAuthor;
  draft?: boolean;
  related?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "real-time-data-black-friday",
    title: "Real-time data held up on Black Friday 2026",
    description:
      "Real-time data held up through Black Friday and Cyber Monday 2026: reports and the API kept reading hits as they were processed. What that means for AI agents.",
    date: "2026-12-10",
    category: "Product",
    readTime: "4 min",
    author: AUTHORS.rafa,
    related: ["from-cookieless-to-verified-analytics", "consent-mode-measured-vs-modelled", "last-click-vs-modelled-attribution"],
  },
  {
    slug: "from-cookieless-to-verified-analytics",
    title: "Why Sealmetrics went from cookieless analytics to verified analytics for AI agents",
    description:
      "Teams now query their analytics through AI agents and need figures they can check against their sales. Why Sealmetrics changed its focus, and what stays.",
    date: "2026-12-09",
    category: "Product",
    readTime: "7 min",
    author: AUTHORS.sealmetrics,
    related: ["consent-mode-measured-vs-modelled", "last-click-vs-modelled-attribution", "best-enterprise-analytics-platforms"],
  },
  {
    slug: "server-side-tracking-gdpr",
    title: "Server-Side Tracking and GDPR: What It Changes, and What It Does Not",
    description:
      "Server-side tracking moves where data is processed, not whether you need consent or a legal basis. What ePrivacy, GDPR and the CNIL say, and what it changes.",
    date: "2026-09-14",
    category: "Regulation",
    readTime: "10 min",
    author: AUTHORS.rafa,
    related: ["gdpr-eprivacy-analytics-legal-assessment", "consent-mode-measured-vs-modelled", "gdpr-analytics-without-consent"],
  },
  {
    slug: "ga4-vs-piwik-pro-vs-sealmetrics",
    title: "GA4 vs Piwik PRO vs Sealmetrics: Which One Fits an EU Marketing Team",
    description:
      "Three architectures, not three versions of one tool. Price, identifiers, behaviour without consent, attribution, retention and where each one wins.",
    date: "2026-09-14",
    category: "Comparisons",
    readTime: "11 min",
    author: AUTHORS.rafa,
    related: ["ga4-alternatives-enterprise", "consent-mode-measured-vs-modelled", "last-click-vs-modelled-attribution"],
  },
  {
    slug: "last-click-vs-modelled-attribution",
    title: "Last-Click vs Modelled Attribution: What Each One Gets Right",
    description:
      "Data-driven attribution answers a better question on the paths it can see; last click a narrower one without cookies. When to use each, and what to add.",
    date: "2026-09-14",
    category: "Attribution",
    readTime: "10 min",
    author: AUTHORS.rafa,
    related: ["multi-touch-attribution-complete-data", "measure-roas-after-cookie-consent", "meta-ads-conversions-vs-crm"],
  },
  {
    slug: "consent-mode-measured-vs-modelled",
    title: "Consent Mode: What GA4 Measures and What It Models",
    description:
      "When consent is denied, Consent Mode sends cookieless pings and GA4 estimates users and sessions above a threshold. What is measured, what is modelled.",
    date: "2026-09-14",
    category: "Data Quality",
    readTime: "9 min",
    author: AUTHORS.rafa,
    related: ["why-ga4-shows-direct-none", "consent-banner-impact-on-analytics", "measure-roas-after-cookie-consent"],
  },
  {
    slug: "meta-ads-conversions-vs-crm",
    title: "Meta Ads Conversions vs CRM: Why They Never Match, and How to Reconcile Them",
    description:
      "Meta counts the conversions its ads may have influenced; your CRM counts the ones that exist. Why the numbers differ, what each gap means, and a weekly method.",
    date: "2026-09-14",
    category: "Attribution",
    readTime: "9 min",
    author: AUTHORS.rafa,
    related: ["measure-roas-after-cookie-consent", "why-ga4-shows-direct-none", "cookieless-analytics-for-dtc"],
  },
  {
    slug: "measure-roas-after-cookie-consent",
    title: "How to Measure ROAS After Cookie Consent: A Seven-Step Method",
    description:
      "Consent pushes ROAS in two directions: analytics undercounts, ad platforms model and self-credit. A seven-step method to get a ROAS you can allocate budget on.",
    date: "2026-09-14",
    category: "Attribution",
    readTime: "10 min",
    author: AUTHORS.rafa,
    related: ["why-ga4-shows-direct-none", "cookieless-analytics-for-dtc", "cookieless-analytics-for-ecommerce"],
  },
  {
    slug: "why-ga4-shows-direct-none",
    title: "Why GA4 Shows So Much (direct) / (none) Traffic, and What Fixes It",
    description:
      "(direct) / (none) in GA4 is a symptom, not a channel. The six causes, how to diagnose them in your own property, and what fixing the tag cannot recover.",
    date: "2026-09-14",
    category: "Data Quality",
    readTime: "9 min",
    author: AUTHORS.rafa,
    related: ["why-ga4-misses-traffic", "consent-banner-impact-on-analytics", "cookieless-analytics-for-ecommerce"],
  },
  {
    slug: "demdex-analytics-cookies-guide",
    title: "Demdex Analytics Cookies: Why They Are Being Blocked and How to Fix Data Loss",
    description: "Understanding demdex analytics cookies: Why third-party cookie blocking is breaking Adobe Analytics and how to measure traffic without cookies.",
    date: "2026-09-04",
    category: "Data Quality",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: [],
  },
  {
    slug: "dpo-rejected-google-analytics-eu-alternatives",
    title: "Our DPO rejected Google Analytics. What analytics can we use without legal risk in the EU?",
    description: "Is your DPO rejecting Google Analytics? Learn why GA4 is a legal risk in the EU and discover cookieless analytics alternatives for your business.",
    date: "2026-08-30",
    dateModified: "2026-09-21",
    category: "Regulation",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: [],
  },
  {
    slug: "data-breach-france-travail-fined-5-million",
    title: "Data breach: France Travail fined €5 million – Lessons in Security and Privacy",
    description:
      "Learn why France Travail was fined €5 million for a data breach and how technical security, access controls, and cookieless analytics mitigate GDPR risks.",
    date: "2026-08-27",
    dateModified: "2026-08-27",
    category: "Regulation",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: [],
  },
  {
    slug: "ftc-personalized-pricing-enforcement-compliance-guide",
    title: "FTC Seeks Comment on Enforcement Policy Statement Regarding Personalized Pricing: A Guide for eCommerce Brands",
    description: "Explore the implications of the FTC's latest stance on personalized pricing and how cookieless, privacy-first analytics can mitigate regulatory risks.",
    date: "2026-08-27",
    dateModified: "2026-12-10",
    category: "Regulation",
    readTime: "8 min",
    author: AUTHORS.rafa,
    related: [],
  },

  {
    slug: "best-web-analytics-tool",
    title: "The Best Web Analytics Tool: 12 Requirements That Decide It",
    description:
      "Not a vendor list. The 12 technical requirements a web analytics platform must meet — pixel weight, real time, cookieless collection, API, MCP — and how to test each one.",
    date: "2026-08-06",
    dateModified: "2026-12-10",
    category: "Comparisons",
    readTime: "12 min",
    author: AUTHORS.rafa,
    related: [
      "best-enterprise-analytics-platforms",
      "we-measured-every-analytics-script",
      "ga4-data-sampling-problem",
    ],
  },
  {
    slug: "is-matomo-gdpr-compliant",
    title: "Is Matomo GDPR Compliant?",
    description:
      "Matomo can run banner-free in France under the CNIL criteria, with cookies still on. The six conditions, what the exempt configuration costs you in attribution, and why it does not travel to Germany.",
    date: "2026-08-26",
    dateModified: "2026-08-26",
    category: "Regulation",
    readTime: "9 min",
    author: AUTHORS.rafa,
    related: [
      "gdpr-eprivacy-analytics-legal-assessment",
      "is-adobe-analytics-gdpr-compliant",
      "cnil-self-assessment-published",
    ],
  },
  {
    slug: "is-adobe-analytics-gdpr-compliant",
    title: "Is Adobe Analytics GDPR Compliant?",
    description:
      "Adobe Analytics can be deployed compliantly under GDPR — consent, a DPA, a transfer assessment and deliberate configuration. What that costs you is not legal, it is the visitors who reject consent and never get measured.",
    date: "2026-07-28",
    dateModified: "2026-09-21",
    category: "Regulation",
    readTime: "8 min",
    author: AUTHORS.rafa,
    related: [
      "gdpr-eprivacy-analytics-legal-assessment",
      "analytics-tools-external-domains",
      "gdpr-analytics-without-consent",
    ],
  },
  {
    slug: "gdpr-analytics-spain-faq",
    title: "GDPR Analytics in Spain: 7 Questions Online Stores Ask",
    description:
      "Does a Spanish online store need a cookie banner for analytics? Is GA4 legal in Spain? What does the AEPD allow, and what does LSSI non-compliance cost? Direct answers, one per question.",
    date: "2026-07-07",
    dateModified: "2026-09-21",
    category: "Regulation",
    readTime: "5 min",
    author: AUTHORS.rafa,
    related: [
      "gdpr-eprivacy-analytics-legal-assessment",
      "gdpr-analytics-without-consent",
      "consent-banner-impact-on-analytics",
    ],
  },
  {
    slug: "gdpr-eprivacy-analytics-legal-assessment",
    title: "Is Your Analytics Actually GDPR-Compliant? A Practical Checklist",
    description:
      "GDPR and ePrivacy are two different laws, and analytics has to clear both to run without a consent banner. The legal test, plus a per-tool verdict for GA4, Matomo, Plausible, Piwik PRO and Sealmetrics.",
    date: "2026-07-06",
    dateModified: "2026-09-21",
    dateModifiedEs: "2026-07-06",
    category: "Regulation",
    readTime: "9 min",
    author: AUTHORS.rafa,
    related: [
      "gdpr-analytics-without-consent",
      "why-ga4-misses-traffic",
      "best-enterprise-analytics-platforms",
    ],
  },

  {
    slug: "cookieless-analytics-for-ecommerce",
    title: "Cookieless Analytics for eCommerce: The 2026 Guide",
    description:
      "How European eCommerce teams measure revenue, attribution and conversion without cookies. Shopify, WooCommerce and Magento reconciliation patterns.",
    date: "2026-04-24",
    dateModified: "2026-09-21",
    dateEs: "2026-09-14",
    category: "eCommerce",
    readTime: "10 min",
    author: AUTHORS.rafa,
    related: [
      "why-ga4-misses-traffic",
      "cookieless-analytics-explained",
      "cookieless-analytics-for-dtc",
    ],
  },
  {
    slug: "cookieless-analytics-for-hotels",
    title: "Cookieless Analytics for Hotels: Direct-Booking Attribution in 2026",
    description:
      "How hotel groups measure direct bookings, meta-search revenue and multi-property portfolios without cookies. PMS reconciliation patterns that work with any PMS.",
    date: "2026-04-24",
    dateModified: "2026-09-14",
    dateEs: "2026-09-14",
    dateModifiedEs: "2026-09-14",
    category: "Hotels",
    readTime: "9 min",
    author: AUTHORS.rafa,
    related: [
      "cookieless-analytics-for-ecommerce",
      "cookieless-analytics-explained",
      "why-ga4-misses-traffic",
    ],
  },
  {
    slug: "cookieless-analytics-for-saas",
    title: "Cookieless Analytics for SaaS: Measuring PLG Funnels",
    description:
      "How European SaaS teams measure trial-to-paid, PQLs and self-serve funnels without cookies. Works alongside Mixpanel/Amplitude, exports to BigQuery.",
    date: "2026-04-24",
    dateModified: "2026-09-21",
    category: "SaaS",
    readTime: "8 min",
    author: AUTHORS.rafa,
    related: [
      "cookieless-analytics-for-ecommerce",
      "cookieless-analytics-explained",
      "multi-touch-attribution-complete-data",
    ],
  },
  {
    slug: "cookieless-analytics-for-dtc",
    title: "Cookieless Analytics for DTC: What It Is and Why It Matters in 2026",
    description:
      "Cookieless analytics measures DTC traffic with nothing stored on the device. How it works under GDPR and ePrivacy, and what European DTC teams get from it.",
    date: "2026-04-24",
    dateModified: "2026-09-14",
    dateEs: "2026-09-14",
    dateModifiedEs: "2026-09-14",
    category: "eCommerce",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: [
      "cookieless-analytics-for-ecommerce",
      "gdpr-analytics-without-consent",
      "cookieless-analytics-explained",
    ],
  },
  {
    slug: "best-enterprise-analytics-platforms",
    title: "8 Best Enterprise Analytics Platforms in 2026",
    description:
      "Ranked comparison of GA4, GA360, Adobe Analytics, Piwik PRO, Sealmetrics, Amplitude, Mixpanel, and Matomo for enterprise teams.",
    date: "2026-03-16",
    dateModified: "2026-12-10",
    category: "Comparisons",
    readTime: "12 min",
    author: AUTHORS.sealmetrics,
    related: ["ga4-alternatives-enterprise", "ga4-data-sampling-problem", "analytics-tools-data-sampling"],
  },
  {
    slug: "analytics-tools-lighthouse-scores",
    title:
      "We Added 9 Analytics Tools to the Same Page. Here Are the Lighthouse Scores.",
    description:
      "Same HTML page, 9 analytics tools, 5 Lighthouse runs each. GA4 drops your Performance score by 8 points. Adobe by 12. Sealmetrics by 0.",
    date: "2026-03-08",
    dateModified: "2026-05-04",
    category: "Performance",
    readTime: "5 min",
    author: AUTHORS.rafa,
    draft: true,
  },
  {
    slug: "analytics-tools-ad-blocker-test",
    title:
      "We Tested 9 Analytics Tools Against Every Major Ad Blocker",
    description:
      "uBlock Origin, AdBlock Plus, Brave, Firefox ETP, Privacy Badger. We tested which analytics tools survive and which lose 30% of visitors.",
    date: "2026-03-07",
    dateModified: "2026-05-04",
    category: "Data Quality",
    readTime: "5 min",
    author: AUTHORS.rafa,
    draft: true,
  },
  {
    slug: "why-ga4-misses-traffic",
    title: "Why GA4 Doesn't See Part of Your Traffic",
    description:
      "Consent, ad blockers and browsers hide part of your traffic from GA4; how much varies by store. At Incapto, Sealmetrics recorded 41% more visits than GA4.",
    date: "2026-03-06",
    dateModified: "2026-09-21",
    category: "Data Quality",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: ["consent-banner-impact-on-analytics", "what-is-data-loss-in-analytics", "ga4-data-sampling-problem"],
  },
  {
    slug: "analytics-tools-http-requests",
    title:
      "How Many HTTP Requests Does Your Analytics Tool Make? We Counted.",
    description:
      "One pageview, one browser. GA4 makes 4 requests to 3 domains. Adobe makes 6 to 4 domains. Sealmetrics makes 2 to 1. The network waterfall tells the story.",
    date: "2026-03-06",
    dateModified: "2026-05-04",
    category: "Performance",
    readTime: "4 min",
    author: AUTHORS.rafa,
    draft: true,
  },
  {
    slug: "analytics-tools-cookies-cataloged",
    title:
      "Every Cookie Set by Every Major Analytics Tool, Cataloged",
    description:
      "We cataloged every cookie from 9 analytics tools using vendor docs and DevTools. GA4 sets 2 first-party cookies. Adobe sets 6. Sealmetrics sets 0.",
    date: "2026-03-05",
    dateModified: "2026-05-04",
    category: "Privacy",
    readTime: "5 min",
    author: AUTHORS.rafa,
    related: ["analytics-tools-external-domains", "cookieless-analytics-explained", "gdpr-analytics-without-consent"],
  },
  {
    slug: "analytics-tools-external-domains",
    title:
      "Your Analytics Tool Contacts 7 Domains. Here Is Why That Matters.",
    description:
      "Every external domain is a DNS lookup, a privacy risk, and a GDPR liability. We mapped every domain contacted by 9 analytics tools.",
    date: "2026-03-04",
    dateModified: "2026-05-04",
    category: "Privacy",
    readTime: "4 min",
    author: AUTHORS.rafa,
    related: ["analytics-tools-cookies-cataloged", "analytics-scripts-costing-you-sales", "we-measured-every-analytics-script"],
  },
  {
    slug: "analytics-tools-data-sampling",
    title:
      "When Your Analytics Starts Guessing: Data Sampling Thresholds Compared",
    description:
      "GA4 starts sampling at 10M events in Explorations. Adobe varies by contract. Piwik PRO: optional. Sealmetrics: never. We documented every threshold.",
    date: "2026-03-03",
    dateModified: "2026-12-10",
    category: "Data Quality",
    readTime: "5 min",
    author: AUTHORS.rafa,
    related: ["ga4-data-sampling-problem", "what-is-data-loss-in-analytics", "best-enterprise-analytics-platforms"],
  },
  {
    slug: "analytics-scripts-costing-you-sales",
    title:
      "The Hidden Conversion Killer: How Analytics Scripts Are Costing You Sales",
    description:
      "Heavy analytics scripts slow your site, consent banners hide visitors, and ad blockers erase data. The compound effect is costing you conversions.",
    date: "2026-02-26",
    dateModified: "2026-05-28",
    category: "Performance",
    readTime: "3 min",
    author: AUTHORS.rafa,
    related: ["we-measured-every-analytics-script", "consent-banner-impact-on-analytics", "analytics-tools-external-domains"],
  },
  {
    slug: "we-measured-every-analytics-script",
    title: "We Measured Every Analytics Script. Here Is What We Found.",
    description:
      "We measured ten analytics scripts from production CDNs. GA4 was about 202x larger than Sealmetrics, the smallest (uncompressed, 3 Dec 2026).",
    date: "2026-02-20",
    dateModified: "2026-05-04",
    category: "Performance",
    readTime: "4 min",
    author: AUTHORS.rafa,
    related: ["analytics-scripts-costing-you-sales", "analytics-tools-external-domains", "analytics-tools-cookies-cataloged"],
  },
  {
    slug: "uk-pecr-analytics-exemption",
    title:
      "UK Analytics Exemption Is Now Live: Our PECR Self-Assessment",
    description:
      "The DUAA 2025 exempts certain analytics from consent requirements in the UK. We published our self-assessment of Sealmetrics against its conditions.",
    date: "2026-02-17",
    dateModified: "2026-05-28",
    category: "Regulation",
    readTime: "2 min",
    author: AUTHORS.rafa,
    related: ["cnil-self-assessment-published", "gdpr-analytics-without-consent", "eu-digital-omnibus-cookie-banners-analytics"],
  },
  {
    slug: "ga4-data-sampling-problem",
    title: "GA4 Data Sampling: Why Your Traffic Numbers Are Wrong",
    description:
      "GA4 applies data sampling when traffic exceeds certain thresholds. Here is how it works, why it matters, and what you can do about it.",
    date: "2026-02-15",
    dateModified: "2026-09-21",
    category: "Data Quality",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: ["analytics-tools-data-sampling", "why-ga4-misses-traffic", "ga4-alternatives-enterprise"],
  },
  {
    slug: "eu-digital-omnibus-cookie-banners-analytics",
    title:
      "The EU Digital Omnibus: What It Means for Cookie Banners and Analytics",
    description:
      "The European Commission proposed the biggest change to EU data law since GDPR. Cookie consent moves to GDPR, and first-party analytics may not require consent.",
    date: "2026-02-12",
    dateModified: "2026-09-21",
    category: "Regulation",
    readTime: "2 min",
    author: AUTHORS.rafa,
    related: ["eu-digital-omnibus-marketer-guide-2026", "consent-banner-impact-on-analytics", "gdpr-analytics-without-consent"],
  },
  {
    slug: "eu-digital-omnibus-marketer-guide-2026",
    title:
      "The EU Digital Omnibus Explained: What Every Marketer Needs to Know in 2026",
    description:
      "Cookie banners could vanish for 60% of websites. First-party analytics gets explicit legal authorization. A deep dive into COM(2025) 837 and what to do now.",
    date: "2026-02-12",
    dateModified: "2026-05-04",
    category: "Regulation",
    readTime: "6 min",
    author: AUTHORS.rafa,
    related: ["eu-digital-omnibus-cookie-banners-analytics", "cnil-self-assessment-published", "uk-pecr-analytics-exemption"],
  },
  {
    slug: "cnil-self-assessment-published",
    title: "We Published Our CNIL Self-Assessment",
    description:
      "The French CNIL allows certain analytics tools to operate without cookie banners. We documented how Sealmetrics answers each of the 14 technical criteria.",
    date: "2026-02-10",
    dateModified: "2026-05-28",
    category: "Regulation",
    readTime: "2 min",
    author: AUTHORS.rafa,
    related: ["uk-pecr-analytics-exemption", "gdpr-analytics-without-consent", "eu-digital-omnibus-marketer-guide-2026"],
  },
  {
    slug: "cookieless-analytics-explained",
    title: "Cookieless Analytics Explained: How to Measure Without Cookies",
    description:
      "Cookies are disappearing. Learn how cookieless analytics works, what it changes in your data, and what it means for GDPR compliance.",
    date: "2026-02-08",
    dateModified: "2026-09-21",
    category: "Technology",
    readTime: "8 min",
    author: AUTHORS.rafa,
    related: ["what-is-cookieless-tracking", "analytics-tools-cookies-cataloged", "consent-banner-impact-on-analytics"],
  },
  {
    slug: "consent-banner-impact-on-analytics",
    title: "How Consent Banners Reduce What Your Analytics Measures",
    description:
      "In our experience with clients, 40–60% of traffic doesn't accept cookies, and many accept too late. The impact on attribution, conversions and revenue.",
    date: "2026-01-25",
    dateModified: "2026-09-21",
    category: "Data Quality",
    readTime: "6 min",
    author: AUTHORS.rafa,
    related: ["why-ga4-misses-traffic", "cookieless-analytics-explained", "eu-digital-omnibus-cookie-banners-analytics"],
  },
  {
    slug: "ai-agent-traffic-analytics",
    title: "AI Agent Traffic: The Invisible Channel Your Analytics Miss",
    description:
      "GPT, Claude, Perplexity, and Google AI Overviews are sending traffic to your site. Traditional analytics cannot see it. Here is why it matters.",
    date: "2026-01-18",
    dateModified: "2026-09-30",
    category: "AI & Analytics",
    readTime: "5 min",
    author: AUTHORS.rafa,
    related: ["what-is-data-loss-in-analytics", "why-ga4-misses-traffic", "best-enterprise-analytics-platforms"],
  },
  {
    slug: "multi-touch-attribution-complete-data",
    title: "Why Multi-Touch Attribution Fails When Data Is Missing",
    description:
      "Your attribution model is only as good as the data feeding it. When a large, uneven share of touchpoints is missing, attribution conclusions tilt.",
    date: "2026-01-10",
    dateModified: "2026-09-21",
    category: "Attribution",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: ["consent-banner-impact-on-analytics", "what-is-data-loss-in-analytics", "why-ga4-misses-traffic"],
  },
  {
    slug: "what-is-cookieless-tracking",
    title:
      "What Is Cookieless Tracking? A Complete Guide for 2026",
    description:
      "Cookieless tracking captures visitor behavior without browser cookies. Learn how it works, why it matters for GDPR compliance, and how it compares to traditional analytics.",
    date: "2026-03-02",
    dateModified: "2026-09-21",
    category: "Technology",
    readTime: "8 min",
    author: AUTHORS.rafa,
    related: ["cookieless-analytics-explained", "gdpr-analytics-without-consent", "consent-banner-impact-on-analytics"],
  },
  {
    slug: "what-is-data-loss-in-analytics",
    title:
      "What Is Data Loss in Analytics? Causes, Impact, and Solutions",
    description:
      "Analytics data loss is the gap between real traffic and reported traffic. Learn the four causes, quantify the impact, and understand how to eliminate it.",
    date: "2026-03-02",
    dateModified: "2026-09-21",
    category: "Data Quality",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: ["why-ga4-misses-traffic", "consent-banner-impact-on-analytics", "multi-touch-attribution-complete-data"],
  },
  {
    slug: "ga4-alternatives-enterprise",
    title: "7 GA4 Alternatives for eCommerce Teams in 2026",
    description:
      "Compare 7 GA4 alternatives for eCommerce: pricing, data capture rates, EU compliance, and eCommerce features. From GA360 to cookieless platforms.",
    date: "2026-03-02",
    dateModified: "2026-12-10",
    category: "Comparisons",
    readTime: "10 min",
    author: AUTHORS.rafa,
    related: ["best-enterprise-analytics-platforms", "ga4-data-sampling-problem", "why-ga4-misses-traffic"],
  },
  {
    slug: "ga4-google-ads-separation",
    title: "GA4 y Google Ads: la separación que nadie vio venir",
    description:
      "Google elimina Google Signals como control de datos GA4 a Google Ads en junio 2026. Analisis del impacto real en datos y riesgo legal para anunciantes europeos.",
    date: "2026-04-16",
    dateModified: "2026-05-04",
    category: "Privacidad",
    readTime: "8 min",
    author: AUTHORS.rafa,
    draft: true,
  },
  {
    slug: "gdpr-analytics-without-consent",
    title:
      "When Analytics Needs a Consent Banner: What GDPR and ePrivacy Say",
    description:
      "Consent banners are not always required for analytics. Learn the legal basis, technical requirements, and which analytics tools qualify under GDPR and ePrivacy.",
    date: "2026-03-02",
    dateModified: "2026-05-28",
    dateModifiedEs: "2026-09-21",
    category: "Regulation",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: ["cnil-self-assessment-published", "uk-pecr-analytics-exemption", "cookieless-analytics-explained"],
  },

















  // Migrated from the docs blog (docs.sealmetrics.com/blog) in December 2026.
  // dateModified is the claims revision of 3 Dec 2026 (docs-kit/content-changes/docs-blog.md).

  {
    slug: "google-analytics-vs-sealmetrics",
    title: "Sealmetrics vs Google Analytics: A 2026 Comparison",
    description:
      "Sealmetrics vs Google Analytics 4: consent-driven data loss, IP handling, transfers, features, AI, pricing and migration, with GA4 facts sourced.",
    date: "2026-07-05",
    dateModified: "2026-12-10",
    category: "Comparisons",
    readTime: "21 min",
    author: AUTHORS.rafa,
    related: ["ga4-alternatives-enterprise", "why-ga4-misses-traffic", "sealmetrics-vs-plausible"],
  },
  {
    slug: "sealmetrics-vs-plausible",
    title: "Sealmetrics vs Plausible: Which One Fits? [2026 Comparison]",
    description:
      "Sealmetrics vs Plausible compared: IP handling, retention, features, AI and pricing, with every Plausible fact sourced and checked on 3 Dec 2026.",
    date: "2026-07-05",
    dateModified: "2026-12-10",
    category: "Comparisons",
    readTime: "19 min",
    author: AUTHORS.rafa,
    related: ["google-analytics-vs-sealmetrics", "best-web-analytics-tool", "cookieless-analytics-guide"],
  },
  {
    slug: "long-term-analytics-data-retention",
    title: "Long-Term Analytics: 24-Month Data Retention Without Cookies",
    description:
      "How cookieless analytics keeps 24 months of aggregated reports with nothing stored on the device, and why that stays inside the CNIL's 25-month ceiling.",
    date: "2026-03-10",
    dateModified: "2026-12-03",
    category: "Product",
    readTime: "11 min",
    author: AUTHORS.rafa,
    related: ["gdpr-compliant-analytics-framework", "cookieless-analytics-guide", "consent-banner-impact-on-analytics"],
  },
  {
    slug: "eu-digital-omnibus-regulation-cookie-consent-changes",
    title: "EU Digital Omnibus: The End of Cookie Banner Fatigue?",
    description:
      "The proposed EU Digital Omnibus would change when cookie consent is needed for audience measurement. What the December 2025 proposal could mean for analytics.",
    date: "2025-12-06",
    dateModified: "2026-12-03",
    category: "Regulation",
    readTime: "7 min",
    author: AUTHORS.rafa,
    related: ["eu-digital-omnibus-marketer-guide-2026", "eu-digital-omnibus-cookie-banners-analytics", "gdpr-compliant-analytics-framework"],
  },
  {
    slug: "cookieless-tracking-technical-deep-dive",
    title: "How Session-Based Tracking Works: Cookieless Architecture Explained",
    description:
      "How session-based tracking replaces cookies: the daily-rotating session identifier, no IP storage, retention and data flow in Sealmetrics' architecture.",
    date: "2025-12-01",
    dateModified: "2026-12-03",
    category: "Technical",
    readTime: "12 min",
    author: AUTHORS.rafa,
    related: ["cookieless-analytics-guide", "what-is-cookieless-tracking", "cookieless-analytics-vs-cookie-based"],
  },
  {
    slug: "privacy-first-analytics-2025",
    title: "Privacy-First Analytics: Why It Matters",
    description:
      "Why privacy-first, cookieless analytics matters for EU marketing teams: what consent banners cost your data, the two rules that apply, and how to migrate.",
    date: "2025-11-24",
    dateModified: "2026-12-03",
    category: "Guides",
    readTime: "16 min",
    author: AUTHORS.rafa,
    related: ["cookieless-analytics-guide", "cookie-banner-ghosting-data-loss", "gdpr-analytics-without-consent"],
  },
  {
    slug: "cookie-banner-ghosting-data-loss",
    title: "Cookie Banner Ghosting: Why Analytics Loses Part of Your Data",
    description:
      "Many visitors never answer the cookie banner, they ignore it. Why ghosting, not rejection, is the quiet reason cookie-based analytics loses data.",
    date: "2025-11-20",
    dateModified: "2026-12-03",
    category: "Data quality",
    readTime: "17 min",
    author: AUTHORS.rafa,
    related: ["consent-banner-impact-on-analytics", "what-is-data-loss-in-analytics", "cookieless-analytics-vs-cookie-based"],
  },
  {
    slug: "gdpr-compliant-analytics-framework",
    title: "GDPR and Web Analytics: A Framework for 2026",
    description:
      "What the GDPR and ePrivacy ask of web analytics: legal bases, a checklist, country notes and where cookieless measurement fits.",
    date: "2025-11-18",
    dateModified: "2026-12-10",
    category: "Regulation",
    readTime: "18 min",
    author: AUTHORS.rafa,
    related: ["gdpr-eprivacy-analytics-legal-assessment", "gdpr-analytics-without-consent", "server-side-tracking-gdpr"],
  },
  {
    slug: "cookieless-analytics-vs-cookie-based",
    title: "Cookie-Based vs Cookieless Analytics: Technical Comparison",
    description:
      "Cookie-based analytics loses the visitors who reject or ignore the banner. A technical comparison of the two approaches: accuracy, law and setup.",
    date: "2025-11-17",
    dateModified: "2026-12-03",
    category: "Guides",
    readTime: "15 min",
    author: AUTHORS.rafa,
    related: ["cookieless-analytics-guide", "google-analytics-vs-sealmetrics", "cookie-banner-ghosting-data-loss"],
  },
  {
    slug: "cookieless-analytics-guide",
    title: "Cookieless Analytics: A Guide for 2026",
    description:
      "How cookieless analytics works, why it stores nothing on the device, and what to check before choosing a platform.",
    date: "2025-11-13",
    dateModified: "2026-12-03",
    category: "Guides",
    readTime: "16 min",
    author: AUTHORS.rafa,
    related: ["cookieless-analytics-explained", "cookieless-tracking-technical-deep-dive", "gdpr-compliant-analytics-framework"],
  },
];

const bySlug = new Map(blogPosts.map((p) => [p.slug, p]));

/**
 * The two dates a post page needs, for the locale it is rendering in.
 *
 * Spread into both `articleSchema()` and `<PostByline>` so the schema, the
 * sitemap and the date a reader sees can never disagree. A post that has never
 * been revised reports no `dateModified`, and `articleSchema` falls back to its
 * publication date, exactly as before.
 */
export function postDates(
  slug: string,
  locale: "en" | "es" = "en"
): { datePublished: string; dateModified?: string } {
  const post = bySlug.get(slug);
  if (!post) {
    // A page whose slug is not in the registry would otherwise ship with no
    // dates at all, silently. Better to stop the build.
    throw new Error(`postDates: "${slug}" is not in blogPosts (src/lib/content/blog.ts)`);
  }
  const modified = locale === "es" ? post.dateModifiedEs ?? post.dateModified : post.dateModified;
  const published = locale === "es" ? post.dateEs ?? post.date : post.date;
  return { datePublished: published, ...(modified ? { dateModified: modified } : {}) };
}
