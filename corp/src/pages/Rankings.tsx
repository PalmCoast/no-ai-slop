import { useEffect, useMemo, useState } from "react";
import { FD_NAME, INDEXME_NAME } from "../../shared/brand";
import { HIVE_SITES } from "../../shared/portfolio";
import { rankSites, type RankedSite } from "../../shared/rank";

const FILTERS = ["all", "live", "netlify", "infra", "saas", "lab"] as const;
/** Retired or lab apps that are never shown on this board. */
const HIDDEN_SLUGS = new Set(["jobproof", "tonight", "ratetrap", "nfc-review", "catcher", "pilemeter"]);

export default function Rankings() {
  const fallback = useMemo(
    () =>
      rankSites(
        HIVE_SITES,
        HIVE_SITES.map((site) => ({
          slug: site.slug,
          url: site.url,
          ok: site.statusHint === "live",
          status: site.statusHint === "live" ? 200 : 0,
          ms: 0,
        })),
      ),
    [],
  );
  const [sites, setSites] = useState<RankedSite[]>(fallback);
  const [generatedAt, setGeneratedAt] = useState<string | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");

  useEffect(() => {
    fetch("/api/rank")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("rank unavailable"))))
      .then((data: { generatedAt?: string | null; sites?: RankedSite[] }) => {
        if (data.sites?.length) setSites(data.sites);
        if (data.generatedAt) setGeneratedAt(data.generatedAt);
      })
      .catch(() => undefined);
  }, []);

  const visible = sites.filter((site) => {
    if (HIDDEN_SLUGS.has(site.slug) || site.category === "field") return false;
    if (filter === "all") return true;
    if (filter === "live") return site.statusLabel === "live" || site.statusLabel === "slow";
    if (filter === "netlify") return site.host === "netlify";
    if (filter === "lab") return site.statusLabel === "lab";
    return site.category === filter;
  });

  const liveCount = sites.filter((s) => s.statusLabel === "live" || s.statusLabel === "slow").length;
  const netlifyCount = sites.filter((s) => s.host === "netlify").length;

  return (
    <section className="section">
      <div className="container">
        <div className="buzz-hero">
          <div>
            <div className="eyebrow">Live public board</div>
            <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
              Live app rankings
            </h1>
            <p className="lede">
              Public AgentHive Inc apps, scored on uptime, speed, custom domain, and whether someone can buy them.{" "}
              {FD_NAME} and {INDEXME_NAME} lead. The weekly scout re-probes the board.
            </p>
            <p className="fine">
              {liveCount} live · {netlifyCount} on Netlify · {sites.length} total
              {generatedAt ? ` · last scout ${new Date(generatedAt).toUTCString()}` : " · catalog ranks until the weekly scout stores a pass"}
            </p>
          </div>
          <div className="frame">
            <img
              src="/brand/hive-fleet.webp"
              alt="Illustration: swarm of craft inside a gold honeycomb"
              width={1168}
              height={784}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="filters" style={{ marginTop: 28 }}>
          {FILTERS.map((key) => (
            <button key={key} className={`filter${filter === key ? " on" : ""}`} onClick={() => setFilter(key)}>
              {key}
            </button>
          ))}
        </div>

        <div className="rank-grid">
          {visible.map((site) => (
            <a key={site.slug} className="rank-card" href={site.url} rel="noreferrer" target="_blank">
              <div className="rank-num">{String(site.rank).padStart(2, "0")}</div>
              <div>
                <div className="rank-top">
                  <h3>{site.name}</h3>
                  <span className={`pill ${site.statusLabel}`}>{site.statusLabel}</span>
                  <span className="pill">{site.host}</span>
                </div>
                <p className="muted">{site.description}</p>
                {site.price ? <p className="fine">{site.price}</p> : null}
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="score">{site.score}</div>
                <div className="muted">{site.ms ? `${site.ms} ms` : site.statusLabel === "lab" ? "repo" : "catalog"}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
