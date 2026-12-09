/**
 * 2026-12-09 (Daniel approved, ACOS-74): crawlable plain <a href> links to the fixed-price offer pages.
 * Those pages live on First Deploy AI (firstdeploy.ai); agenthiveinc.com/offers/ returns 404, so the links are absolute.
 */
const FD_OFFERS = "https://firstdeploy.ai/offers/";

const OFFERS = [
  { path: "ai-agent-security-audit/", label: "AI Agent Security Audit", price: "$199" },
  { path: "ai-spend-cut-audit/", label: "AI Spend Cut Audit", price: "$149" },
  { path: "done-for-you-ai-agent-setup/", label: "Done-For-You AI Agent Setup", price: "$499" },
  { path: "local-business-ai-video-ad-pack/", label: "Local Business AI Video Ad Pack", price: "$299" },
  { path: "ai-agent-security-skill-pack/", label: "AI Agent Security Skill Pack", price: "$29" },
];

export default function FixedPriceOffers({ from }: { from: string }) {
  return (
    <section className="section fpo" id="fixed-price-offers" aria-labelledby={`fpo-h-${from}`}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Fixed-price offers</p>
          <h2 id={`fpo-h-${from}`}>Smaller fixed-price offers</h2>
          <p className="muted">
            One-off audits, setups and packs with a set price, on First Deploy AI, our offer site.
          </p>
        </div>
        <ul className="fpo-list">
          {OFFERS.map((o) => (
            <li key={o.path}>
              <a href={`${FD_OFFERS}${o.path}`}>
                <span className="fpo-name">{o.label}</span>
                <span className="fpo-price">{o.price}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="fine" style={{ marginTop: 14 }}>
          <a className="text-link" href={FD_OFFERS}>
            See all fixed-price offers
          </a>
        </p>
      </div>
    </section>
  );
}
