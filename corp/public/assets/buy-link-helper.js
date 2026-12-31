/**
 * Atlas buy-link helper (team reset Nov 18, 2026).
 * Appends client_reference_id + standard UTMs to every buy.stripe.com / known
 * Payment Link, and fires PostHog buy_click with { product } before navigate.
 *
 * Product map: /workspace/team-dashboard/stripe-product-map-2026-11-18.md
 * UTM convention: /workspace/team-dashboard/UTM-CONVENTION.md
 * Booking (replace Calendly): see /workspace/atlas-owned/BOOKING-URL.md
 *
 * Usage on a page:
 *   <script src="/assets/buy-link-helper.js" defer></script>
 *   <a href="https://buy.stripe.com/eVq9ATbaY6CT6iF7ea2ZO1g"
 *      data-product="sprint2500"
 *      data-utm-source="li"
 *      data-utm-medium="page"
 *      data-utm-content="marketing-home">Start the $2,500 sprint</a>
 *
 * Defaults: utm_campaign = data-product; client_reference_id from
 * ?lead_id= / data-lead-id / PostHog distinct_id / sessionStorage fd_lead.
 */
(function () {
  "use strict";
  try {
    var PRODUCT_URLS = {
      "fd-starter-2027": "https://buy.stripe.com/28E4gz2Es5yPdL7gOK2ZO2w",
      sprint2500: "https://firstdeploy.ai/triage",
      retainer3500: "https://firstdeploy.ai/triage",
      audit150: "https://buy.stripe.com/eVq9ATbaY6CT6iF7ea2ZO1g",
      pack1250: "https://buy.stripe.com/7sY9ATenabXd7mJ7ea2ZO1i",
      deploy1250: "https://buy.stripe.com/7sY9ATenabXd7mJ7ea2ZO1i",
      consult75: "https://buy.stripe.com/fZufZh92Qf9p5eB2XU2ZO1h",
      concierge2000: "https://buy.stripe.com/6oUeVd7YM3qH0Ylbuq2ZO1u",
      freight2500: "https://buy.stripe.com/5kQaEX1Ao4uL22p9mi2ZO1U",
      ainexusTier1: "https://buy.stripe.com/dRm8wPgvif9pfTfaqm2ZO0S",
      ainexusTier2: "https://buy.stripe.com/fZueVd2EsbXd22p2XU2ZO0T",
      pqsnap149: "https://buy.stripe.com/7sYcN54MAf9p7mJgOK2ZO1X",
      pqplan1500: "https://buy.stripe.com/14AfZh6UI3qH6iFfKG2ZO1Y",
      pqmonitor149: "https://buy.stripe.com/bJe9ATdj66CTfTf2XU2ZO21",
      secreview2500: "https://buy.stripe.com/4gM14n1Ao7GX7mJcyu2ZO1Z",
      pqaddon750: "https://buy.stripe.com/cNiaEXdj65yPgXjeGC2ZO20",
      readinesscheck249: "https://buy.stripe.com/8x24gz5QE3qH0Yl5622ZO23",
      readinesstabletop1500: "https://buy.stripe.com/00weVdenaaT936t0PM2ZO24",
      tailnetreview99: "https://buy.stripe.com/3cI9ATa6U5yPePb41Y2ZO2t",
      tailnetlockdown399: "https://buy.stripe.com/cNieVdfreaT90Yl9mi2ZO2u",
      umberfinch99: "https://buy.stripe.com/5kQ9ATbaY0ev4ax9mi2ZO2v"
    };
    var ALLOWED_SOURCE = { x: 1, li: 1, hn: 1, dir: 1, aisearch: 1, phone: 1, pin: 1 };
    var ALLOWED_MEDIUM = { post: 1, reply: 1, comment: 1, listing: 1, page: 1 };
    var ALLOWED_CAMPAIGN = {
      sprint2500: 1, retainer3500: 1, audit150: 1, pack1250: 1, deploy1250: 1, consult75: 1, freight2500: 1,
      concierge2000: 1, ainexusTier1: 1, ainexusTier2: 1, bfmerch: 1, cardbutler: 1,
      pqsnap149: 1, pqplan1500: 1, pqmonitor149: 1, secreview2500: 1, pqaddon750: 1,
      readinesscheck249: 1, readinesstabletop1500: 1,
      tailnetreview99: 1, tailnetlockdown399: 1, umberfinch99: 1, "fd-starter-2027": 1
    };

    function cleanId(s) {
      return String(s || "")
        .replace(/[^A-Za-z0-9_-]/g, "")
        .slice(0, 200);
    }
    function cleanUtm(s, max) {
      return String(s || "")
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, "")
        .slice(0, max || 150);
    }
    function q() {
      try { return new URLSearchParams(location.search); } catch (e) { return new URLSearchParams(); }
    }
    function resolveLeadId(el) {
      var fromAttr = el && el.getAttribute("data-lead-id");
      var fromQ = q().get("lead_id") || q().get("client_reference_id");
      var stored = "";
      try { stored = sessionStorage.getItem("fd_lead") || ""; } catch (e) {}
      var ph = "";
      try {
        if (window.posthog && typeof window.posthog.get_distinct_id === "function") {
          ph = "ph_" + window.posthog.get_distinct_id();
        }
      } catch (e) {}
      return cleanId(fromAttr || fromQ || stored || ph || ("anon_" + Date.now().toString(36)));
    }
    // 2026-12-15: advertised price per product key for buy_click props (amount charged at checkout).
    var PRODUCT_PRICES = {
      sprint2500: [2500, "once"], retainer3500: [3500, "month"],
      audit150: [150, "once"], pack1250: [625, "once"], deploy1250: [625, "once"],
      consult75: [75, "once"], concierge2000: [2000, "month"],
      ainexusTier2: [6500, "once"], freight2500: [2500, "once"],
      pqsnap149: [149, "once"], pqplan1500: [1500, "once"], pqmonitor149: [149, "month"],
      secreview2500: [2500, "once"], pqaddon750: [750, "once"],
      readinesscheck249: [249, "once"], readinesstabletop1500: [1500, "once"],
      tailnetreview99: [99, "once"], tailnetlockdown399: [399, "once"],
      umberfinch99: [99, "once"],
      "fd-starter-2027": [397, "once"],
    };
    function resolveUtms(el, product) {
      var qs = q();
      var source = cleanUtm(el.getAttribute("data-utm-source") || qs.get("utm_source") || "dir");
      var medium = cleanUtm(el.getAttribute("data-utm-medium") || qs.get("utm_medium") || "page");
      var campaign = cleanUtm(el.getAttribute("data-utm-campaign") || product || qs.get("utm_campaign") || "");
      var content = cleanUtm(el.getAttribute("data-utm-content") || qs.get("utm_content") || "atlas-page", 150);
      var term = cleanUtm(el.getAttribute("data-utm-term") || qs.get("utm_term") || "", 150);
      if (!ALLOWED_SOURCE[source]) source = "dir";
      if (!ALLOWED_MEDIUM[medium]) medium = "page";
      if (!ALLOWED_CAMPAIGN[campaign]) campaign = product;
      return { source: source, medium: medium, campaign: campaign, content: content, term: term };
    }
    function pageSlug() {
      var path = (location.pathname || "/").replace(/^\/+|\/+$/g, "");
      return path ? path.replace(/\//g, "-") : "home";
    }
    function passUtms(u) {
      var qs = q();
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (key) {
        var value = qs.get(key);
        if (value) u.searchParams.set(key, value.slice(0, 200));
      });
    }
    function decorateStarter(base) {
      var u = new URL(base);
      var source = (q().get("utm_source") || "direct").slice(0, 80);
      var page = pageSlug();
      u.searchParams.set("client_reference_id", source + "_agenthive_" + page);
      passUtms(u);
      return {
        href: u.toString(),
        lead: source + "_agenthive_" + page,
        utm: {
          source: source,
          medium: q().get("utm_medium") || "",
          campaign: q().get("utm_campaign") || "",
          content: q().get("utm_content") || "",
          term: q().get("utm_term") || ""
        }
      };
    }
    function decorateUrl(base, product, el) {
      if (product === "fd-starter-2027") return decorateStarter(base);
      var u = new URL(base);
      var lead = resolveLeadId(el);
      var utm = resolveUtms(el, product);
      u.searchParams.set("client_reference_id", lead);
      u.searchParams.set("utm_source", utm.source);
      u.searchParams.set("utm_medium", utm.medium);
      u.searchParams.set("utm_campaign", utm.campaign);
      u.searchParams.set("utm_content", utm.content);
      try { sessionStorage.setItem("fd_lead", lead); } catch (e) {}
      return { href: u.toString(), lead: lead, utm: utm };
    }
    function fireBuyClick(product, lead, utm, href) {
      try {
        if (window.posthog && typeof window.posthog.capture === "function") {
          var priced = PRODUCT_PRICES[product] || null;
          window.posthog.capture(
            "buy_click",
            {
              product: product,
              offer: product === "fd-starter-2027" ? "fd-starter-2027" : product,
              price: priced ? priced[0] : null,
              price_currency: "USD",
              billing: priced ? priced[1] : null,
              lead_id: lead,
              utm_source: utm.source,
              utm_medium: utm.medium,
              utm_campaign: utm.campaign,
              utm_content: utm.content,
              utm_term: utm.term || "",
              referrer: (document.referrer || "").slice(0, 500),
              href: href.split("?")[0],
              page: location.pathname
            },
            { send_instantly: true, transport: "sendBeacon" }
          );
        }
      } catch (e) {}
    }
    function isBuyHref(href) {
      return /buy\.stripe\.com\//i.test(href || "") || /\/go\//i.test(href || "");
    }
    function productOf(el, href) {
      var p = cleanUtm(el.getAttribute("data-product") || "");
      if (ALLOWED_CAMPAIGN[p]) return p;
      for (var key in PRODUCT_URLS) {
        if (key === "sprint2500" || key === "retainer3500") continue;
        if (PRODUCT_URLS[key] && href.indexOf(PRODUCT_URLS[key].split("/").pop()) !== -1) return key;
      }
      if (/6oU14n2Es6CTfTf7ea2ZO1V/.test(href) || /\/go\/sprint(\?|$)/.test(href)) return "sprint2500";
      if (/eVq5kD3Iw4uLePbfKG2ZO1W/.test(href) || /\/go\/retainer(\?|$)/.test(href)) return "retainer3500";
      if (/7sY9ATenabXd7mJ7ea2ZO1i/.test(href) || /\/go\/(deposit|pack)(\?|$)/.test(href)) return "pack1250";
      if (/eVq9ATbaY6CT6iF7ea2ZO1g/.test(href) || /\/go\/ads-sprint(\?|$)/.test(href)) return "audit150";
      if (/fZufZh92Qf9p5eB2XU2ZO1h/.test(href) || /\/go\/consult-30(\?|$)/.test(href)) return "consult75";
      if (/6oUeVd7YM3qH0Ylbuq2ZO1u/.test(href) || /\/go\/concierge(\?|$)/.test(href)) return "concierge2000";
      if (/5kQaEX1Ao4uL22p9mi2ZO1U/.test(href)) return "freight2500";
      if (/dRm8wPgvif9pfTfaqm2ZO0S/.test(href) || /\/go\/ainexus-tier1(\?|$)/.test(href)) return "ainexusTier1";
      if (/fZueVd2EsbXd22p2XU2ZO0T/.test(href) || /\/go\/ainexus-tier2(\?|$)/.test(href)) return "ainexusTier2";
      if (/\/go\/pq-snapshot(\?|$)/.test(href)) return "pqsnap149";
      if (/\/go\/pq-plan(\?|$)/.test(href)) return "pqplan1500";
      if (/\/go\/pq-monitor(\?|$)/.test(href)) return "pqmonitor149";
      if (/\/go\/security-review(\?|$)/.test(href)) return "secreview2500";
      if (/\/go\/pq-addon(\?|$)/.test(href)) return "pqaddon750";
      if (/\/go\/readiness-check(\?|$)/.test(href)) return "readinesscheck249";
      if (/\/go\/readiness-tabletop(\?|$)/.test(href)) return "readinesstabletop1500";
      if (/\/go\/tailnet-review(\?|$)/.test(href)) return "tailnetreview99";
      if (/\/go\/tailnet-lockdown(\?|$)/.test(href)) return "tailnetlockdown399";
      if (/5kQ9ATbaY0ev4ax9mi2ZO2v/.test(href) || /\/go\/claude-cleanup(\?|$)/.test(href)) return "umberfinch99";
      if (/28E4gz2Es5yPdL7gOK2ZO2w/.test(href)) return "fd-starter-2027";
      return p || "unknown";
    }

    try {
      document.cookie = "ah_go_ok=1; Path=/; Secure; SameSite=Lax; Max-Age=1800";
    } catch (e) {}

    document.addEventListener(
      "click",
      function (ev) {
        var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
        if (!a) return;
        var raw = a.getAttribute("href") || "";
        if (!isBuyHref(raw) && !a.getAttribute("data-product")) return;
        var product = productOf(a, raw);
        if (product === "sprint2500" || product === "retainer3500") {
          if (!/^\/go\/(sprint|retainer)(\?|$)/.test(raw)) a.setAttribute("href", "https://firstdeploy.ai/triage");
          return;
        }
        var base = PRODUCT_URLS[product] || raw;
        if (!/^https?:/i.test(base)) {
          try { base = new URL(base, location.href).toString(); } catch (e) { return; }
        }
        if (!/buy\.stripe\.com\//i.test(base) && !PRODUCT_URLS[product]) return;
        var built = decorateUrl(base, product, a);
        a.setAttribute("href", built.href);
        fireBuyClick(product, built.lead, built.utm, built.href);
      },
      true
    );

    // Eager-decorate marked links so copy-link / middle-click also carry IDs.
    function decorateAll() {
      var nodes = document.querySelectorAll("a[data-product], a[href*='buy.stripe.com']");
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        var product = productOf(a, a.getAttribute("href") || "");
        if (product === "sprint2500" || product === "retainer3500") {
          var original = a.getAttribute("href") || "";
          if (!/^\/go\/(sprint|retainer)(\?|$)/.test(original)) a.setAttribute("href", "https://firstdeploy.ai/triage");
          continue;
        }
        var base = PRODUCT_URLS[product] || a.getAttribute("href");
        if (!base || !/buy\.stripe\.com\//i.test(base) && !PRODUCT_URLS[product]) continue;
        if (PRODUCT_URLS[product]) base = PRODUCT_URLS[product];
        var built = decorateUrl(base, product, a);
        a.setAttribute("href", built.href);
        a.setAttribute("data-product", product);
      }
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", decorateAll);
    } else {
      decorateAll();
    }

    window.AtlasBuyLink = {
      productUrls: PRODUCT_URLS,
      decorateUrl: decorateUrl,
      resolveLeadId: resolveLeadId
    };
  } catch (e) {}
})();
