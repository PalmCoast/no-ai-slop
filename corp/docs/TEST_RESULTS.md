# Verification results — December 14, 2026

## Executed

| Check | Result |
| --- | --- |
| Corporate `npm test` | 226 passed across 28 suites. Includes assessment validation and submission, calculator edge cases, evidence, commercial/metadata consistency, redirects and the mocked signed Stripe webhook. |
| Corporate `npm run build` | TypeScript, Vite and static prerender passed; 30 distinct HTML pages plus 404 and generated redirects/sitemaps. |
| First Deploy `npm test` | 99 passed. `node scripts/check-deploy-jsonld.mjs` and `npm run build:functions` passed. Function bundle rebuild left no tracked changes. |
| Browser, both sites | Corporate navigation, links and headings, desktop/mobile layout (320–480 and desktop), keyboard menu, calculator and scenario outputs, required-field focus, simulated failed assessment then successful retry, confirmation noindex and sample download. First Deploy prototype/enterprise journeys rendered separately, including no-JavaScript discovery. |
| Checkout | Existing live hosted price was read as $2,500 one time during baseline review. Final local click targeted the same Stripe link and campaign. Request intercepted before checkout. No charge or sandbox transaction. |
| Dependency review | React Router updated within major. `npm audit --omit=dev --package-lock-only` reports 2 existing high package findings, down from 4; full lockfile reports 29, down from 31. See [security review](SECURITY_REVIEW.md). |

Browser verification initially found mobile header overlap and a clipped CTA, inaccessible custom error feedback, and two Lighthouse accessibility findings. The branch fixed the layout and form errors and improved link contrast/decoration. Browser recheck passed; final Lighthouse accessibility score was 100 on each audited page. This is not a full WCAG audit.

## Mobile Lighthouse lab measurements

Lighthouse 13.8.0, single mobile navigation per page. Baseline is the live homepage; final is a local gzip-enabled static build. Same tool and categories, different hosting, TLS/compression and runtime integrations, so this is not a controlled production comparison.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | FCP |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Live homepage before | 96 | 100 | 100 | 100 | 2.6 s | 0 | 10 ms | 1.6 s |
| Built homepage after | 97 | 100 | 100 | 100 | 2.6 s | 0 | 20 ms | 1.4 s |
| Built assessment after | 97 | 100 | 100 | 100 | 2.6 s | 0 | 20 ms | 1.4 s |
| Built consult after | 97 | 100 | 100 | 100 | 2.6 s | 0.001 | 0 ms | 1.4 s |

The lab LCP missed the 2.5 s target by about 0.1 s. Lab CLS was within the 0.1 target. TBT is not INP; field INP, LCP and CLS were not measured. An initial uncompressed localhost run scored lower (84–89 performance); the final environment enables gzip so transferred JavaScript and CSS are closer to production.

## Not validated end to end

The static preview cannot run Netlify functions, reproduce production redirects/headers, confirm receipt in the Forms dashboard or send calendar or PostHog events. Form POSTs were intercepted with synthetic data; client-side duplicate-submit protection does not make separate requests idempotent. `/api/buzz` uses its built-in fallback preview data. First Deploy external requests were intentionally blocked, producing expected console fetch errors. No live form data, credentials, purchase, calendar booking or intrusions were attempted. Stripe sandbox credentials were not available locally. Pre-release checks are in [Deployment plan](DEPLOYMENT_PLAN.md).
