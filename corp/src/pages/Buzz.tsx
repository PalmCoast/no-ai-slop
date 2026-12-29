import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BUZZ_SEED, scrubBuzzEdition, type BuzzEdition } from "../../shared/buzz-seed";
import { ASSESSMENT_LABEL, assessmentLinkProps } from "../../shared/commercial";

export default function Buzz() {
  const [edition, setEdition] = useState<BuzzEdition>(() => scrubBuzzEdition(BUZZ_SEED));
  const [source, setSource] = useState<"live" | "seed">("seed");

  useEffect(() => {
    fetch("/api/buzz")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("buzz unavailable"))))
      .then((data: BuzzEdition) => {
        setEdition(scrubBuzzEdition(data));
        setSource(data.method === "weekly-bot" ? "live" : "seed");
      })
      .catch(() => {
        setEdition(scrubBuzzEdition(BUZZ_SEED));
        setSource("seed");
      });
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div className="buzz-hero">
          <div>
            <div className="eyebrow">AgentHive research · AI infrastructure and operations</div>
            <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
              The Buzz
            </h1>
            <h2 style={{ margin: "0.8rem 0 0.4rem" }}>{edition.headline}</h2>
            <p className="lede">{edition.dek}</p>
            <p className="fine">
              {edition.author} · week of {edition.weekOf} · {source === "live" ? "live bot edition" : "seeded floor, bot refreshes weekly"} ·{" "}
              {new Date(edition.generatedAt).toUTCString()}
            </p>
          </div>
          <img
            className="hex-art"
            src="/brand/mark-crown.webp"
            alt="Illustration: crowned geometric bee mark"
            width={720}
            height={1073}
            decoding="async"
          />
        </div>

        <div className="panel" style={{ margin: "2rem 0" }}>
          <h2>What matters this week</h2>
          <ol className="takeaways">
            {edition.takeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>

        <div className="section-head">
          <h2>Source stories</h2>
          <p>Every claim has a URL. The briefing does not invent stories.</p>
        </div>
        <div className="stories">
          {edition.stories.map((story) => (
            <article key={story.url} className="story">
              <p className="who">
                {story.source} · {story.tags.join(" · ")}
              </p>
              <h3>
                <a href={story.url} rel="noreferrer" target="_blank">
                  {story.title}
                </a>
              </h3>
              <p className="muted">{story.why}</p>
            </article>
          ))}
        </div>

        <p className="muted" style={{ marginTop: 24 }}>
          {edition.hiveNote}
        </p>
        <p className="muted" style={{ marginTop: 16 }}>
          Researchers say Claude Desktop shipped an encrypted device check called Umber Finch.{" "}
          <Link to="/claude-desktop-umber-finch">Read the AgentHive write-up</Link>.
        </p>
        <aside className="panel" style={{ marginTop: 24 }}>
          <h2>Apply this to your own AI workload</h2>
          <p>Start with the <a href="/ai-finops">AI FinOps guide</a>, or share your spend range and the workflow you want to understand.</p>
          <a className="btn btn-primary" {...assessmentLinkProps("buzz-research")}>{ASSESSMENT_LABEL}</a>
        </aside>
      </div>
    </section>
  );
}
