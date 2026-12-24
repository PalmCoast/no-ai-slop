import { Link, useLocation } from "react-router-dom";
import { ASSESSMENT_LABEL, SERVICES, assessmentLinkProps } from "../../shared/commercial";
import { ENTERPRISE_TOPICS, enterpriseTopicFor } from "../../shared/enterpriseTopics";
import NotFound from "./NotFound";

export default function EnterpriseTopic() {
  const { pathname } = useLocation();
  const topic = enterpriseTopicFor(pathname);
  if (!topic) return <NotFound />;
  const source = topic.path.slice(1);

  return (
    <>
      <section className="section">
        <div className="container">
          <p className="eyebrow"><span className="dot" /> AgentHive Inc · Enterprise AI operations</p>
          <h1 className="display" style={{ fontSize: "clamp(2.1rem, 5vw, 3.8rem)", maxWidth: "26ch" }}>
            {topic.h1}
          </h1>
          <p className="lede">{topic.lede}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" {...assessmentLinkProps(`${source}-hero`)}>{ASSESSMENT_LABEL}</a>
            <Link className="btn btn-outline" to={SERVICES.sprint.path}>See the sprint</Link>
          </div>
        </div>
      </section>

      {topic.sections.map((section, index) => (
        <section
          key={section.id}
          className={index % 2 === 0 ? "section section-alt" : "section"}
          aria-labelledby={section.id}
        >
          <div className="container">
            <div style={{ maxWidth: "74ch" }}>
              <h2 id={section.id}>{section.h2}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
              {section.related && (
                <p>
                  {section.related.before}
                  <a href={section.related.href}>{section.related.anchor}</a>
                  {section.related.after ?? ""}
                </p>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <div className="card-grid cols-2">
            <div>
              <h2>Start with one workflow</h2>
              <p>{topic.assessmentPrompt}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" {...assessmentLinkProps(`${source}-close`)}>{ASSESSMENT_LABEL}</a>
              </div>
            </div>
            <div className="trust">
              <h2>How to work with us</h2>
              <ul>
                <li><Link to={SERVICES.sprint.path}>{SERVICES.sprint.name}</Link> for a scoped intervention and handoff.</li>
                <li><Link to={SERVICES.retainer.path}>{SERVICES.retainer.name}</Link> for ongoing spend and reliability review.</li>
                <li><Link to="/trust">Trust</Link> for how we work with your accounts and evidence.</li>
              </ul>
            </div>
          </div>
          <nav aria-label="Related enterprise topics">
            <h2>Explore related topics</h2>
            <ul>
              {ENTERPRISE_TOPICS.filter((item) => item.path !== topic.path).map((item) => (
                <li key={item.path}><Link to={item.path}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
