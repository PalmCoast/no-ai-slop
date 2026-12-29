import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Seo from "./Seo";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  FD_NAME,
  FD_URL,
  LEGAL_NAME,
  FOOTER_LINE,
  triageFrom,
} from "../../shared/brand";
import { ASSESSMENT_LABEL, POSITIONING, assessmentLinkProps } from "../../shared/commercial";
import { DISCLOSURE_PATH } from "../../shared/disclosure";
import { ENTERPRISE_TOPICS } from "../../shared/enterpriseTopics";

const NAV = [
  { to: "/consult", label: "Sprint" },
  { to: "/concierge", label: "Retainer" },
  { to: "/trust", label: "Trust" },
  { to: "/buzz", label: "The Buzz" },
];

const HIVE_LINKS = [
  { to: "/about", label: "About" },
  { to: "/evidence", label: "Evidence & samples" },
  { to: "/buzz", label: "The Buzz" },
  { to: "/labs", label: "Application portfolio" },
  { to: "/bot-lock", label: "Bot Lock" },
  { to: "/sonaris", label: "Sonaris" },
];

const ARROW = (
  <svg viewBox="0 0 20 20" aria-hidden="true" width="18" height="18">
    <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("ah-lock", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("ah-lock");
    };
  }, [open]);

  return (
    <div className="shell">
      <Seo />
      <div className="honeycomb" aria-hidden="true" />
      <header className={`ah-head${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="container ah-bar">
          <Link to="/" className="ah-brand" aria-label={`${BRAND_NAME}, Palm Coast, FL, home`}>
            <img src="/brand/mark-bee.webp" alt="" width={36} height={36} />
            <span className="ah-brand-txt">
              <span className="ah-word">
                Agent<span className="gold">Hive</span> <span className="ah-inc">Inc</span>
              </span>
              <span className="ah-place">
                <span>{BRAND_NAME},</span> <span>Palm Coast, FL</span>
              </span>
            </span>
          </Link>
          <nav className="ah-nav" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink key={item.label} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="ah-actions">
            <a className="ah-cta" {...assessmentLinkProps(triageFrom(pathname, "nav"))}>Free assessment</a>
            <button
              ref={menuButton}
              type="button"
              className="ah-burger"
              aria-expanded={open}
              aria-controls="ah-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="ah-burger-l">{open ? "Close" : "Menu"}</span>
              <span className="ah-burger-i" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
        <div className="ah-menu" id="ah-menu" hidden={!open}>
          <nav className="container ah-menu-in" aria-label="Menu">
            {NAV.map((item, index) => (
              <NavLink key={item.label} to={item.to} className="ah-m" onClick={() => setOpen(false)}>
                <span className="ah-m-i" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </NavLink>
            ))}
            <div className="ah-menu-foot">
              <a
                className="ah-cta ah-cta--lg"
                onClick={() => setOpen(false)}
                {...assessmentLinkProps(triageFrom(pathname, "nav-menu"))}
              >
                {ASSESSMENT_LABEL} {ARROW}
              </a>
            </div>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="ah-foot">
        <div className="container">
          <div className="ah-foot-grid">
            <div className="ah-foot-brand">
              <Link to="/" className="ah-brand" aria-label={`${BRAND_NAME} home`}>
                <img src="/brand/mark-bee.webp" alt="" width={36} height={36} loading="lazy" decoding="async" />
                <span className="ah-word">
                  Agent<span className="gold">Hive</span> <span className="ah-inc">Inc</span>
                </span>
              </Link>
              <p>{POSITIONING} for teams running AI in production.</p>
            </div>
            <nav className="ah-foot-cols" aria-label="Footer">
              <div>
                <p className="ah-foot-h">Services</p>
                <a {...assessmentLinkProps(triageFrom(pathname, "footer"))}>Free assessment</a>
                <Link to="/consult">Stabilization sprint</Link>
                <Link to="/concierge">Fractional AI operations</Link>
                <Link to="/concierge/vs-hiring">Fractional vs hiring</Link>
                <Link to="/send-your-bill">Bill-only review</Link>
              </div>
              <div>
                <p className="ah-foot-h">Company</p>
                {HIVE_LINKS.map((link) => (
                  <Link key={link.to} to={link.to}>
                    {link.label}
                  </Link>
                ))}
              </div>
              <div>
                <p className="ah-foot-h">Expertise</p>
                {ENTERPRISE_TOPICS.map((topic) => (
                  <Link key={topic.path} to={topic.path}>{topic.label}</Link>
                ))}
              </div>
              <div>
                <p className="ah-foot-h">Contact &amp; policies</p>
                <a href={`mailto:${CONTACT_EMAIL}`}>Email us</a>
                <a href={FD_URL}>{FD_NAME}</a>
                <Link to="/website-redesign-see-it-before-you-pay">Small-business guides</Link>
                <Link to="/trust">Trust &amp; Security</Link>
                <Link to="/trust#privacy">Privacy</Link>
                <a href="/#investors">Investors &amp; Partners (By Request)</a>
              </div>
              <div>
                <p className="ah-foot-h">More</p>
                <Link to="/readiness">Readiness test</Link>
                <Link to="/post-quantum">Post-quantum</Link>
                <Link to="/claude-desktop-umber-finch">Claude Desktop check</Link>
                <Link to="/rankings">Rankings</Link>
                <Link to={DISCLOSURE_PATH}>Disclosure</Link>
              </div>
            </nav>
          </div>

          <div className="ah-foot-id">
            <p className="ah-foot-products">
              AgentHive products:{" "}
              <a href="https://fusebox.agenthiveinc.com/?utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=footer-strip">Fusebox</a> ·{" "}
              <a href="https://mcpgatekeeper.agenthiveinc.com/?utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=footer-strip">MCP Gatekeeper</a> ·{" "}
              <a href="https://outclause.agenthiveinc.com/?utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=footer-strip">Outclause</a> ·{" "}
              <a href="https://claimproof.agenthiveinc.com/?utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=footer-strip">ClaimProof</a> ·{" "}
              <a href="https://saveexit.agenthiveinc.com/?utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=footer-strip">SAVE Exit</a>
            </p>
            <p>
              <strong>{BRAND_NAME}</strong> · {LEGAL_NAME} · agenthiveinc.com · {FOOTER_LINE.replace(`${BRAND_NAME} · `, "")}
            </p>
            <p>© 2026 {BRAND_NAME}</p>
            <img
              className="duns-badge"
              src="/duns-registered.png"
              alt="D-U-N-S Registered"
              width={72}
              height={72}
              loading="lazy"
            />
          </div>

        </div>
      </footer>
    </div>
  );
}
