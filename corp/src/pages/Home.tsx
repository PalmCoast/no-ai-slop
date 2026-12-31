import {
  BUILD_NAME,
  BUILD_PRICE,
  CALL_CTA_LABEL,
  CARE_NAME,
  CARE_PRICE,
  FD_STARTER_NAME,
  FD_STARTER_PRICE,
  FD_URL,
  HERO_SWARM_LINE,
  HOME_H1,
  HOME_LEDE,
  fdStarterCheckoutProps,
  triageDirectLinkProps,
} from "../../shared/brand";
import { HOME_FAQS } from "../../shared/faqs";
import InvestorPartnerRequest from "../components/InvestorPartnerRequest";
import "./home.css";

const OFFERS = [
  {
    id: "starter",
    name: FD_STARTER_NAME,
    price: FD_STARTER_PRICE,
    unit: "one-time",
    body: "One working AI automation, live in 5 business days.",
  },
  {
    id: "build",
    name: BUILD_NAME,
    price: BUILD_PRICE,
    unit: "custom build",
    body: "A custom AI system built around how the business runs: intake, quoting, customer chat, back-office workflows, internal dashboards.",
  },
  {
    id: "care",
    name: CARE_NAME,
    price: CARE_PRICE,
    unit: "ongoing",
    body: "We run, monitor and improve what we built.",
  },
] as const;

export default function Home() {
  return (
    <div className="sprint-home" id="route-home">
      <section className="sh-hero" aria-labelledby="sh-headline">
        <div className="container sh-hero-grid">
          <div className="sh-intro">
            <p className="sh-label"><span /> AgentHive Inc · Palm Coast, FL</p>
            <h1 id="sh-headline">{HOME_H1}</h1>
            <p className="sh-lede">{HOME_LEDE}</p>
            <div className="sh-actions">
              <a className="sh-buy" {...fdStarterCheckoutProps("home-hero")}>
                Buy {FD_STARTER_NAME} · {FD_STARTER_PRICE}
              </a>
              <a className="sh-link" {...triageDirectLinkProps("home-hero")}>{CALL_CTA_LABEL}</a>
            </div>
            <p className="sh-fine">Founder Daniel Graham. Local Northeast Florida first.</p>
          </div>
          <aside className="sh-offer" aria-label="First Deploy Starter">
            <div className="sh-offer-top"><span>Starts here</span><span>01 / Starter</span></div>
            <h2>{FD_STARTER_NAME}</h2>
            <div className="sh-price"><strong>{FD_STARTER_PRICE}</strong><span>USD · one-time</span></div>
            <p>One working AI automation, live in 5 business days.</p>
            <a className="sh-buy" {...fdStarterCheckoutProps("home-hero-card")}>
              Buy {FD_STARTER_NAME}
            </a>
            <a className="sh-link" href={FD_URL} data-ph-cta="fd-learn" data-ph-from="home-hero">
              Learn more at firstdeploy.ai
            </a>
          </aside>
        </div>
      </section>

      <section className="sh-swarm" aria-labelledby="sh-swarm-line">
        <div className="container">
          <img
            src="/brand/hive-fleet.webp"
            alt="Agents working through a gold honeycomb hive"
            width={1168}
            height={784}
            decoding="async"
          />
          <p id="sh-swarm-line">{HERO_SWARM_LINE}</p>
        </div>
      </section>

      <section className="sh-section sh-light" id="offers" aria-labelledby="sh-offers">
        <div className="container">
          <p className="sh-label">01 / Offers</p>
          <h2 id="sh-offers">Start small, then build what the shop needs.</h2>
          <div className="sh-deliverables">
            {OFFERS.map((offer, i) => (
              <article key={offer.id}>
                <span>0{i + 1}</span>
                <h3>{offer.name}</h3>
                <p className="sh-offer-price">{offer.price} · {offer.unit}</p>
                <p>{offer.body}</p>
                {offer.id === "starter" ? (
                  <>
                    <a className="sh-buy sh-buy-ink" {...fdStarterCheckoutProps("home-offers")}>
                      Buy {FD_STARTER_NAME}
                    </a>
                    <a className="sh-link" href={FD_URL} data-ph-cta="fd-learn" data-ph-from="home-offers">
                      Learn more
                    </a>
                  </>
                ) : (
                  <a className="sh-link" {...triageDirectLinkProps(`home-${offer.id}`)}>{CALL_CTA_LABEL}</a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section sh-timeline" id="proof" aria-labelledby="sh-proof">
        <div className="container sh-split">
          <div>
            <p className="sh-label">02 / Work</p>
            <h2 id="sh-proof">A growth sprint we already shipped.</h2>
          </div>
          <div>
            <p>We built and shipped a growth sprint for a US water-treatment manufacturer.</p>
            <p>That is the work: a real business, a finished job, handed back running.</p>
          </div>
        </div>
      </section>

      <section className="sh-section sh-light" aria-labelledby="sh-founder">
        <div className="container sh-split">
          <div>
            <p className="sh-label">03 / Founder</p>
            <h2 id="sh-founder">Work with Daniel Graham.</h2>
          </div>
          <div>
            <p>Daniel Graham is the founder of AgentHive Inc in Palm Coast, Florida. He builds the work himself, from the first automation through the larger systems and the monthly care that follows.</p>
            <p>First Deploy Starter is the small starter offer. AgentHive Inc is the shop that builds and keeps the rest running.</p>
            <a className="sh-link" href="/about">About the founder</a>
          </div>
        </div>
      </section>

      <section className="sh-section sh-light" id="faq" aria-labelledby="sh-faq">
        <div className="container sh-split">
          <div>
            <p className="sh-label">04 / Details</p>
            <h2 id="sh-faq">Straight answers</h2>
            <a className="sh-link" {...triageDirectLinkProps("home-faq")}>{CALL_CTA_LABEL}</a>
          </div>
          <div className="sh-faqs">
            {HOME_FAQS.map(({ q, a }) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section sh-close" aria-labelledby="sh-close">
        <div className="container sh-split">
          <div>
            <p className="sh-label">New year · new offer</p>
            <h2 id="sh-close">Put one automation live, or book the call.</h2>
          </div>
          <div>
            <p>First Deploy Starter is $397 for one working AI automation. Larger builds and monthly care start with a free 30-minute call.</p>
            <div className="sh-actions">
              <a className="sh-buy" {...fdStarterCheckoutProps("home-close")}>
                Buy {FD_STARTER_NAME} · {FD_STARTER_PRICE}
              </a>
              <a className="sh-link" {...triageDirectLinkProps("home-close")}>{CALL_CTA_LABEL}</a>
            </div>
          </div>
        </div>
      </section>

      <InvestorPartnerRequest />
    </div>
  );
}
