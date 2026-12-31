import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Seo from "./Seo";
import {
  BRAND_NAME,
  CALL_CTA_LABEL,
  CONSULT_DISPLAY,
  CONSULT_TEL,
  FD_URL,
  LEGAL_NAME,
  FOOTER_LINE,
  triageDirectLinkProps,
  triageFrom,
} from "../../shared/brand";
import { POSITIONING } from "../../shared/commercial";
import { DISCLOSURE_PATH } from "../../shared/disclosure";

const NAV = [
  { to: "/#offers", label: "Offers" },
  { to: "/about", label: "About" },
  { to: "/triage", label: "Book a call" },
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
              item.to.startsWith("/#") ? (
                <a key={item.label} href={item.to}>{item.label}</a>
              ) : (
                <NavLink key={item.label} to={item.to}>
                  {item.label}
                </NavLink>
              )
            ))}
          </nav>
          <div className="ah-actions">
            <a className="ah-cta" {...triageDirectLinkProps(triageFrom(pathname, "nav"))}>{CALL_CTA_LABEL}</a>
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
              item.to.startsWith("/#") ? (
                <a key={item.label} href={item.to} className="ah-m" onClick={() => setOpen(false)}>
                  <span className="ah-m-i" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              ) : (
                <NavLink key={item.label} to={item.to} className="ah-m" onClick={() => setOpen(false)}>
                  <span className="ah-m-i" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </NavLink>
              )
            ))}
            <div className="ah-menu-foot">
              <a
                className="ah-cta ah-cta--lg"
                onClick={() => setOpen(false)}
                {...triageDirectLinkProps(triageFrom(pathname, "nav-menu"))}
              >
                {CALL_CTA_LABEL} {ARROW}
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
              <p>{POSITIONING} for small and mid-size businesses. Local Northeast Florida first.</p>
              <p>
                <a href={`tel:${CONSULT_TEL}`}>{CONSULT_DISPLAY}</a>
              </p>
            </div>
            <nav className="ah-foot-cols" aria-label="Footer">
              <div>
                <p className="ah-foot-h">Offers</p>
                <a href="/#offers">First Deploy Starter</a>
                <a href="/#offers">AgentHive Build</a>
                <a href="/#offers">Monthly care</a>
                <a {...triageDirectLinkProps(triageFrom(pathname, "footer"))}>{CALL_CTA_LABEL}</a>
              </div>
              <div>
                <p className="ah-foot-h">Company</p>
                <Link to="/about">About</Link>
                <Link to="/buzz">The Buzz</Link>
                <Link to="/trust">Trust &amp; Security</Link>
                <Link to="/trust#privacy">Privacy</Link>
                <Link to={DISCLOSURE_PATH}>Disclosure</Link>
                <a href="/#investors">Investors &amp; Partners (By Request)</a>
              </div>
              <div>
                <p className="ah-foot-h">Contact</p>
                <a href={`tel:${CONSULT_TEL}`}>{CONSULT_DISPLAY}</a>
                <a href={FD_URL}>firstdeploy.ai</a>
                <Link to="/about">Palm Coast, FL</Link>
              </div>
            </nav>
          </div>

          <div className="ah-foot-id">
            <p>
              <strong>{BRAND_NAME}</strong> · {LEGAL_NAME} · {FOOTER_LINE.replace(`${BRAND_NAME} · `, "")}
            </p>
            <p>© 2027 {BRAND_NAME}</p>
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
