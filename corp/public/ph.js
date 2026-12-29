// PostHog project 598301. Public project token and US host copied from firstdeploy.ai.
// The token can send events. It cannot read data.
(function () {
  try {
    // 2026-11-27: our own QA browsers (shipcheck, headless, clicktest) never send PostHog events.
    // 2026-11-27: the edge filter (analytics-filter.ts) marks our own IPs, scripted clients and crawlers with
    // window.__PH_SKIP and sets ah_noanalytics=1 for internal browsers; webdriver catches spoofed-UA automation.
    if (window.__PH_SKIP || /(?:^|;\s*)ah_noanalytics=1(?:;|$)/.test(document.cookie || "") || navigator.webdriver || /shipcheck|HeadlessChrome|clicktest|owner-security-review|AgentHiveSalesRead|Respondent-DomainSecurity|iPhone OS 13_2_3/i.test((navigator && navigator.userAgent) || "")) return;
    !function (t, e) {
      var o, n, p, r;
      if (e.__SV) return;
      window.posthog = e;
      e._i = [];
      e.init = function (i, s, a) {
        function g(t, e) {
          var o = e.split(".");
          if (o.length == 2) {
            t = t[o[0]];
            e = o[1];
          }
          t[e] = function () {
            t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
          };
        }
        p = t.createElement("script");
        p.type = "text/javascript";
        p.crossOrigin = "anonymous";
        p.async = true;
        p.src = s.api_host.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js";
        r = t.getElementsByTagName("script")[0];
        r.parentNode.insertBefore(p, r);
        var u = e;
        if (a !== undefined) u = e[a] = [];
        else a = "posthog";
        u.people = u.people || [];
        u.toString = function (t) {
          var e = "posthog";
          if (a !== "posthog") e += "." + a;
          if (!t) e += " (stub)";
          return e;
        };
        u.people.toString = function () {
          return u.toString(1) + ".people (stub)";
        };
        o = "init capture register register_once register_for_session unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset identify setPersonProperties group get_distinct_id getFeatureFlag isFeatureEnabled onFeatureFlags".split(" ");
        for (n = 0; n < o.length; n++) g(u, o[n]);
        e._i.push([i, s, a]);
      };
      e.__SV = 1;
    }(document, window.posthog || []);

    posthog.init("phc_y9BPZxQLpF7FviUKN6JSBqSUD7fcnwXuXzHzDQ8asLjv", {
      api_host: "https://us.i.posthog.com",
      person_profiles: "identified_only",
      capture_pageview: "history_change",
      autocapture: false,
      disable_session_recording: true,
    });
    posthog.register({ site: location.hostname, project: "598301" });

    // 2026-12-15 attribution: stamp UTMs + referrer + landing page as super props (every event)
    // and session props on the first load, and persist the first-touch set in localStorage so
    // later visits keep utm_source_first. Internal-traffic opt-out above is unchanged.
    try {
      var __qs = new URLSearchParams(location.search);
      var __touch = { landing_page: location.pathname };
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) {
        var v = __qs.get(k);
        if (v) __touch[k] = v.slice(0, 200);
      });
      if (document.referrer) __touch.$referrer = document.referrer.slice(0, 500);
      var __stored = "";
      try { __stored = localStorage.getItem("ah_first_touch") || ""; } catch (e) {}
      var __first = {};
      try { __first = __stored ? JSON.parse(__stored) : __touch; } catch (e) { __first = __touch; }
      if (!__stored && Object.keys(__touch).length > 1) {
        try { localStorage.setItem("ah_first_touch", JSON.stringify(__touch)); } catch (e) {}
      }
      var __merged = {};
      for (var __k in __first) __merged[__k] = __first[__k];
      for (var __k2 in __touch) __merged[__k2] = __touch[__k2];
      if (__first.utm_source) __merged.utm_source_first = __first.utm_source;
      if (__first.utm_campaign) __merged.utm_campaign_first = __first.utm_campaign;
      posthog.register(__merged);
      if (typeof posthog.register_for_session === "function") posthog.register_for_session(__merged);
      try {
        if (typeof posthog.setPersonProperties === "function") posthog.setPersonProperties(__merged);
      } catch (e) {}
    } catch (e) {}

    // 2026-12-15: advertised price per /go slug, mirrored in shared/go-gate.ts (GO_PRICES)
    // and public/assets/buy-link-helper.js, so cta_click carries product + price + billing.
    var GO_PRICES = {
      sprint: [2500, "once"], retainer: [3500, "month"], triage: [0, "once"],
      "burn-book": [750, "once"], deposit: [625, "once"], pack: [625, "once"],
      "pq-snapshot": [149, "once"], "pq-plan": [1500, "once"], "pq-monitor": [149, "month"],
      "security-review": [2500, "once"], "pq-addon": [750, "once"],
      "readiness-check": [249, "once"], "readiness-tabletop": [1500, "once"],
      "booking-setup": [100, "once"], "booking-monthly": [10, "month"], "first-workflow": [97, "once"],
      "indexme-pro": [19.99, "once"], "indexme-studio": [29.99, "once"], "ainexus-tier2": [6500, "once"],
      "tailnet-review": [99, "once"], "tailnet-lockdown": [399, "once"], "claude-cleanup": [99, "once"],
    };

    // 2026-12-07: generic cta_click, same shape as firstdeploy.ai: checkout (/go/*, buy.stripe.com), booking (calendly.com, mailto:),
    // call (tel:), nav and any link with data-ph-cta. Replaces the removed ads and post-quantum click handlers.
    var kindOf = function (href) {
      if (/\/go\//.test(href) || /buy\.stripe\.com/.test(href)) return "checkout";
      if (/calendly\.com|calendar\.google\.com\/calendar\/appointments/.test(href) || /^mailto:/i.test(href)) return "booking";
      return "";
    };
    var enterpriseKinds = { assessment: "assessment", "retainer-inquiry": "inquiry", evidence: "research", "sprint-details": "pricing", "retainer-details": "pricing" };
    document.addEventListener(
      "click",
      function (ev) {
        try {
          var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
          if (!a) return;
          var href = a.href || "";
          var cta = a.getAttribute("data-ph-cta") || "";
          var enterpriseKind = Object.prototype.hasOwnProperty.call(enterpriseKinds, cta) ? enterpriseKinds[cta] : "";
          var kind = enterpriseKind || (/^tel:/i.test(href) ? "call" : cta === "prototype" ? "prototype" : kindOf(href) || (cta ? "nav" : ""));
          if (!kind) return;
          var u = new URL(href, location.href);
          var m = u.pathname.match(/\/go\/([a-z0-9-]+)/i);
          var slug = m ? m[1].toLowerCase() : "";
          var priced = slug ? GO_PRICES[slug] : null;
          var pageUtm = function (k) { return u.searchParams.get(k) || new URLSearchParams(location.search).get(k) || ""; };
          posthog.capture(
            "cta_click",
            {
              kind: kind,
              cta: cta || (m ? m[1] : kind === "booking" ? (/^mailto:/i.test(href) ? "email" : "calendly") : kind === "call" ? "phone" : "stripe"),
              from: a.getAttribute("data-ph-from") || (enterpriseKind ? "" : u.searchParams.get("from")) || "",
              label: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80),
              href: u.protocol === "mailto:" || u.protocol === "tel:" ? u.protocol + u.pathname : u.origin + u.pathname + u.hash,
              page: location.pathname,
              product: slug || cta || "",
              price: priced ? priced[0] : null,
              price_currency: "USD",
              billing: priced ? priced[1] : null,
              utm_source: pageUtm("utm_source"),
              utm_medium: pageUtm("utm_medium"),
              utm_campaign: pageUtm("utm_campaign"),
              utm_content: pageUtm("utm_content"),
              utm_term: pageUtm("utm_term"),
              referrer: (document.referrer || "").slice(0, 500),
              source: "client",
            },
            { send_instantly: true, transport: "sendBeacon" },
          );
        } catch (e) {}
      },
      true,
    );

    // 2026-12-01 identity stitch + 2026-12-02 intent-click fix. ONE capture-phase click handler (bound once, so nothing double-fires):
    //  1) same-site /go/* and /triage links: set a 2-minute /go cookie ph_stitch=<distinct_id>|<session_id>|<click_id>, so the
    //     server go_click / triage_click joins this page's $pageview session (ids never ride in the redirect URL);
    //     every /go link gets ?from=. Plain /triage links are NOT rewritten (2026-12-08): they open the on-site /triage page.
    //  2) client-side go_click (triage_click for triage) for those links and for same-site /send-your-bill links, sent over
    //     sendBeacon BEFORE navigation with { cta, from, source: "client", click_id }. The server /go capture stays and is
    //     tagged source: "server" with the same click_id (client_click_id), so the pair of one click is easy to dedupe.
    //  If PostHog has not finished loading, nothing is sent from the browser and the server /go event still fires.
    if (!window.__phIntentBound) {
      window.__phIntentBound = true;
      var lastIntentAt = 0, lastIntentKey = "";
      document.addEventListener("click", function (ev) {
        try {
          var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
          if (!a || !window.posthog || !posthog.__loaded) return;
          var u = new URL(a.href, location.href);
          if (u.host !== location.host) return;
          // 2026-12-08: plain same-site /triage links now open the on-site /triage scope page (no /go/triage hop to the calendar).
          // They still log a client-side triage_click below; the link itself is never rewritten.
          var go = u.pathname.match(/^\/go\/([a-z0-9-]+)\/?$/i);
          var triagePage = /^\/triage\/?$/.test(u.pathname) && !/^\/triage\/?$/.test(location.pathname);
          var bill = /^\/send-your-bill\/?$/.test(u.pathname) && !/^\/send-your-bill\/?$/.test(location.pathname);
          if (!go && !bill && !triagePage) return;
          var from = u.searchParams.get("from") || a.getAttribute("data-ph-from") || (location.pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "-") || "home");
          var did = posthog.get_distinct_id && posthog.get_distinct_id();
          var ssid = posthog.get_session_id && posthog.get_session_id();
          var cid = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
          if (go) {
            // short-lived first-party cookie scoped to /go, so the ids never ride along to the off-site redirect target.
            if (did) document.cookie = "ph_stitch=" + encodeURIComponent(did + "|" + (ssid || "") + "|" + cid) + "; Path=/go; Max-Age=120; SameSite=Lax; Secure";
            if (!u.searchParams.get("from")) u.searchParams.set("from", from);
            // 2026-12-15: also append ph_did/ph_sid query params so /go can stitch when the
            // cookie path is unavailable. /go never forwards them to the redirect destination.
            // PostHog not loaded / opted out: leave the link unchanged (handler returned above when !__loaded).
            if (did && !(typeof posthog.has_opted_out_capturing === "function" && posthog.has_opted_out_capturing())) {
              u.searchParams.set("ph_did", did);
              if (ssid) u.searchParams.set("ph_sid", ssid);
            }
            a.href = u.toString();
          }
          var key = u.pathname;
          var now = Date.now();
          if (key === lastIntentKey && now - lastIntentAt < 1000) return;
          lastIntentKey = key; lastIntentAt = now;
          var intentSlug = go ? go[1].toLowerCase() : triagePage ? "triage" : "send-your-bill";
          var intentPriced = GO_PRICES[intentSlug] || null;
          var intentUtm = function (k) { return u.searchParams.get(k) || new URLSearchParams(location.search).get(k) || ""; };
          posthog.capture((go && /^triage$/i.test(go[1])) || triagePage ? "triage_click" : "go_click", {
            cta: a.getAttribute("data-ph-cta") || (go ? go[1].toLowerCase() : triagePage ? "triage" : "send-your-bill"),
            slug: intentSlug,
            product: intentSlug,
            price: intentPriced ? intentPriced[0] : bill ? 0 : null,
            price_currency: "USD",
            billing: intentPriced ? intentPriced[1] : bill ? "once" : null,
            from: from,
            source: "client",
            via: "client_cta",
            click_id: cid,
            page: location.pathname,
            utm_source: intentUtm("utm_source"),
            utm_medium: intentUtm("utm_medium"),
            utm_campaign: intentUtm("utm_campaign"),
            utm_content: intentUtm("utm_content"),
            utm_term: intentUtm("utm_term"),
            referrer: (document.referrer || "").slice(0, 500),
            href: u.origin + u.pathname
          }, { send_instantly: true, transport: "sendBeacon" });
        } catch (e) {}
      }, true);
    }
  } catch (e) {}
})();
