import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Privacy Policy — Sealmetrics",
  description:
    "Sealmetrics privacy policy. How we handle data, what we collect, and how we protect your information.",
  openGraph: {
    title: "Privacy Policy — Sealmetrics",
    description:
      "How Sealmetrics handles data, what we collect, and how we protect your information.",
    type: "website",
    images: [ogImage("/privacy/")],
    url: "https://sealmetrics.com/privacy/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Privacy Policy — Sealmetrics",
    description: "How Sealmetrics handles data, what we collect, and how we protect your information.",
    images: [ogImage("/privacy/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/privacy/",
    languages: { es: "https://sealmetrics.com/es/privacy/" },
  },
};

export default function PrivacyPage() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <JsonLd data={breadcrumbSchema([{ name: "Privacy Policy", url: "/privacy" }])} />
      <section className="pt-12 pb-28 bg-white">
      <div className="max-w-[800px] mx-auto px-5 sm:px-8">
        <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-6">
          Legal
        </span>
        <h1 className="headline-hero mb-12">Privacy Policy</h1>

        <div className="prose-sm space-y-8 text-[0.95rem] leading-[1.75] text-text-secondary">
          <p>
            <strong className="text-text-primary">Last updated:</strong> December
            4, 2026 ·{" "}
            <a href="/es/privacy/" className="underline">
              Versión en español
            </a>
          </p>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              1. Who we are
            </h2>
            <p>
              Sealmetrics (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a web analytics
              platform headquartered in Spain, EU. We provide cookieless
              analytics services to businesses (&ldquo;Clients&rdquo;). This privacy
              policy covers how we handle data in two contexts: (a) visitors to
              sealmetrics.com, and (b) visitors to our Clients&rsquo; websites
              where Sealmetrics analytics is installed.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              2. Data we collect on sealmetrics.com
            </h2>
            <p className="mb-3">
              When you visit sealmetrics.com, we collect:
            </p>
            <ul className="space-y-1 pl-5 list-none">
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Information you voluntarily provide via forms (name, email,
                company, website URL)
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Analytics data via our own Sealmetrics script (page views,
                session duration, referrer), grouped by a pseudonymised session
                identifier that rotates daily; nothing is stored on your device
              </li>
            </ul>
            <p className="mt-3">
              We do not use cookies, tracking pixels, or third-party analytics
              tools on sealmetrics.com.
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">
                Hosting and server logs.
              </strong>{" "}
              Since 2 December 2026 the sealmetrics.com website (not the
              analytics platform) is hosted by Vercel, Inc. (USA). To deliver
              each page and protect the site against abuse, Vercel processes
              the technical data of every request: your IP address, the page
              requested, the referrer, the browser user agent and the time.
              This transfer is covered by Vercel&rsquo;s EU-US Data Privacy
              Framework certification and by Standard Contractual Clauses.
              Vercel sends us a copy of that request log, which we receive on
              our own server in the EU (Hetzner Online GmbH, data centre in
              Helsinki, Finland). There your IP address is shortened on
              arrival, before anything is stored, to its network (the last
              block of an IPv4 address, or everything after the first 48 bits
              of an IPv6 address, is removed); the full address is never
              written to disk. The page address is kept without the values of
              its parameters, so campaign or ad click identifiers in a link are
              not stored. Requests for images, styles, scripts and fonts are
              discarded. We keep the remaining entries for up to{" "}
              <strong className="text-text-primary">400 days</strong> to
              understand how search engines and AI assistants read our site and
              to detect errors, and we never combine them with form submissions
              or with analytics data.
            </p>
            <p className="mt-3">
              The same first-party Sealmetrics script also runs on the sign-up
              flow of the platform at{" "}
              <span className="text-text-primary font-medium">
                my.sealmetrics.com
              </span>{" "}
              (account creation, plan selection, email verification and
              organisation set-up) and nowhere else on the platform: once you
              are signed in, nothing is measured. In that flow it records the
              pages viewed and the steps completed (account created, plan
              chosen, trial started, email verified), with the chosen plan and
              billing interval as the only attributes. No email, name, company
              or user or organisation identifier is ever sent to it. It works
              exactly as described in section 3: no cookies, no local storage,
              and an ephemeral session identifier that is not kept across
              sessions. This is our own audience measurement, so it requires no
              consent (see section 4).
            </p>
            <p className="mt-3">
              Signing in to the platform at{" "}
              <span className="text-text-primary font-medium">
                my.sealmetrics.com
              </span>{" "}
              does set three strictly necessary cookies &mdash;{" "}
              <span className="text-text-primary font-medium">
                sm_access_token
              </span>{" "}
              (15 minutes),{" "}
              <span className="text-text-primary font-medium">
                sm_refresh_token
              </span>{" "}
              (7 days) and{" "}
              <span className="text-text-primary font-medium">sm_csrf</span> (7
              days). They exist only to keep your session open and protect it
              against cross-site request forgery. They carry no analytics,
              advertising or profiling purpose, are transmitted over encrypted
              connections only, and are deleted when you sign out. As strictly
              necessary cookies for a service you expressly requested, they are
              exempt from the consent requirement of Art. 5(3) of the ePrivacy
              Directive and Art. 22.2 of the Spanish LSSI, which is why you see
              no consent banner. You can block them in your browser settings,
              but you will then be unable to sign in; blocking them does not
              affect browsing sealmetrics.com, which sets none.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              3. Data we collect on Client websites
            </h2>
            <p className="mb-3">
              When installed on a Client&rsquo;s website, Sealmetrics collects:
            </p>
            <ul className="space-y-1 pl-5 list-none">
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Page URLs and referrer URLs
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Browser type and operating system (derived from the user
                agent). Screen resolution and other device characteristics are
                read only as inputs to the session-identifier hash; they are
                not stored or reported.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Page views, events and conversions within a session. Time on
                page and scroll depth are not measured.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Country-level geolocation derived from the visitor&rsquo;s
                browser timezone (Intl.DateTimeFormat). For accounts with
                bot/agent detection enabled, an additional IP-based country
                lookup (via MaxMind GeoLite2 offline database) is performed
                only on session entry, used exclusively for bot detection
                signals.
              </li>
            </ul>
            <p className="mt-3">
              <strong className="text-text-primary">
                On IP addresses:
              </strong>{" "}
              We do not persist IP addresses in our analytics database. The IP
              is used transitorily on the server for: (i) anti-abuse blocklist
              matching, (ii) the GeoLite2 lookup described above when applicable,
              and (iii) operational logging with limited retention. The IP is
              never available to Clients in their reports.
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">
                On session identifiers:
              </strong>{" "}
              Sealmetrics uses a short-lived session identifier computed in the
              visitor&rsquo;s browser from general device characteristics. It is
              not unique to a person &mdash; many different visitors can produce
              the same value. We store nothing on the device and no data that
              identifies anyone. The session identifier is pseudonymised
              personal data: it rotates daily and, once rotated, not even we
              can reconstruct it. Each client site&rsquo;s data is processed
              in isolation. Sealmetrics does not
              use it to correlate visits over time:
              each new entrance is counted as new, independent data, and no
              visitor history or profile is built across sessions. Since August
              2026 the identifier is additionally pseudonymised on our servers
              with a secret key and a random daily salt that is destroyed on
              rotation (and excluded from backups): not even Sealmetrics can
              reconnect a device&rsquo;s activity across two different days or
              across different sites.
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">
                On advertising click identifiers:
              </strong>{" "}
              when a visitor lands from an ad, the click identifier present in
              the landing URL (e.g. gclid, msclkid) is processed on the fly
              solely to determine the ad network of the click for attribution
              and deduplication. Its value is{" "}
              <strong className="text-text-primary">never stored</strong> —
              only the network type is retained — so it is not accessible in
              reports, via API or in exports.
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">
                We do not collect:
              </strong>{" "}
              persistent device identifiers, names or email addresses. We store
              nothing on the device and no data that identifies anyone: no
              cookies, local storage, session storage, or IndexedDB are used.
              The session identifier is pseudonymised personal data: it rotates
              daily and, once rotated, not even we can reconstruct it.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              4. Legal basis for processing
            </h2>
            <p>
              For sealmetrics.com form submissions: consent (Article 6(1)(a)
              GDPR) and legitimate interest in responding to inquiries (Article
              6(1)(f)). For our own analytics script on sealmetrics.com and on
              the my.sealmetrics.com sign-up flow: our legitimate interest in
              measuring the audience of our own site and the effectiveness of
              our marketing (Article 6(1)(f)). For the hosting of
              sealmetrics.com and its request log: our legitimate interest in
              delivering and securing the site and in understanding how search
              engines and AI assistants access it (Article 6(1)(f)). For
              analytics data on Client
              websites: legitimate interest of the Client in understanding
              website usage (Article 6(1)(f)). In both cases the only
              pseudonymised data is the session identifier, which rotates daily
              and, once rotated, cannot be reconstructed, not even by us;
              reports are always aggregated.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              5. Data storage and residency
            </h2>
            <p>
              Visitor analytics data is processed and stored exclusively in EU
              data centers, with no sub-processors outside the EU in that data
              path. In the analytics platform, the sole transfer outside the
              European Economic Area is service email to the account&rsquo;s own users (verifications,
              alerts, reports) via Resend, Inc. (USA), covered by Standard
              Contractual Clauses and its EU-US Data Privacy Framework
              certification. It involves no visitor data. The full
              sub-processor list is Annex 3 of the{" "}
              <a href="/dpa/" className="underline">DPA</a>. The AI brand
              monitoring report requested on sealmetrics.com has its own
              recipients, listed in <a href="#brand-report" className="underline">section 9</a>, and so do the downloadable sector studies, in <a href="#sector-studies" className="underline">section 10</a>.
              The hosting of the sealmetrics.com website itself, which is not
              part of the analytics platform, is described in section 2.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              6. Data retention
            </h2>
            <p>
              The raw technical event log is retained for{" "}
              <strong className="text-text-primary">1 day</strong> and then
              deleted automatically; only aggregated analytics remain beyond
              that point. Aggregated analytics data on Client websites is
              retained for a maximum of
              <strong className="text-text-primary"> 24 months</strong> (enforced
              automatically via database TTL), in line with the AEPD audience
              measurement guidance (January 2024). Aggregated hourly reports are
              retained for 90 days. Form submissions on sealmetrics.com are
              retained for 24 months unless you request earlier deletion. The
              sealmetrics.com request log described in section 2, with IP
              addresses already shortened, is retained for 400 days and then
              deleted automatically.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              7. Your rights
            </h2>
            <p>
              Under GDPR, you have the right to access, rectify, erase, port,
              and restrict processing of your personal data. For data you have
              provided via forms, contact us at privacy@sealmetrics.com. Note
              that for analytics data collected on Client websites we store
              nothing on the device and no data that identifies anyone. The
              session identifier is pseudonymised personal data: it rotates
              daily and, once rotated, not even we can reconstruct it.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              8. Third-party sharing
            </h2>
            <p>
              We do not sell, trade, or share personal data with third parties
              for advertising or marketing purposes. We may share data with
              service providers who assist in operating our platform, under
              strict data processing agreements.
            </p>
          </div>

          <div id="brand-report">
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              9. AI brand monitoring report
            </h2>
            <p className="mb-3">
              The form at{" "}
              <a href="/ai-brand-monitoring/" className="underline">
                /ai-brand-monitoring
              </a>{" "}
              asks nineteen AI models six questions about a company and emails
              the answers to whoever requested them.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Data processed.</strong>{" "}
              Your work email, the brand you ask about, and optionally its
              sector and competitors. The form does not ask for your name. The
              report is about organisations; it is not run on individuals.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Purposes and legal basis.</strong>{" "}
              (a) Generating the report and emailing it to you, because you
              asked for it (Article 6(1)(b) GDPR). (b) Keeping a record of the
              request, to prevent abuse of a free service and to answer any
              question about it (Article 6(1)(f)). (c) Only for those who tick the
              separate, optional and unticked box on the form: sending
              occasional reports and product news from Sealmetrics, starting
              with a short series of follow-up emails about the report they
              requested (Article
              6(1)(a) GDPR and Article 21 of Spain&rsquo;s
              LSSI). From 29 to 30 September 2026 the form did not offer the
              box, and nobody who requested a report on those days was
              included. That consent can be withdrawn at any time through the
              unsubscribe link in any email or by writing to
              privacy@sealmetrics.com.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Recipients.</strong>
            </p>
            <ul className="space-y-1 pl-5 list-none">
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Cloudflare, Inc. runs the anti-bot check (Turnstile) and the
                relay that receives the form, and keeps the full report for 30
                days behind the private link in the email, so you can read it
                at sealmetrics.com. It receives the report itself &mdash; the
                brand, the models&rsquo; findings and the recommendations
                &mdash; never your email: the link carries a random key, and the
                report is deleted automatically when the 30 days are up.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Enroutia, the model routing platform that generates the report,
                receives the brand, sector and competitors, and a random
                reference in place of your email. It never receives your email:
                the link between that reference and your address stays in our
                own automation system, and is deleted as soon as the report is
                delivered, or after 72 hours at most.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                The AI models that answer the questions receive the brand,
                sector and competitors only, never your email. Six of them
                (GPT-6 Sol and GPT-6 Astra from OpenAI, Claude Sonnet 5 and
                Claude Opus 5.5 from Anthropic, Gemini 3.8 Flash from Google and
                Sonar from Perplexity) are served from the United States.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Resend, Inc. (USA) delivers the report and, to those who
                consented, the occasional emails, covered by Standard
                Contractual Clauses and its EU-US Data Privacy Framework
                certification.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                lemlist SAS (France), only for those who ticked the box, sends
                the follow-up emails about the report. It receives their email,
                their company domain and the brand and sector they asked
                about.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Formagrid Inc. (Airtable, USA), only for those who ticked the
                box, holds the list of people who asked for a report: their
                email, company domain, the brand, sector and competitors asked
                about, the language and the date. Covered by Standard
                Contractual Clauses.
              </li>
            </ul>
            <p className="mt-3">
              <strong className="text-text-primary">Sharing the report.</strong>{" "}
              The page of the full report lets whoever has its link send it to
              up to five work addresses at a time, and twenty per report. We
              send each address one email with the link, through Resend, on the
              legitimate interest of delivering what the sender asked for
              (Article 6(1)(f) GDPR). We keep no copy of those addresses: they
              are not added to any list, not passed to Enroutia, lemlist or
              Airtable, and not written to again. The optional name of the
              sender is printed in that email and kept nowhere else.
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">Retention.</strong> The
              request record is kept for up to 24 months, like any other form
              submission. The link between the report reference and your email
              is deleted on delivery, or after 72 hours at most. The full report
              behind the private link is deleted after 30 days. If you consented to occasional emails, your address stays
              on that list, and in the Airtable list, until you unsubscribe or
              withdraw consent.
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">Quick AI visibility check.</strong>{" "}
              The check at{" "}
              <a href="/what-ai-says/" className="underline">
                /what-ai-says
              </a>{" "}
              asks for no email and no name. It asks the same nineteen models
              what a brand is and what they would recommend to someone looking
              for what it sells, and gives a score from 0 to 100. It only
              processes what you type, a brand and what it sells, which
              describe an organisation, not a person. To prevent abuse of a
              free service that costs us every check, Cloudflare, Inc. runs an
              anti-bot check (Turnstile) that processes your IP address and
              technical data about your browser, and operates the relay that
              receives the check (legitimate interest, Art. 6(1)(f) GDPR).
              Sealmetrics does not keep that technical data. Enroutia receives
              the brand, what it sells and the language, never your IP address.
              The models receive only the brand and what it sells, and six of
              them are served from the United States. Each result is public at
              its own address and is deleted after 30 days. For the first seven
              days it is also shown to anyone who looks up that brand. If you
              represent a brand and want its result removed, write to
              privacy@sealmetrics.com.
            </p>
          </div>

          <div id="sector-studies">
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              10. Downloadable sector studies
            </h2>
            <p className="mb-3">
              On some pages we publish studies of what AI models say about a
              sector, such as 
              <a href="/es/ai-brand-monitoring/hoteles-mallorca/" className="underline">
                the one on Mallorca hotels
              </a> 
              (in Spanish). The full report of each study is requested with
              your email address, and we send it to you by email.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Data processed.</strong> 
              Your email address and the study you ask for. The form does not
              ask for your name. We note whether the address belongs to a free
              email provider, to tell apart the requests that come from
              companies.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Purposes and legal basis.</strong> 
              (a) Sending you the study, because you asked for it (Article
              6(1)(b) GDPR). (b) Keeping a record of the request, to prevent
              abuse of a free service and to answer any question about it
              (Article 6(1)(f)). (c) Sending you occasional studies and product
              news, only if you tick the separate, optional box on the form
              (Article 6(1)(a) GDPR and Article 21 of Spain&rsquo;s LSSI).
              Without that box we send you no commercial communications. Not
              ticking it does not affect the study, and you can withdraw that
              consent at any time through the unsubscribe link in any email or
              by writing to privacy@sealmetrics.com.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Recipients.</strong>
            </p>
            <ul className="space-y-1 pl-5 list-none">
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Cloudflare, Inc. runs the anti-bot check (Turnstile) and the relay that receives the form.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Resend, Inc. (USA) delivers the study and, if you consented, the occasional emails, covered by Standard Contractual Clauses and its EU-US Data Privacy Framework certification. Resend fetches the study PDF from sealmetrics.com; it contains no data about you.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                Neither Enroutia nor the AI models receive anything: the study is done before you ask for it.
              </li>
            </ul>
            <p className="mt-3">
              <strong className="text-text-primary">Retention.</strong> The
              request record is kept for up to 24 months, like any other form
              submission. If you consented to occasional emails, your address
              stays on that list until you unsubscribe or withdraw consent.
            </p>
          </div>

          <div id="google-user-data">
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              11. Looker Studio connector and Google user data
            </h2>
            <p className="mb-3">
              The Sealmetrics connector for Looker Studio is a Google Apps
              Script that lets Clients load their Sealmetrics analytics into
              their own Looker Studio reports. It requests a single Google
              permission,{" "}
              <span className="text-text-primary font-medium">
                script.external_request
              </span>
              , which it uses only to call the Sealmetrics API
              (my.sealmetrics.com).
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Data accessed.</strong>{" "}
              The connector does not read your Google Account data: not your
              name, email address, contacts, Drive, Sheets or any other Google
              service. It only handles what you enter in Looker Studio (your
              Sealmetrics API key, the site and the report type you select)
              and the date range and fields each chart requests.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">How it is used.</strong>{" "}
              That information is used exclusively to authenticate against the
              Sealmetrics API and return the analytics you asked for to your
              own report. It is not used for advertising, profiling or training
              AI/ML models, and it is never sold.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Sharing.</strong> It is sent
              only to the Sealmetrics API, operated by Sealmetrics S.L. in the
              EU. It is not shared with, transferred or disclosed to any third
              party.
            </p>
            <p className="mb-3">
              <strong className="text-text-primary">Protection.</strong>
            </p>
            <ul className="space-y-1 pl-5 list-none">
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                All requests travel encrypted over HTTPS (TLS).
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                API keys are stored on our side only as a SHA-256 hash, can be limited to read-only scopes and specific sites, and can be revoked at any time in Settings &gt; API Keys.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-text-tertiary shrink-0">&mdash;</span>
                The connector requests no Google permission other than script.external_request.
              </li>
            </ul>
            <p className="mt-3 mb-3">
              <strong className="text-text-primary">Retention and deletion.</strong>{" "}
              Sealmetrics stores no data from your Google Account. To keep
              reports fast, the connector caches API responses in Google&rsquo;s
              Apps Script cache for at most 15 minutes, after which they expire
              automatically. Your connector settings stay in your Looker Studio
              data source until you delete it. You can remove the
              connector&rsquo;s access at any time at{" "}
              <a href="https://myaccount.google.com/permissions" className="underline">
                myaccount.google.com/permissions
              </a>{" "}
              and revoke the API key in Sealmetrics.
            </p>
            <p>
              <strong className="text-text-primary">Limited Use.</strong>{" "}
              Sealmetrics&rsquo; use and transfer to any other app of information
              received from Google APIs will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className="underline"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[1.3rem] font-medium text-text-primary mb-3">
              12. Contact
            </h2>
            <p>
              For privacy-related questions or to exercise your rights, contact
              us at{" "}
              <span className="text-text-primary font-medium">
                privacy@sealmetrics.com
              </span>
              .
            </p>
            <p className="mt-3">
              Data controller: Sealmetrics S.L. (VAT ESB70933239), Carrer de
              Tirso de Molina 36, 08940 Cornell&agrave; de Llobregat,
              Barcelona, Spain. We are not required to appoint a Data
              Protection Officer; privacy matters are handled at the contact
              above. You may also lodge a complaint with the Spanish Data
              Protection Agency (www.aepd.es).
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-warm-100 flex flex-wrap gap-6 text-[0.85rem]">
            <Link href="/terms" className="text-text-secondary no-underline hover:text-text-primary transition-colors">Terms of Service</Link>
            <Link href="/security" className="text-text-secondary no-underline hover:text-text-primary transition-colors">Security Architecture</Link>
          </div>
        </div>
      </div>
    </section>
    </V5Page>
  );
}
