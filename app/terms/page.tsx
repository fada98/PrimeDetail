import type { Metadata } from "next";
/* eslint-disable @next/next/no-html-link-for-pages -- A plain document navigation avoids a vinext client-link renderer conflict on this static policy page. */

export const metadata: Metadata = { title: "Terms | PrimeDetail" };

export default function TermsPage() {
  return <main className="legal-page"><div className="legal-shell"><a href="/" className="legal-back">← Back to PrimeDetail</a><p className="eyebrow"><span />Terms</p><h1>Service Terms</h1><p>Last updated: 17 August 2026</p><section><h2>Quotes and bookings</h2><p>Website prices are starting prices. Final scope, price and timing are confirmed after we assess the vehicle’s size and condition. A booking is confirmed only after direct confirmation from the studio.</p><h2>Vehicle condition</h2><p>We document existing damage before work begins. Paint correction is limited by the safe thickness of the clear coat, and not every scratch or defect can be removed safely.</p><h2>Cancellations</h2><p>Please give at least 24 hours’ notice if you need to move an appointment. For questions about a booking, call <a href="tel:+48581234567">+48 58 123 45 67</a>.</p></section></div></main>;
}
