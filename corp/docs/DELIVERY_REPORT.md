# AgentHive enterprise website delivery

The corporate site now leads with a $0 AI Spend Assessment and offers a direct, one-time $2,500 Agent Audit & Stabilization Sprint. The $3,500/month Fractional AI Operations Retainer is an inquiry with scoped coverage, not a second checkout forced into the funnel. First Deploy names AgentHive as the enterprise provider and keeps its working-prototype path separate.

## What changed

| Area | Corporate | First Deploy upstream |
| --- | --- | --- |
| Offer and positioning | `shared/commercial.ts`, `Home.tsx`, `Consult.tsx`, `Concierge.tsx`, `VsHiring.tsx`, `About.tsx`, `Layout.tsx`, related brand and FAQ modules. | `site/index.html`, `site/consult.html`, `site/about.html` and existing guides link to the right audience. |
| Assessment and evidence | `Assessment.tsx`, confirmation, `shared/assessment.ts`, static Forms definition; `FinOpsCalculator.tsx` and pure math module; `Evidence.tsx`, typed catalog and sample report; `Trust.tsx`, `Labs.tsx`. | Prototype CTA and intake stay on the existing flow, enterprise booking uses the existing calendar. |
| Discovery and accessibility | `EnterpriseTopic.tsx`, `enterpriseTopics.ts`, `seo.ts`, static generator, `llms.txt`, public sitemap, browser metadata, The Buzz positioning, form and mobile controls. | Updated page metadata and schema, `llms.txt`, `llms-full.txt`, and sitemaps. |
| Security and analytics | React Router patch, defensive link filtering for The Buzz, qualified event taxonomy, procurement gaps and release checks. | No auth, checkout, Stripe webhook or API changes. |

The PR **Files changed** views are the full created/modified file inventory. [Website audit](WEBSITE_AUDIT.md) records original findings, [Implementation plan](IMPLEMENTATION_PLAN.md) records route and integration inventory and ongoing work, and [Test results](TEST_RESULTS.md) distinguishes actual lab, browser and mocked checks from untested provider settings.

## Website scorecard

Editorial assessments are qualitative, not test scores. Lab scores are observations, not estimates of field performance.

| Dimension | Before | Review branch |
| --- | --- | --- |
| Enterprise credibility | Limited proof and broad app-count claims. | Named operator, inspectable work and issuer-linked training; still needs approved enterprise case studies. |
| Brand consistency | Flagship and First Deploy partly competed for the same audience. | Clear corporate, delivery, prototype, portfolio and research roles. |
| Conversion strategy | Hard purchase and prototype intake competed with an enterprise review. | Free assessment first, paid checkout still immediate, differentiated retainer inquiry. Business uplift has not been measured. |
| Technical architecture | Static prerendering and live Netlify integrations already work. | Same architecture, additive routes and form registration; preview provider checks outstanding. |
| Security | Basic headers and signed payments, with unverified procurement controls. | Improved intake guidance and safer URL handling; dependency findings and existing runtime controls need follow-through. |
| SEO | Live homepage 100 in Lighthouse, diffuse search intent. | Built homepage 100; distinct topics, static content and canonicals. No indexing or ranking gain claimed. |
| Accessibility | Live homepage 100 in Lighthouse. | Three audited pages 100; manual menu/validation checks pass. No conformance certification. |
| Performance | Live homepage 96, LCP 2.6 s. | Gzip preview homepage 97, LCP 2.6 s. Field INP unknown. |
| Commercial clarity | Price visible, contradictory commitment language. | Three clearly priced offers; neutral copy until the signed agreement is identified. |
| Maintainability | Pricing and positioning repeated across routes and brands. | Shared corporate catalog, structured route metadata, regression tests and an operational runbook; static editorial text remains contract-tested. |

## Release status and next decisions

Neither branch was merged or deployed to production. Follow [Deployment](DEPLOYMENT_PLAN.md) and [Rollback](ROLLBACK_PLAN.md). Confirm the signed retainer agreement (month-to-month from the first month vs. three-month initial term), Forms access and delivery, privacy and legacy bill handling, and Stripe sandbox readiness. Gather authorized case-study evidence before publishing any customer outcome. The [Owner review](OWNER_REVIEW.md) contains the procurement checklist and unresolved evidence.
