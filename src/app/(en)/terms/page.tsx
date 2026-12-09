import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo/og";
import { V5Page } from "@/components/v5";

export const metadata: Metadata = {
  title: "Terms of Service — Sealmetrics",
  description: "Sealmetrics Terms of Service (v2.2): plans, billing, acceptable use, data ownership, liability and termination.",
  openGraph: {
    title: "Terms of Service — Sealmetrics",
    description:
      "Conditions for using the Sealmetrics web analytics platform: plans, billing, acceptable use, data ownership, liability and termination.",
    type: "website",
    images: [ogImage("/terms/")],
    url: "https://sealmetrics.com/terms/",
    siteName: "Sealmetrics",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@sealmetrics",
    title: "Terms of Service — Sealmetrics",
    description: "Conditions for using the Sealmetrics web analytics platform: plans, billing, acceptable use, data ownership, liability and termination.",
    images: [ogImage("/terms/")],
  },
  alternates: {
    canonical: "https://sealmetrics.com/terms/",
    languages: { es: "https://sealmetrics.com/es/terms/" },
  },
};

function H({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-serif text-[1.3rem] font-medium text-text-primary mb-3 mt-10 scroll-mt-28">
      {children}
    </h2>
  );
}
function H3({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="text-[1.02rem] font-semibold text-text-primary mt-6 mb-2 scroll-mt-28">
      {children}
    </h3>
  );
}
function H4({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h4 id={id} className="text-[0.98rem] font-semibold text-text-primary mt-5 mb-2 scroll-mt-28">
      {children}
    </h4>
  );
}

