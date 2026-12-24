import { Fragment } from "react";
import { Link } from "react-router-dom";
import { cardHref, HIVE_SITES, type HiveSite, type SiteCategory } from "../../shared/portfolio";

type CatalogGroup = {
  id: string;
  title: string;
  description: string;
  categories: readonly SiteCategory[];
};

const GROUPS: readonly CatalogGroup[] = [
  { id: "software", title: "Software products", description: "Tools for teams and individuals, from screen recording to spend tracking.", categories: ["saas"] },
  { id: "infrastructure", title: "Infrastructure", description: "Tools for controlling agent access, identity, and payments.", categories: ["infra"] },
  { id: "field", title: "Field and local business", description: "Products for work that starts away from the desk.", categories: ["field"] },
  { id: "studio", title: "Voice and interfaces", description: "Projects that explore how people interact with AI.", categories: ["studio"] },
  { id: "experiments", title: "Experiments and prototypes", description: "Projects to explore in their repositories.", categories: ["lab"] },
  { id: "company", title: "Company and services", description: "The company and service sites behind the catalog.", categories: ["flagship", "ops"] },
];

// Blitz Dec 2026 products (released Dec 23, 2026). Shown as hub cards on /labs only;
// kept out of HIVE_SITES so rankings and the homepage portfolio stay unchanged.
const BLITZ_UTM = "utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=hub-card-labs";

const BLITZ_PRODUCTS: readonly { name: string; url: string; anchor: string; description: string }[] = [
  { name: "Fusebox", url: "https://fusebox.agenthiveinc.com/", anchor: "Fusebox: circuit breaker for AI API keys", description: "Bill Autopsy for AI API spend, with hard dollar caps per key so a runaway agent trips the breaker instead of the budget." },
  { name: "MCP Gatekeeper", url: "https://mcpgatekeeper.agenthiveinc.com/", anchor: "MCP Gatekeeper: MCP server security scanner", description: "Scans MCP server configs and tool permissions, and grades public MCP servers against a published checklist." },
  { name: "Outclause", url: "https://outclause.agenthiveinc.com/", anchor: "Outclause: vendor auto-renewal trap finder", description: "Finds auto-renewal notice windows in vendor contracts and builds a kill calendar with non-renewal notices." },
  { name: "ClaimProof", url: "https://claimproof.agenthiveinc.com/", anchor: "ClaimProof: claim denial appeal packets", description: "Decodes health-claim denial letters and prepares a formal appeal packet. Educational self-help." },
  { name: "SAVE Exit Plan", url: "https://saveexit.agenthiveinc.com/", anchor: "SAVE Exit Plan: repayment transition calculator", description: "Compares federal student loan repayment plans after SAVE and prepares a servicer switch packet. Educational self-help." },
];

function CatalogCard({ site }: { site: HiveSite }) {
  const isService = site.category === "flagship" || site.category === "ops";
  const href = site.slug === "consult" ? "/consult" : cardHref(site);
  const path = site.slug === "agenthive" ? "/" : href;
  const description =
    site.slug === "agenthive" ? "Enterprise AI FinOps, spend governance, and managed operations." :
    site.slug === "first-deploy" ? "Workflow prototypes and custom builds for owner-run businesses." :
    site.slug === "consult" ? "A fixed-scope engagement to review usage and stabilize existing AI workflows." :
    site.description;

  return (
    <article className="card">
      {!isService && (
        <p className="eyebrow">{site.statusHint === "lab" ? "Experimental" : "Released"}</p>
      )}
      <h3>{path.startsWith("/") ? <Link to={path}>{site.name}</Link> : <a href={path}>{site.name}</a>}</h3>
      <p className="muted">{description}</p>
    </article>
  );
}

function CatalogGroupSection({ group, index }: { group: CatalogGroup; index: number }) {
  const sites = HIVE_SITES.filter((site) => group.categories.includes(site.category));
  if (sites.length === 0) return null;

  return (
    <section
      className={index % 2 === 0 ? "section section-alt" : "section"}
      aria-labelledby={"labs-" + group.id}
    >
      <div className="container">
        <div className="section-head">
          <h2 id={"labs-" + group.id}>{group.title}</h2>
          <p>{group.description}</p>
        </div>
        <div className="card-grid cols-3">
          {sites.map((site) => <CatalogCard key={site.slug} site={site} />)}
        </div>
      </div>
    </section>
  );
}

function BlitzSection() {
  return (
    <section className="section" aria-labelledby="labs-blitz">
      <div className="container">
        <div className="section-head">
          <h2 id="labs-blitz">New in December 2026</h2>
          <p>Five focused tools AgentHive Inc released this month, each with a free check you can run in the browser.</p>
        </div>
        <div className="card-grid cols-3">
          {BLITZ_PRODUCTS.map((item) => (
            <article className="card" key={item.name}>
              <p className="eyebrow">Released</p>
              <h3><a href={item.url + "?" + BLITZ_UTM}>{item.anchor}</a></h3>
              <p className="muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Labs() {
  return (
    <>
      <section className="section">
        <div className="container">
          <p className="eyebrow"><span className="dot" /> AgentHive Inc · Product catalog</p>
          <h1 className="display" style={{ fontSize: "clamp(2.1rem, 5vw, 3.8rem)" }}>Labs and products</h1>
          <p className="lede">Browse the tools we’ve released and the prototypes we’re still exploring. This is the product catalog, separate from our enterprise engagements.</p>
        </div>
      </section>
      {GROUPS.map((group, index) => (
        <Fragment key={group.id}>
          {group.id === "experiments" && <BlitzSection />}
          <CatalogGroupSection group={group} index={index} />
        </Fragment>
      ))}
    </>
  );
}
