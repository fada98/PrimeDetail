import type { Metadata } from "next";
/* eslint-disable @next/next/no-html-link-for-pages -- A plain document navigation avoids a vinext client-link renderer conflict on this static policy page. */

export const metadata: Metadata = { title: "Privacy Policy | PrimeDetail" };

export default function PrivacyPage() {
  return <main className="legal-page"><div className="legal-shell"><a href="/" className="legal-back">← Back to PrimeDetail</a><p className="eyebrow"><span />Privacy</p><h1>Privacy Policy</h1><p>Last updated: 17 August 2026</p><section><h2>Information we collect</h2><p>When you request an appointment, we collect the contact and vehicle information you provide so we can assess your request, recommend a service and arrange your visit.</p><h2>How we use it</h2><p>We use your information only to respond to your enquiry, provide the requested service and maintain necessary business records. We do not sell personal information.</p><h2>Retention and contact</h2><p>Enquiry details are kept only as long as reasonably necessary. To ask about or request deletion of your data, contact <a href="mailto:studio@primedetail.pl">studio@primedetail.pl</a>.</p></section></div></main>;
}
