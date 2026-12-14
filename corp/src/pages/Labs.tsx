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
      {GROUPS.map((group, index) => {
        const sites = HIVE_SITES.filter((site) => group.categories.includes(site.category));
        if (sites.length === 0) return null;

        return (
          <section
            key={group.id}
            className={index % 2 === 0 ? "section section-alt" : "section"}
            aria-labelledby={`labs-${group.id}`}
          >
            <div className="container">
              <div className="section-head">
                <h2 id={`labs-${group.id}`}>{group.title}</h2>
                <p>{group.description}</p>
              </div>
              <div className="card-grid cols-3">
                {sites.map((site) => <CatalogCard key={site.slug} site={site} />)}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
