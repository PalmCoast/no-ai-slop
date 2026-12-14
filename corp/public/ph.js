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
          posthog.capture(
            "cta_click",
            {
              kind: kind,
              cta: cta || (m ? m[1] : kind === "booking" ? (/^mailto:/i.test(href) ? "email" : "calendly") : kind === "call" ? "phone" : "stripe"),
              from: a.getAttribute("data-ph-from") || (enterpriseKind ? "" : u.searchParams.get("from")) || "",
              label: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80),
              href: u.protocol === "mailto:" || u.protocol === "tel:" ? u.protocol + u.pathname : u.origin + u.pathname + u.hash,
              page: location.pathname,
              utm_source: u.searchParams.get("utm_source") || "",
              utm_medium: u.searchParams.get("utm_medium") || "",
              utm_campaign: u.searchParams.get("utm_campaign") || "",
              utm_content: u.searchParams.get("utm_content") || "",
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
            a.href = u.toString();
          }
          var key = u.pathname;
          var now = Date.now();
          if (key === lastIntentKey && now - lastIntentAt < 1000) return;
          lastIntentKey = key; lastIntentAt = now;
          posthog.capture((go && /^triage$/i.test(go[1])) || triagePage ? "triage_click" : "go_click", {
            cta: a.getAttribute("data-ph-cta") || (go ? go[1].toLowerCase() : triagePage ? "triage" : "send-your-bill"),
            slug: go ? go[1].toLowerCase() : triagePage ? "triage" : "send-your-bill",
            from: from,
            source: "client",
            via: "client_cta",
            click_id: cid,
            page: location.pathname,
            href: u.origin + u.pathname
          }, { send_instantly: true, transport: "sendBeacon" });
        } catch (e) {}
      }, true);
    }
  } catch (e) {}
})();
