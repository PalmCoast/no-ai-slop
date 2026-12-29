import { Link } from "react-router-dom";
import { PHONE_DISPLAY } from "../../shared/brand";
import {
  UF_ARTICLE_PATH,
  UF_OFFER_H1,
  UF_OFFER_INCLUDED,
  UF_OFFER_LIMITS,
  UF_PAY_LABEL,
  UF_PRODUCT,
  UF_STRIPE_URL,
  ufCheckoutHref,
} from "../../shared/umberFinch";

export default function ClaudeDesktopCleanup() {
  return (
    <article className="section uf-offer">
      <div className="container uf-wrap">
        <p className="eyebrow">One computer · one-time service</p>
        <h1 className="display">{UF_OFFER_H1}</h1>
        <p className="lede">
          Claude Desktop builds released in mid-December 2026 shipped an encrypted module, Umber Finch, that
          Anthropic&apos;s server could unlock after sign-in. Researchers have called it spyware. Anthropic said it was a
          test on some accounts to catch account farms and resellers, that it did not read chats, and that the test was
          turned off. Builds published December 28, 2026, including 19.39161.8 and 20.3155.2, were reported without the
          module.
        </p>
        <p>
          This is a remote session run by Daniel Graham with the customer present. You join from the computer being
          checked. We never ask for passwords.
        </p>
        <p>If you want a person to check one computer, we will:</p>
        <ul className="takeaways">
          {UF_OFFER_INCLUDED.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>We cannot delete data already sent to Anthropic. We will not ask for your passwords.</p>
        <p>
          <strong>Price: $99 one time.</strong>
        </p>
        <p className="uf-cta">
          <a
            className="btn btn-primary"
            href={ufCheckoutHref("cleanup-hero")}
            data-product={UF_PRODUCT}
            data-checkout={UF_STRIPE_URL}
            data-utm-source="dir"
            data-utm-medium="page"
            data-utm-content="cleanup-hero"
            data-ph-cta="claude-cleanup-99"
            data-ph-from="cleanup-hero"
          >
            {UF_PAY_LABEL}
          </a>
        </p>
        <p>
          Phone: <a href="tel:+13203356186">{PHONE_DISPLAY}</a>.
        </p>
        <p>
          Read the full write-up: <Link to={UF_ARTICLE_PATH}>Claude Desktop&apos;s hidden device check</Link>.
        </p>

        <h2>What this service does not do</h2>
        <ul className="takeaways">
          {UF_OFFER_LIMITS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
