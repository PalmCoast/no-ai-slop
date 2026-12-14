# AgentHive enterprise implementation

| Priority | Implemented | Release or follow-through |
| --- | --- | --- |
| P0 commercial and trust | Assessment-first home and navigation, preserved direct sprint checkout, shared catalog, explicit sprint scope and exclusions, neutral retainer terms and Trust & Security. | Confirm controlling agreement, assessment routing and the bill pipeline with the owner. |
| P1 revenue and credibility | Browser-only FinOps calculator, typed evidence catalog and illustrative download, issuer-linked founder training, application portfolio, conversion taxonomy and two distinct First Deploy journeys. | Verify provider delivery and analytics in a nonproduction deploy. Gather authorized enterprise results. |
| P2 discovery and quality | Four substantive enterprise topic pages, static HTML and metadata, updated sitemap and `llms.txt`, responsive menu and form validation. | Verify crawl coverage after release. Measure field Core Web Vitals with sufficient traffic. |
| P3 ongoing operations | Release and rollback playbooks, security and procurement inventory, backlog below. | Assign owners and measure a post-release baseline before starting experiments. |

## Architecture and preservation

- `corp` keeps React, Vite, the Netlify site, build-time React prerender and Netlify Forms. Shared offer values are in `shared/commercial.ts`; purchase route, product IDs, Stripe webhook and paid reconciliation are unchanged. The form registers separately from bill upload and uses existing infrastructure; it neither uploads files nor requests credentials.
- `shared/seo.ts` centralizes metadata and indexes. `scripts/write-route-html.ts` renders the same React pages crawler and browser users see, and generates `_redirects` and sitemaps. `public/llms.txt` is an editorial snapshot with a commercial consistency test. No new framework, CMS or paid provider.
- `/triage` remains the direct prototype intake; `/go/triage` remains the existing calendar redirect. `/send-your-bill` remains a separate bill-only service. Corporate apps, subdomains, ads and readiness routes are not removed. Portfolio links live on `/labs` or `/rankings`, not in the primary sales path. First Deploy lives in its separate upstream.

## Route and integration inventory

| Area | Paths and boundaries |
| --- | --- |
| Corporate enterprise | `/`, `/assessment`, `/assessment/thanks` (noindex), `/consult`, `/concierge`, `/concierge/vs-hiring`, `/trust`, `/evidence`, `/ai-finops`, `/ai-spend-governance`, `/ai-agent-reliability`, `/fractional-ai-ops`; sample under `/samples/`. |
| Corporate legacy and editorial | `/about`, `/buzz`, `/disclosure`, `/triage`, `/send-your-bill`, `/build`, `/readiness`, `/post-quantum`, `/labs` (application portfolio), `/rankings`, `/bot-lock`, `/sonaris`; five build-first guides and existing static guides; `/ads` and retired routes keep their redirects. `dist/_redirects` and `netlify.toml` record exact aliases. |
| Corporate functions | `/go/:name` and `/api/stripe/webhook` for checkout attribution; `/api/proto`, `/api/ads-intake` and Forms for intake; `/api/buzz`, `/api/rank`, `/api/refresh` and scheduled Buzz/rank/prototype follow-up. Edge analytics filter and PostHog remain. |
| First Deploy AI | `/` and `/triage` for prototype intake, `/consult` for enterprise delivery; guides, bill intake, offers, Freight Ops and `/deploy/` stay available. Root `netlify.toml`, `site/_redirects` and `functions-src/` define public routes. `/go/:name`, `/go-stats`, `/api/stripe/webhook`, `/deploy/preview/:id`, `/api/deploy/{generate,status,kit,chat,checkout,checkout-status,download}` remain unchanged. |

## P3 backlog

1. Reconcile category, service links and boilerplate on Google Business Profile, LinkedIn, Clutch, GoodFirms and other linked listings after release approval. No external listings were changed in this branch.
2. Publish useful research on The Buzz: cost per successful workflow, when retry caps help, and how to measure routing quality. Separate illustrative examples from approved field evidence and link each article to one relevant service.
3. Measure assessment-to-qualified, qualified-to-paid, paid-to-retainer, and checkout-to-signed-payment conversion. Review routing, lead response times, and deployment regressions before testing CTA copy or form refinements.
4. Monitor form delivery, payment event reconciliation, runtime error rates, sitemap coverage and mobile Web Vitals. Assign escalation and retention owners before introducing another monitoring tool.
