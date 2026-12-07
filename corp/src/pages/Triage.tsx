import { TRIAGE_SCHEDULE_URL } from "../../shared/brand";

/**
 * /triage (Daniel's spec 2026-12-07). Step 1 (what to build) and step 2 (confirmation + 30-minute calendar) are drawn into
 * #proto-triage by /assets/proto.js. Without JavaScript, the visitor still gets the booking link.
 */
const FALLBACK_HTML = `<div class="proto-step"><h1>What should we build first?</h1><p>Book a free 30-minute triage and tell us the workflow slowing your team down.</p><p><a class="btn btn-primary" href="${TRIAGE_SCHEDULE_URL}" rel="noopener">Book a free 30-minute triage</a></p></div>`;

export default function Triage() {
  return <div id="proto-triage" dangerouslySetInnerHTML={{ __html: FALLBACK_HTML }} />;
}
