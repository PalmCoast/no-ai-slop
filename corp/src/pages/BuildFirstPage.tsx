import { Link, useLocation } from "react-router-dom";
import FaqList from "../components/FaqList";
import {
  BUILD_FIRST_CTA_LABEL,
  BUILD_FIRST_PAGES,
  BUILD_FIRST_PHONE_DISPLAY,
  BUILD_FIRST_PHONE_TEL,
  BUILD_FIRST_UPDATED,
  buildFirstPageFor,
  buildFirstTriageHref,
} from "../../shared/buildFirst";
import NotFound from "./NotFound";

export default function BuildFirstPage() {
  const { pathname } = useLocation();
  const page = buildFirstPageFor(pathname);
  if (!page) return <NotFound />;
  const others = BUILD_FIRST_PAGES.filter((p) => p.path !== page.path);
  const cta = (slot: string, primary = true) => (
    <a
      className={primary ? "btn btn-primary" : "btn btn-outline"}
      href={buildFirstTriageHref(page, slot)}
      data-ph-cta="prototype"
      data-ph-from={`bf-${page.key}-${slot}`}
    >
      {BUILD_FIRST_CTA_LABEL}
    </a>
  );
  return (
    <>
      <section className="section">
        <div className="container">
          <p className="fine">
            <Link to="/">AgentHive Inc</Link> / {page.crumb}
          </p>
          <div className="eyebrow">
            <span className="dot" /> For owner-run businesses · updated {BUILD_FIRST_UPDATED}
          </div>
          <h1 className="display" style={{ fontSize: "clamp(2.1rem, 5vw, 3.3rem)" }}>
            {page.h1}
          </h1>
          <p className="lede">{page.lede}</p>
          <div className="hero-actions">
            {cta("hero")}
            <a className="btn btn-outline" href={`tel:${BUILD_FIRST_PHONE_TEL}`}>
              Call {BUILD_FIRST_PHONE_DISPLAY}
            </a>
          </div>
          <p className="fine">We build it first. You see it working before you pay.</p>
        </div>
      </section>

      {page.sections.map((section, i) => (
        <section key={section.h2} className={i % 2 === 0 ? "section section-alt" : "section"}>
          <div className="container">
            <div className="section-head">
              <h2>{section.h2}</h2>
            </div>
            {section.paras?.map((para) => <p key={para}>{para}</p>)}
            {section.bullets ? (
              <ul>
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
            {section.table ? (
              <>
                <div className="table-wrap">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        {section.table.head.map((h, j) => (
                          <th key={`${h}-${j}`} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row.join("|")}>
                          {row.map((cell, j) => (
                            <td key={j}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {section.table.note ? <p className="fine">{section.table.note}</p> : null}
              </>
            ) : null}
            {i === 0 ? <div className="hero-actions">{cta("mid", false)}</div> : null}
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <div className="card-grid cols-2">
            <article className="trust">
              <h3>{page.fits.h2}</h3>
              <ul>
                {page.fits.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
            <article className="trust">
              <h3>{page.notFits.h2}</h3>
              <ul>
                {page.notFits.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Questions</h2>
          </div>
          <FaqList items={page.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>More on rebuilding your website</h2>
          <ul>
            {others.map((p) => (
              <li key={p.path}>
                <Link to={p.path}>{p.crumb}</Link>
              </li>
            ))}
          </ul>
          <div className="hero-actions">
            {cta("final")}
            <a className="btn btn-outline" href={`tel:${BUILD_FIRST_PHONE_TEL}`}>
              Call {BUILD_FIRST_PHONE_DISPLAY}
            </a>
          </div>
          <p className="fine">AgentHive Inc, Palm Coast, FL. Built by Daniel Graham, a U.S. Army veteran.</p>
        </div>
      </section>
    </>
  );
}