export default function TermsPage() {
  return (
    <V5Page>
      <Breadcrumbs items={[{ label: "Terms of Service" }]} />
      <JsonLd
        data={breadcrumbSchema([{ name: "Terms of Service", url: "/terms" }])}
      />
      <section className="pt-12 pb-28 bg-white">
        <div className="max-w-[800px] mx-auto px-5 sm:px-8">
          <span className="inline-block text-[0.75rem] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-6">
            Legal
          </span>
          <h1 className="headline-hero mb-4">Terms of Service</h1>
          <p className="text-[0.9rem] text-text-tertiary mb-10">
            Version 2.2 · Last updated: December 4, 2026 · In force for new
            sign-ups from publication; for existing Clients, 30 days after
            notice by email (Section 17.1) ·{" "}
            <a href="/es/terms/" className="underline">
              Versión en español
            </a>{" "}
            (the Spanish version is authoritative; this English version is
            provided for convenience)
          </p>

          <div className="space-y-4 text-[0.95rem] leading-[1.75] text-text-secondary">
            <p className="border-l-2 border-warm-100 pl-4 italic">The Spanish version of this document is the authoritative text; this English version is provided for convenience.</p>
            <hr className="my-8 border-warm-100" />
            <H id="table-of-contents">Table of Contents</H>
            <ol className="list-decimal pl-5 space-y-2"><li><a href="#1-introduction-and-acceptance" className="underline">Introduction and Acceptance</a></li><li><a href="#2-definitions" className="underline">Definitions</a></li><li><a href="#3-description-of-the-service" className="underline">Description of the Service</a></li><li><a href="#4-registration-and-accounts" className="underline">Registration and Accounts</a></li><li><a href="#5-plans-and-pricing" className="underline">Plans and Pricing</a></li><li><a href="#6-billing-and-payments" className="underline">Billing and Payments</a></li><li><a href="#7-use-of-the-service" className="underline">Use of the Service</a></li><li><a href="#8-acceptable-use" className="underline">Acceptable Use</a></li><li><a href="#9-intellectual-property" className="underline">Intellectual Property</a></li><li><a href="#10-data-and-privacy" className="underline">Data and Privacy</a></li><li><a href="#11-confidentiality" className="underline">Confidentiality</a></li><li><a href="#12-availability-and-support" className="underline">Availability and Support</a></li><li><a href="#13-warranties-and-disclaimers" className="underline">Warranties and Disclaimers</a></li><li><a href="#14-limitation-of-liability" className="underline">Limitation of Liability</a></li><li><a href="#15-indemnification" className="underline">Indemnification</a></li><li><a href="#16-term-and-termination" className="underline">Term and Termination</a></li><li><a href="#17-modifications" className="underline">Modifications</a></li><li><a href="#18-general-provisions" className="underline">General Provisions</a></li><li><a href="#19-governing-law-and-jurisdiction" className="underline">Governing Law and Jurisdiction</a></li><li><a href="#20-contact" className="underline">Contact</a></li></ol>
            <hr className="my-8 border-warm-100" />
            <H id="1-introduction-and-acceptance">1. Introduction and Acceptance</H>
            <H3 id="11-parties">1.1 Parties</H3>
            <p>These Terms of Service (hereinafter, the &quot;Terms&quot;) constitute a legally binding agreement between:</p>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">You</strong> (the &quot;Client&quot;, &quot;User&quot; or &quot;You&quot;), and</li><li><strong className="text-text-primary">Sealmetrics S.L.</strong>, with registered office at Carrer de Tirso de Molina 36, 08940 Cornellà de Llobregat, Barcelona, Spain, CIF ESB70933239 (hereinafter, &quot;Sealmetrics&quot;, &quot;We&quot; or &quot;the Company&quot;)</li></ul>
            <H3 id="12-acceptance">1.2 Acceptance</H3>
            <p>By accessing, registering for or using the Sealmetrics services, you agree to be bound by these Terms, our <a href="/privacy/" className="underline">Privacy Policy</a> and the <a href="/dpa/" className="underline">Data Processing Agreement</a>.</p>
            <p><strong className="text-text-primary">If you do not agree to these Terms, do not use the Service.</strong></p>
            <H3 id="13-legal-capacity">1.3 Legal Capacity</H3>
            <p>By accepting these Terms, you represent that:</p>
            <ul className="list-disc pl-5 space-y-2"><li>You have the legal capacity to enter into binding contracts</li><li>You are at least 18 years of age</li><li>If you act on behalf of a company, you have the authority to bind that company</li><li>You will comply with all applicable laws in your use of the Service</li></ul>
            <H3 id="14-contract-documents">1.4 Contract Documents</H3>
            <p>The entire agreement between the parties consists of:</p>
            <ol className="list-decimal pl-5 space-y-2"><li>These Terms of Service</li><li>The Privacy Policy</li><li>The Data Processing Agreement (DPA)</li><li>The specific terms of the contracted Plan</li><li>Any additional agreement signed between the parties</li></ol>
            <p>In the event of conflict, the order indicated above shall prevail, with one exception: in matters of data protection, the DPA always prevails. A subsequently signed agreement may expressly modify the preceding documents.</p>
            <hr className="my-8 border-warm-100" />
            <H id="2-definitions">2. Definitions</H>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Term</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Definition</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Service</strong></td><td className="px-3 py-2 align-top">The Sealmetrics web analytics platform, including the software, APIs, dashboard, documentation and associated functionalities</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Client</strong></td><td className="px-3 py-2 align-top">The natural or legal person who contracts the Service</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">User</strong></td><td className="px-3 py-2 align-top">Any person authorized by the Client to access the Service</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Account</strong></td><td className="px-3 py-2 align-top">The Client&rsquo;s registration on the platform enabling access to the Service</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Client Website</strong></td><td className="px-3 py-2 align-top">The Client&rsquo;s website(s) on which the tracking code is installed</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Analytics Data</strong></td><td className="px-3 py-2 align-top">The browsing data collected by the Service on the Client Website</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Visitor</strong></td><td className="px-3 py-2 align-top">A person browsing the Client Website</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Tracking Code</strong></td><td className="px-3 py-2 align-top">The JavaScript code snippet installed on the Client Website</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Dashboard</strong></td><td className="px-3 py-2 align-top">The web interface where the Client views their analytics data</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">API</strong></td><td className="px-3 py-2 align-top">The programming interface allowing programmatic access to the data</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Plan</strong></td><td className="px-3 py-2 align-top">The contracted service tier (Free, Pro, Business, Enterprise)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Billing Period</strong></td><td className="px-3 py-2 align-top">The billing cycle (monthly or annual)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">LENS</strong></td><td className="px-3 py-2 align-top">The artificial intelligence-based insights engine</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Client Content</strong></td><td className="px-3 py-2 align-top">Any data, information or material provided by the Client</td></tr></tbody></table></div>
            <hr className="my-8 border-warm-100" />
            <H id="3-description-of-the-service">3. Description of the Service</H>
            <H3 id="31-main-functionalities">3.1 Main Functionalities</H3>
            <p>Sealmetrics provides a web analytics platform that includes:</p>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Visitor tracking</strong>: Collection of browsing data via JavaScript code</li><li><strong className="text-text-primary">Analytics dashboard</strong>: Visualization of metrics, charts and reports</li><li><strong className="text-text-primary">Conversion tracking</strong>: Recording of configurable events and conversions</li><li><strong className="text-text-primary">Traffic source analysis</strong>: Identification of the origin of visitors</li><li><strong className="text-text-primary">LENS (AI Insights)</strong>: Automatic generation of insights and recommendations</li><li><strong className="text-text-primary">Conversational chat</strong>: Assistant for querying data in natural language</li><li><strong className="text-text-primary">API access</strong>: Programmatic integration with the data</li><li><strong className="text-text-primary">Data export</strong>: Download of reports in various formats</li></ul>
            <H3 id="32-functionalities-by-plan">3.2 Functionalities by Plan</H3>
            <p>The available functionalities vary depending on the contracted Plan. Up-to-date details are available at <a href="/pricing/" className="underline">sealmetrics.com/pricing</a>.</p>
            <H3 id="33-modifications-to-the-service">3.3 Modifications to the Service</H3>
            <p>Sealmetrics reserves the right to:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Add new functionalities at no additional cost</li><li>Modify existing functionalities with prior notice</li><li>Discontinue functionalities with at least reasonable notice</li><li>Perform scheduled maintenance with prior notice</li></ul>
            <p>We will notify significant changes by email and/or in the Dashboard.</p>
            <hr className="my-8 border-warm-100" />
            <H id="4-registration-and-accounts">4. Registration and Accounts</H>
            <H3 id="41-account-creation">4.1 Account Creation</H3>
            <p>To use the Service, you must create an Account by providing:</p>
            <ul className="list-disc pl-5 space-y-2"><li>A valid email address</li><li>First and last name or company name</li><li>A secure password</li><li>Billing information (for paid plans)</li></ul>
            <H3 id="42-accuracy-of-information">4.2 Accuracy of Information</H3>
            <p>You agree to:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Provide truthful, current and complete information</li><li>Keep your account information up to date</li><li>Not impersonate any other person or entity</li></ul>
            <H3 id="43-account-security">4.3 Account Security</H3>
            <p>You are responsible for:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Maintaining the confidentiality of your credentials</li><li>All activities carried out under your Account</li><li>Immediately notifying any unauthorized use</li></ul>
            <p>Sealmetrics shall not be liable for losses arising from unauthorized use of your Account if you have not adequately protected your credentials.</p>
            <H3 id="44-multiple-users">4.4 Multiple Users</H3>
            <p>Depending on your Plan, you may invite other Users to your Account:</p>
            <ul className="list-disc pl-5 space-y-2"><li>The Client is responsible for the actions of all their Users</li><li>You must assign appropriate roles and permissions</li><li>You must revoke access when a User should no longer have it</li></ul>
            <H3 id="45-one-account-per-entity">4.5 One Account per Entity</H3>
            <p>Each Client must have a single Account. Creating multiple accounts to circumvent Plan limits, or for any other reason, is not permitted.</p>
            <hr className="my-8 border-warm-100" />
            <H id="5-plans-and-pricing">5. Plans and Pricing</H>
            <H3 id="51-available-plans">5.1 Available Plans</H3>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Plan</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Description</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Agentic</strong> (free)</td><td className="px-3 py-2 align-top">Self-serve with a total human-events cap; full dashboard, pixels and MCP</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Growth</strong></td><td className="px-3 py-2 align-top">Monthly/annual subscription with a monthly human-events cap; MCP, BigQuery, full API and LENS with your own key (BYOK)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Scale</strong></td><td className="px-3 py-2 align-top">Monthly/annual subscription with a higher events cap; includes managed private AI (Seal AI) with tokens included, webhooks and priority support</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Enterprise</strong></td><td className="px-3 py-2 align-top">Custom annual plan: unlimited human events, exclusive private AI, isolated processing and a dedicated account manager</td></tr></tbody></table></div>
            <p>Available add-on: <strong className="text-text-primary">Private AI</strong> (Seal AI token packs) for plans that do not include it.</p>
            <p>Up-to-date details of each Plan are available at <a href="/pricing/" className="underline">sealmetrics.com/pricing</a>.</p>
            <H3 id="52-usage-limits">5.2 Usage Limits</H3>
            <p>Each Plan has limits on:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Monthly or total human events (depending on the Plan)</li><li>Access to features (Seal AI/LENS, API, BigQuery, webhooks, etc.)</li></ul>
            <p>Data retention is fixed and identical across all Plans (see the Retention Policy and Annex 1 of the DPA).</p>
            <p>If you exceed your Plan&rsquo;s limits:</p>
            <ul className="list-disc pl-5 space-y-2"><li>We will notify you of the overage</li><li>You may upgrade to a higher Plan</li><li>Continued overage may result in restrictions of the Service</li></ul>
            <H3 id="53-plan-changes">5.3 Plan Changes</H3>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Upgrade</strong>: Effective immediately. Cost is prorated.</li><li><strong className="text-text-primary">Downgrade</strong>: Effective at the start of the next billing period.</li><li><strong className="text-text-primary">Cancellation</strong>: See Section 16 (Termination).</li></ul>
            <H3 id="54-pricing">5.4 Pricing</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Prices are published on our website and may vary by Plan</li><li>Prices do not include applicable taxes (VAT, etc.)</li><li>We reserve the right to modify prices with reasonable notice</li><li>Price changes do not affect the period already paid for</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="6-billing-and-payments">6. Billing and Payments</H>
            <H3 id="61-billing-period">6.1 Billing Period</H3>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Monthly</strong>: Billing on the same day of each month</li><li><strong className="text-text-primary">Annual</strong>: Billing once per year (with applicable discount)</li></ul>
            <H3 id="62-payment-methods">6.2 Payment Methods</H3>
            <p>We accept:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Credit/debit card (Visa, Mastercard, American Express)</li><li>SEPA direct debit (annual plans, Enterprise)</li><li>Bank transfer (Enterprise, subject to prior approval)</li></ul>
            <H3 id="63-automatic-billing">6.3 Automatic Billing</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Payments are automatically charged to the registered payment method</li><li>You will receive an invoice by email after each charge</li><li>Invoices are available in the Dashboard</li></ul>
            <H3 id="64-non-payment">6.4 Non-Payment</H3>
            <p>In the event of non-payment:</p>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Day</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Action</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">0</td><td className="px-3 py-2 align-top">Failed payment attempt, email notification</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">3</td><td className="px-3 py-2 align-top">Second payment attempt, reminder</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">7</td><td className="px-3 py-2 align-top">Third payment attempt, suspension warning</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">14</td><td className="px-3 py-2 align-top">Suspension of the Service (read-only access)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">30</td><td className="px-3 py-2 align-top">Termination of the Account and deletion of data</td></tr></tbody></table></div>
            <H3 id="65-billing-disputes">6.5 Billing Disputes</H3>
            <p>If you believe a charge is incorrect:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Contact billing@sealmetrics.com within 30 days</li><li>Provide details of the disputed charge</li><li>We will investigate and respond within 10 business days</li><li>If warranted, we will issue credit against future fees</li></ul>
            <H3 id="66-refunds">6.6 Refunds</H3>
            <ul className="list-disc pl-5 space-y-2"><li>No refunds are offered: amounts paid are non-refundable</li><li><strong className="text-text-primary">Billing errors</strong>: incorrect charges are compensated by way of credit against subsequent Service fees</li></ul>
            <H3 id="67-taxes">6.7 Taxes</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Prices do not include VAT or other taxes</li><li>VAT will be applied according to the Client&rsquo;s location</li><li>Clients with a valid intra-Community VAT number may request exemption</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="7-use-of-the-service">7. Use of the Service</H>
            <H3 id="71-license-of-use">7.1 License of Use</H3>
            <p>Sealmetrics grants you a limited, non-exclusive, non-transferable and revocable license to:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Access and use the Service in accordance with these Terms</li><li>Install the Tracking Code on your Websites</li><li>View and export your Analytics Data</li><li>Use the API in accordance with the documentation</li></ul>
            <H3 id="72-restrictions">7.2 Restrictions</H3>
            <p>You may NOT:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Sublicense, sell or transfer access to the Service</li><li>Modify, decompile or reverse engineer the software</li><li>Use the Service for unlawful purposes</li><li>Interfere with the operation of the Service</li><li>Access other Clients&rsquo; data</li><li>Circumvent security measures or Plan limits</li><li>Use the Service to compete directly with Sealmetrics</li></ul>
            <H3 id="73-installation-of-the-tracking-code">7.3 Installation of the Tracking Code</H3>
            <ul className="list-disc pl-5 space-y-2"><li>You are responsible for correctly installing the Tracking Code</li><li>You must have the legal right to install code on the Website</li><li>You must inform Visitors in the Website&rsquo;s privacy policy, in accordance with Section 10.3 and clause 5.1 of the DPA</li><li>The Code must be installed in accordance with our documentation</li></ul>
            <H3 id="74-use-of-the-api">7.4 Use of the API</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Use of the API is subject to rate limits depending on your Plan</li><li>You must protect your API credentials</li><li>You may not use the API to create a competing service</li><li>We reserve the right to modify the API with prior notice</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="8-acceptable-use">8. Acceptable Use</H>
            <H3 id="81-client-obligations">8.1 Client Obligations</H3>
            <p>You agree to:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Comply with all applicable laws, including the GDPR and ePrivacy</li><li>Obtain Visitors&rsquo; consent where the law applicable to the Website requires it</li><li>Maintain a privacy policy that faithfully describes the processing carried out by the Service, without describing the data processed as &quot;anonymous&quot; (Section 10.3 and clause 5.1 of the DPA)</li><li>Not collect special-category data (health, ethnic origin, etc.) without a legal basis</li><li>Not use the Service to track minors in an identifiable manner</li><li>Maintain the security of your Account and credentials</li></ul>
            <H3 id="82-prohibitions">8.2 Prohibitions</H3>
            <p>It is prohibited to use the Service for:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Unlawful or fraudulent activities</li><li>Infringing third-party rights (privacy, intellectual property)</li><li>Distributing malware, spam or malicious content</li><li>Attacking the infrastructure (DDoS, etc.)</li><li>Collecting data without consent where required</li><li>Sending personal data through properties, URL parameters or campaign names (clause 5.2 of the DPA) and, under no circumstances, special categories of data</li><li>Any activity that may harm Sealmetrics or third parties</li></ul>
            <H3 id="83-prohibited-websites">8.3 Prohibited Websites</H3>
            <p>You may not use the Service on websites that:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Promote unlawful activities</li><li>Contain child abuse material</li><li>Distribute malware</li><li>Promote hatred, violence or discrimination</li><li>Systematically infringe intellectual property rights</li></ul>
            <H3 id="84-consequences-of-non-compliance">8.4 Consequences of Non-Compliance</H3>
            <p>In the event of a breach of acceptable use, we may:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Suspend access temporarily or permanently</li><li>Delete the Account without refund</li><li>Take legal action where appropriate</li><li>Report to the authorities where required by law</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="9-intellectual-property">9. Intellectual Property</H>
            <H3 id="91-sealmetrics-ownership">9.1 Sealmetrics Ownership</H3>
            <p>Sealmetrics owns all rights in:</p>
            <ul className="list-disc pl-5 space-y-2"><li>The software, code and technology of the Service</li><li>The trademarks, logos and trade names</li><li>The documentation and marketing materials</li><li>The algorithms and technical innovations</li><li>The design and interface of the Dashboard</li></ul>
            <H3 id="92-limited-license">9.2 Limited License</H3>
            <p>These Terms do not grant you ownership of the Service, only a limited license of use as described.</p>
            <H3 id="93-client-ownership">9.3 Client Ownership</H3>
            <p>The Client retains all rights in:</p>
            <ul className="list-disc pl-5 space-y-2"><li>The Content of their Website</li><li>Their business data</li><li>Their custom configurations</li></ul>
            <H3 id="94-analytics-data">9.4 Analytics Data</H3>
            <ul className="list-disc pl-5 space-y-2"><li>The Analytics Data collected is the property of the Client</li><li>Sealmetrics acts as Processor</li><li>We do not use your data for our own purposes: no model training, no cross-client benchmarking, no disclosure (clause 3.1 of the DPA)</li></ul>
            <H3 id="95-feedback">9.5 Feedback</H3>
            <p>If you provide us with suggestions, ideas or feedback about the Service:</p>
            <ul className="list-disc pl-5 space-y-2"><li>You grant us a free and irrevocable license to use them</li><li>We may implement them without any obligation of compensation</li><li>You are not obliged to provide feedback</li></ul>
            <H3 id="96-trademarks">9.6 Trademarks</H3>
            <ul className="list-disc pl-5 space-y-2"><li>You may not use Sealmetrics trademarks without authorization</li><li>You may state that you use Sealmetrics as a client</li><li>You may not imply sponsorship or affiliation without an agreement</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="10-data-and-privacy">10. Data and Privacy</H>
            <H3 id="101-privacy-policy">10.1 Privacy Policy</H3>
            <p>The processing of personal data is governed by our <a href="/privacy/" className="underline">Privacy Policy</a>, which forms part of these Terms.</p>
            <H3 id="102-data-processing-agreement-dpa">10.2 Data Processing Agreement (DPA)</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Sealmetrics acts as Processor of the Analytics Data</li><li>The Client acts as Controller</li><li>The <a href="/dpa/" className="underline">DPA</a> sets out the obligations of each party</li><li>The DPA forms an integral part of these Terms</li></ul>
            <H3 id="103-client-obligations">10.3 Client Obligations</H3>
            <p>As Controller, the Client must:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Have a legal basis for the processing of Visitor data</li><li><strong className="text-text-primary">Inform Visitors</strong> in the privacy policy of each Website in accordance with clause 5.1 of the DPA:<ul className="list-disc pl-5 mt-2 space-y-2"><li>using as a basis the model notice that Sealmetrics publishes at <a href="/privacy-template/" className="underline">https://sealmetrics.com/privacy-template</a>;</li><li>including the blocks for the features it has enabled;</li><li>without describing the data as &quot;anonymous&quot;</li></ul></li><li><strong className="text-text-primary">Keep that information up to date</strong>: update it within 30 days when Sealmetrics notifies it of a change to the processing, and before enabling a feature that requires additional information</li><li><strong className="text-text-primary">Confirm to Sealmetrics</strong> that it has made those updates, by replying to the notice email (or, when available, in the dashboard). The confirmation is a statement by the Client and is recorded (user, date and version of the notice). Failure to confirm does not release the Client from its obligation</li><li>Obtain Visitors&rsquo; consent where the applicable law requires it</li><li>Respond to Visitors&rsquo; data subject rights requests</li><li>Notify us of any instructions regarding the data</li></ul>
            <H3 id="104-use-of-artificial-intelligence-lens">10.4 Use of Artificial Intelligence (LENS)</H3>
            <ul className="list-disc pl-5 space-y-2"><li>The default AI provider is &quot;Seal AI&quot;, operated entirely within the European Union (inference at Scaleway, Paris, with no content retention and no training on Client data)</li><li>It works on the analytics reports (aggregated figures and breakdowns, including the values of the conversion properties configured by the Client), not on visitor profiles</li><li>The chat conversation history is kept in the Client&rsquo;s Account; the application of a maximum retention period is being implemented</li><li>If the Client connects their own key from an external provider (BYOK), that provider acts by direct designation of the Client (clause 6.1 of the DPA)</li><li>Further information in the Privacy Policy and the DPA</li></ul>
            <H3 id="105-sub-processors">10.5 Sub-processors</H3>
            <ul className="list-disc pl-5 space-y-2"><li>We use sub-processors to provide the Service</li><li>The up-to-date list is published at <a href="/dpa/" className="underline">sealmetrics.com/dpa</a></li><li>We give notice of changes with reasonable advance notice enabling the exercise of the right to object (clause 4.3 of the DPA)</li></ul>
            <H3 id="106-international-transfers">10.6 International Transfers</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Visitor data is processed exclusively within the European Union</li><li>The only transfers (account users&rsquo; emails) are protected by SCCs/DPF</li><li>More details in clause 7 of the DPA</li></ul>
            <H3 id="107-security">10.7 Security</H3>
            <p>We implement technical and organizational security measures, including:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Encryption in transit (TLS 1.2+) and encryption of application secrets at rest</li><li>Role-based access control</li><li>Security monitoring and logging</li><li>Regular backups</li></ul>
            <p>The detail and status of each measure are set out in Annex 2 of the DPA. Sealmetrics does not currently hold third-party certifications (such as ISO 27001 or SOC 2).</p>
            <H3 id="108-security-breaches">10.8 Security Breaches</H3>
            <p>In the event of a security breach:</p>
            <ul className="list-disc pl-5 space-y-2"><li>We will notify you without undue delay</li><li>We will provide information to enable you to comply with your GDPR obligations</li><li>We will cooperate in the management of the incident</li></ul>
            <H3 id="109-changes-to-the-processing-and-model-privacy-notice">10.9 Changes to the Processing and Model Privacy Notice</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Sealmetrics keeps published at <a href="/privacy-template/" className="underline">https://sealmetrics.com/privacy-template</a> (and, when available, in the dashboard) a model notice for Visitors, versioned and adapted to each site&rsquo;s configuration, and is responsible for its technical accuracy (clause 3.6 of the DPA)</li><li>We will notify you by email of any change to the processing that affects that information, at least 30 days in advance, unless the change reduces the processing or responds to legal or security reasons</li><li>The legal adaptation of the notice to your case and its publication are the Client&rsquo;s responsibility</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="11-confidentiality">11. Confidentiality</H>
            <H3 id="111-confidential-information">11.1 Confidential Information</H3>
            <p>Each party undertakes to keep confidential:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Technical, commercial or financial information of the other party</li><li>Specific terms of Enterprise agreements</li><li>Any information marked as confidential</li><li>The Client&rsquo;s Analytics Data</li></ul>
            <H3 id="112-exceptions">11.2 Exceptions</H3>
            <p>Information shall not be considered confidential where it:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Is in the public domain (without breach)</li><li>Was already known to the receiving party</li><li>Is lawfully received from a third party</li><li>Is independently developed</li><li>Must be disclosed under a legal obligation</li></ul>
            <H3 id="113-duration">11.3 Duration</H3>
            <p>The confidentiality obligations remain in force for the duration of the contractual relationship and for <strong className="text-text-primary">3 years</strong> after its termination.</p>
            <hr className="my-8 border-warm-100" />
            <H id="12-availability-and-support">12. Availability and Support</H>
            <H3 id="121-availability-of-the-service">12.1 Availability of the Service</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Availability target: <strong className="text-text-primary">99.9%</strong> (excluding scheduled maintenance)</li><li>Scheduled maintenance is notified with reasonable notice</li><li>Emergency maintenance may be performed without prior notice</li></ul>
            {/* DRAFT legal text, pending Rafa and lawyer review. */}
            <p><strong className="text-text-primary">Real-time data (all plans).</strong> Sealmetrics guarantees that, on every plan, the Service processes data in real time: events accepted by the measurement plane are processed continuously, without waiting for a daily close, and are made available in reports, the API and the MCP server. Real-time processing is on by default. New events normally appear in reports within 2 minutes; this is a typical figure, not a contractual deadline. Reports are always aggregated: the Service does not provide a live view of individual visitors. This guarantee does not apply during the maintenance described above or in the cases of Section 18.6 (Force Majeure). It does not give rise to service credits: service credits exist only under the Service SLA for the Scale and Enterprise plans (Section 12.2 and §2a of that document). Section 14 applies.</p>
            <H3 id="122-sla-service-level-agreement">12.2 SLA (Service Level Agreement)</H3>
            <p>For the <strong className="text-text-primary">Scale and Enterprise</strong> plans, the Sealmetrics Service Level Agreement (the &quot;Service SLA&quot; document) applies, which establishes:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Availability commitments differentiated by service plane (measurement ingestion and dashboard/API)</li><li>Service credits for non-compliance (sole remedy, consistent with clause 8.3 of the DPA and Section 14 of these Terms)</li><li>Support response times by severity</li></ul>
            <p>For the Agentic and Growth plans, the availability figure in Section 12.1 is an operational target with no contractual credit commitment.</p>
            <H3 id="123-technical-support">12.3 Technical Support</H3>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Plan</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Channel</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Agentic</td><td className="px-3 py-2 align-top">Documentation (self-serve)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Growth</td><td className="px-3 py-2 align-top">Email</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Scale</td><td className="px-3 py-2 align-top">Email, priority support</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Enterprise</td><td className="px-3 py-2 align-top">Email, dedicated account manager</td></tr></tbody></table></div>
            <H3 id="124-support-exclusions">12.4 Support Exclusions</H3>
            <p>Support does not include:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Custom development</li><li>Integration with Client systems</li><li>On-site training (unless agreed)</li><li>Issues caused by incorrect use</li><li>Issues on the Client Website</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="13-warranties-and-disclaimers">13. Warranties and Disclaimers</H>
            <H3 id="131-sealmetrics-warranties">13.1 Sealmetrics Warranties</H3>
            <p>Sealmetrics warrants that:</p>
            <ul className="list-disc pl-5 space-y-2"><li>The Service will operate substantially in accordance with the documentation</li><li>We implement reasonable security measures</li><li>We comply with applicable laws in the provision of the Service</li><li>We have the right to grant the license of the Service</li></ul>
            <H3 id="132-disclaimer-of-warranties">13.2 Disclaimer of Warranties</H3>
            <p>EXCEPT AS EXPRESSLY STATED, THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot;.</p>
            <p>Sealmetrics does NOT warrant that:</p>
            <ul className="list-disc pl-5 space-y-2"><li>The Service will be uninterrupted or error-free</li><li>The results obtained will be accurate or complete</li><li>The Service will meet all of your specific requirements</li><li>All errors will be corrected</li></ul>
            <H3 id="133-exclusion-of-implied-warranties">13.3 Exclusion of Implied Warranties</H3>
            <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE EXCLUDE ALL IMPLIED WARRANTIES, INCLUDING:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Merchantability</li><li>Fitness for a particular purpose</li><li>Non-infringement</li><li>Accuracy of the data</li></ul>
            <H3 id="134-use-of-ai">13.4 Use of AI</H3>
            <p>Insights generated by LENS (AI) are indicative only:</p>
            <ul className="list-disc pl-5 space-y-2"><li>They do not replace professional judgment</li><li>They may contain inaccuracies</li><li>They should be verified before making important decisions</li><li>Sealmetrics does not warrant the accuracy of AI insights</li></ul>
            <hr className="my-8 border-warm-100" />
            <H id="14-limitation-of-liability">14. Limitation of Liability</H>
            <H3 id="141-exclusion-of-indirect-damages">14.1 Exclusion of Indirect Damages</H3>
            <p>IN NO EVENT SHALL SEALMETRICS BE LIABLE FOR:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Loss of profits or revenue</li><li>Loss of data (beyond restoration from backup)</li><li>Loss of business or goodwill</li><li>Indirect, incidental, special or consequential damages</li><li>Costs of procuring substitute services</li></ul>
            <p>EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.</p>
            <H3 id="142-liability-cap">14.2 Liability Cap</H3>
            <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE CLIENT&rsquo;S SOLE REMEDY AGAINST SEALMETRICS SHALL CONSIST OF CREDITS AGAINST, OR WAIVER OF, FUTURE SERVICE FEES, UP TO AN AGGREGATE MAXIMUM EQUAL TO THE FEES FOR THE 12 MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY. IN NO EVENT SHALL THERE BE ANY REFUND OF AMOUNTS ALREADY PAID OR ANY MONETARY PAYMENT WHATSOEVER. This regime coincides with clause 8 of the DPA.</p>
            <H3 id="143-exceptions">14.3 Exceptions</H3>
            <p>The above limitations do NOT apply to:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Willful misconduct or gross negligence (Art. 1102 of the Spanish Civil Code)</li><li>Death or personal injury caused by negligence</li><li>Any liability that cannot be excluded or limited by law</li></ul>
            <H3 id="144-basis-of-the-bargain">14.4 Basis of the Bargain</H3>
            <p>The limitations of liability are an essential element of the agreement and reflect the allocation of risk between the parties. The prices of the Service have been set taking these limitations into account.</p>
            <hr className="my-8 border-warm-100" />
            <H id="15-indemnification">15. Indemnification</H>
            <H3 id="151-indemnification-by-the-client">15.1 Indemnification by the Client</H3>
            <p>The Client agrees to indemnify and hold Sealmetrics harmless from any claim, damage, loss, liability and expense (including legal fees) arising from:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Breach of these Terms by the Client</li><li>Use of the Service by the Client or their Users</li><li>Violation of third-party rights</li><li>Breach of data protection laws by the Client</li><li>Content of the Client Website</li></ul>
            <H3 id="152-no-indemnification-by-sealmetrics">15.2 No Indemnification by Sealmetrics</H3>
            <p>Sealmetrics assumes no indemnification obligations towards the Client other than those mandatorily imposed by law (clause 14.3). If the Service becomes the subject of a third-party intellectual property claim, Sealmetrics may, at its option: obtain a license to continue providing it, modify it so that it is non-infringing, replace it with a functionally equivalent service, or terminate it with waiver of future fees not enjoyed. These are the Client&rsquo;s sole remedies in such a case.</p>
            <hr className="my-8 border-warm-100" />
            <H id="16-term-and-termination">16. Term and Termination</H>
            <H3 id="161-term">16.1 Term</H3>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Agentic Plan</strong>: Indefinite until terminated by either party</li><li><strong className="text-text-primary">Paid plans</strong>: For the contracted period (monthly/annual), automatically renewable</li></ul>
            <H3 id="162-automatic-renewal">16.2 Automatic Renewal</H3>
            <p>Paid plans renew automatically for equal periods unless:</p>
            <ul className="list-disc pl-5 space-y-2"><li>The Client cancels before the end of the period</li><li>Sealmetrics gives notice of non-renewal 30 days in advance</li></ul>
            <H3 id="163-cancellation-by-the-client">16.3 Cancellation by the Client</H3>
            <ul className="list-disc pl-5 space-y-2"><li><strong className="text-text-primary">Monthly plan</strong>: You may cancel at any time. Effective at the end of the current month.</li><li><strong className="text-text-primary">Annual plan</strong>: You may cancel at any time. Effective at the end of the current year. There is no refund of remaining months.</li></ul>
            <p>To cancel: Settings &gt; Subscription &gt; Cancel, or email billing@sealmetrics.com</p>
            <H3 id="164-termination-by-sealmetrics">16.4 Termination by Sealmetrics</H3>
            <p>We may terminate or suspend your account:</p>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Reason</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Notice</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Effect</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Uncured material breach</td><td className="px-3 py-2 align-top">15 days to cure</td><td className="px-3 py-2 align-top">Termination</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Prohibited use</td><td className="px-3 py-2 align-top">Immediate</td><td className="px-3 py-2 align-top">Suspension/Termination</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Non-payment (30+ days)</td><td className="px-3 py-2 align-top">Per Section 6.4</td><td className="px-3 py-2 align-top">Termination</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Unlawful activity</td><td className="px-3 py-2 align-top">Immediate</td><td className="px-3 py-2 align-top">Termination</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Discontinuation of the Service</td><td className="px-3 py-2 align-top">90 days</td><td className="px-3 py-2 align-top">Termination</td></tr></tbody></table></div>
            <H3 id="165-effects-of-termination">16.5 Effects of Termination</H3>
            <p>Upon termination:</p>
            <ol className="list-decimal pl-5 space-y-2"><li><strong className="text-text-primary">Access</strong>: Revoked immediately (or at the end of the paid period)</li><li><strong className="text-text-primary">Data</strong>: Available for export for 30 days</li><li><strong className="text-text-primary">Deletion</strong>: Data deleted after 30-60 days (see Retention Policy)</li><li><strong className="text-text-primary">Billing</strong>: Services are billed up to the termination date</li><li><strong className="text-text-primary">Outstanding obligations</strong>: Survive termination (payments due, confidentiality, indemnification)</li></ol>
            <H3 id="166-data-export">16.6 Data Export</H3>
            <p>Before deletion, you may:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Export data from the Dashboard</li><li>Request a full export at support@sealmetrics.com</li><li>Use the API to extract data</li></ul>
            <H3 id="167-survival">16.7 Survival</H3>
            <p>The following sections survive termination: Definitions, Intellectual Property, Confidentiality, Limitation of Liability, Indemnification, Governing Law.</p>
            <hr className="my-8 border-warm-100" />
            <H id="17-modifications">17. Modifications</H>
            <H3 id="171-modification-of-the-terms">17.1 Modification of the Terms</H3>
            <p>We may modify these Terms from time to time. When we do:</p>
            <ol className="list-decimal pl-5 space-y-2"><li>We will publish the updated Terms on our website</li><li>We will update the &quot;Last updated&quot; date</li><li>For material changes, we will notify you by email at least <strong className="text-text-primary">30 days in advance</strong></li></ol>
            <H3 id="172-acceptance-of-changes">17.2 Acceptance of Changes</H3>
            <ul className="list-disc pl-5 space-y-2"><li>Continued use of the Service after notification constitutes acceptance</li><li>If you do not agree, you may cancel before the changes take effect</li><li>Changes do not retroactively affect periods already paid for</li></ul>
            <H3 id="173-changes-required-by-law">17.3 Changes Required by Law</H3>
            <p>We may make immediate changes without prior notice where necessary to comply with the law or respond to security emergencies.</p>
            <hr className="my-8 border-warm-100" />
            <H id="18-general-provisions">18. General Provisions</H>
            <H3 id="181-entire-agreement">18.1 Entire Agreement</H3>
            <p>These Terms, together with the Privacy Policy and the DPA, constitute the entire agreement between the parties and supersede any prior agreement or communication.</p>
            <H3 id="182-severability">18.2 Severability</H3>
            <p>If any clause is found to be invalid or unenforceable:</p>
            <ul className="list-disc pl-5 space-y-2"><li>That clause shall be limited or removed to the minimum extent necessary</li><li>The remaining clauses shall remain in full force</li></ul>
            <H3 id="183-waiver">18.3 Waiver</H3>
            <p>Failure to enforce any provision shall not constitute a waiver of the right to enforce it subsequently.</p>
            <H3 id="184-assignment">18.4 Assignment</H3>
            <ul className="list-disc pl-5 space-y-2"><li>The Client may not assign these Terms without prior written consent</li><li>Sealmetrics may assign freely in the event of a merger, acquisition or sale of assets</li><li>We will notify any assignment</li></ul>
            <H3 id="185-relationship-of-the-parties">18.5 Relationship of the Parties</H3>
            <p>Nothing in these Terms creates a relationship of:</p>
            <ul className="list-disc pl-5 space-y-2"><li>Employment</li><li>Agency</li><li>Joint venture</li><li>Partnership</li></ul>
            <p>Each party acts as an independent contractor.</p>
            <H3 id="186-force-majeure">18.6 Force Majeure</H3>
            <p>Neither party shall be liable for failures to perform due to causes beyond its reasonable control (natural disasters, wars, pandemics, third-party failures, etc.), provided it gives prompt notice and takes reasonable steps to mitigate.</p>
            <H3 id="187-notices">18.7 Notices</H3>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Type</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Valid Method</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Legal notices to Sealmetrics</td><td className="px-3 py-2 align-top">Email to legal@sealmetrics.com or certified mail</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Notices to the Client</td><td className="px-3 py-2 align-top">Email registered on the account</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">Service notices</td><td className="px-3 py-2 align-top">Email or message in the Dashboard</td></tr></tbody></table></div>
            <H3 id="188-language">18.8 Language</H3>
            <p>In the event of any discrepancy between versions in different languages, the Spanish version shall prevail.</p>
            <hr className="my-8 border-warm-100" />
            <H id="19-governing-law-and-jurisdiction">19. Governing Law and Jurisdiction</H>
            <H3 id="191-governing-law">19.1 Governing Law</H3>
            <p>These Terms shall be governed by and construed in accordance with the laws of <strong className="text-text-primary">Spain</strong>, without prejudice to conflict-of-laws rules.</p>
            <H3 id="192-jurisdiction">19.2 Jurisdiction</H3>
            <p>For any dispute arising from these Terms, the parties submit to the exclusive jurisdiction of the courts of <strong className="text-text-primary">Barcelona, Spain</strong>.</p>
            <H3 id="193-consumers-in-the-eu">19.3 Consumers in the EU</H3>
            <p>If you are a consumer residing in the EU, nothing in this section limits your statutory rights as a consumer or the jurisdiction of the courts of your place of residence.</p>
            <H3 id="194-alternative-dispute-resolution">19.4 Alternative Dispute Resolution</H3>
            <p>For minor disputes, both parties agree to attempt an amicable resolution before going to court. You may contact us at legal@sealmetrics.com.</p>
            <p>If you are a consumer in the EU, you may turn to the consumer alternative dispute resolution bodies of your country, listed by the European Commission at https://consumer-redress.ec.europa.eu/list-alternative-dispute-resolution-adr-bodies_en</p>
            <hr className="my-8 border-warm-100" />
            <H id="20-contact">20. Contact</H>
            <H3 id="201-contact-information">20.1 Contact Information</H3>
            <p><strong className="text-text-primary">Sealmetrics S.L.</strong></p>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Subject</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Contact</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">General</strong></td><td className="px-3 py-2 align-top">info@sealmetrics.com</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Technical support</strong></td><td className="px-3 py-2 align-top">support@sealmetrics.com</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Billing</strong></td><td className="px-3 py-2 align-top">billing@sealmetrics.com</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Privacy</strong></td><td className="px-3 py-2 align-top">privacy@sealmetrics.com</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top"><strong className="text-text-primary">Legal</strong></td><td className="px-3 py-2 align-top">legal@sealmetrics.com</td></tr></tbody></table></div>
            <p><strong className="text-text-primary">Postal address:</strong><br />Carrer de Tirso de Molina 36, 08940 Cornellà de Llobregat, Barcelona<br />Spain</p>
            <H3 id="202-business-hours">20.2 Business Hours</H3>
            <p>Support on business days in Spain, through the channels set out in Section 12.3.</p>
            <hr className="my-8 border-warm-100" />
            <H id="version-history">Version History</H>
            <div className="overflow-x-auto my-4"><table className="w-full text-[0.88rem] border border-warm-100"><thead><tr className="bg-paper-white text-text-primary"><th scope="col" className="px-3 py-2 text-left align-top font-medium">Version</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Date</th><th scope="col" className="px-3 py-2 text-left align-top font-medium">Changes</th></tr></thead><tbody><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">1.0</td><td className="px-3 py-2 align-top">2025</td><td className="px-3 py-2 align-top">Initial version</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">2.0</td><td className="px-3 py-2 align-top">2026-07-30</td><td className="px-3 py-2 align-top">Rewrite following an internal audit: sole remedy in credits, no contractual indemnities, DPA prevails, Seal AI, Sealmetrics brand</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">2.2</td><td className="px-3 py-2 align-top">2026-12-04</td><td className="px-3 py-2 align-top">10.3 and 10.9: the model notice is published at sealmetrics.com/privacy-template, changes are notified by email and the Client confirms by replying to the notice; the dashboard becomes an additional channel when available</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">2.1</td><td className="px-3 py-2 align-top">2026-09-24</td><td className="px-3 py-2 align-top">Transparency (EDPB Guidelines 04/2026, Example 9): 7.3, 8.1, 8.2 and 10.3 specify the Client&rsquo;s obligation to inform Visitors using the model notice, keep it up to date (30 days) and confirm it in the dashboard; new 10.9 (model notice and notice of changes); 10.4 AI described according to how it actually works (breakdowns, chat history); 10.7 without unsubstantiated AES-256 encryption or reference to non-existent certifications; pending placeholders removed (prevailing language: Spanish; address; hours); version header corrected. Adjustments of 30 Sep 2026, before publication: 19.4 points to the alternative dispute resolution bodies instead of the EU ODR platform, discontinued on 20 Jul 2025 (Regulation (EU) 2024/3228)</td></tr><tr className="border-t border-warm-100"><td className="px-3 py-2 align-top">v2.3/v2.4 (Rafa decides)</td><td className="px-3 py-2 align-top">2026-12-09 (draft)</td><td className="px-3 py-2 align-top">12.1: real-time data guaranteed on all plans; no service credits outside the Service SLA</td></tr></tbody></table></div>

            <p className="pt-6 border-t border-warm-100 text-[0.85rem] text-text-tertiary">
              By using Sealmetrics, you accept these Terms of Service. ©
              2026 Sealmetrics S.L. All rights reserved.
            </p>

            <div className="mt-12 pt-8 border-t border-warm-100 flex flex-wrap gap-6 text-[0.85rem]">
              <Link
                href="/privacy/"
                className="text-text-secondary no-underline hover:text-text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/dpa"
                className="text-text-secondary no-underline hover:text-text-primary transition-colors"
              >
                Data Processing Agreement
              </Link>
              <Link
                href="/security"
                className="text-text-secondary no-underline hover:text-text-primary transition-colors"
              >
                Security Architecture
              </Link>
              <Link
                href="/es/terms"
                className="text-text-secondary no-underline hover:text-text-primary transition-colors"
              >
                Versión en español
              </Link>
            </div>
          </div>
        </div>
      </section>
    </V5Page>
  );
}
