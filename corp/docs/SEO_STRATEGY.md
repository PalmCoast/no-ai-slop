# Enterprise organic search strategy

The four new AgentHive topic pages cover ten commercial intents. Each page answers a different buyer question, describes what the work looks like, and leads to one assessment. The intent map is a content hypothesis based on the offers and existing guide inventory, not keyword-volume or ranking research.

| Corporate destination | Commercial intents | Decision the page supports |
| --- | --- | --- |
| `/ai-finops` | AI FinOps consulting; AI spend audit; LLM cost optimization | Can we assign the increase to a workflow, and which change will reduce cost without discarding useful work? |
| `/ai-spend-governance` | AI spend governance; AI cost allocation; AI agent governance | Who owns each charge, limit, and exception, and how should teams share costs? |
| `/ai-agent-reliability` | AI agent reliability; AI agent observability | Can we tell when the workflow failed, missed a run, or quietly changed behavior? |
| `/fractional-ai-ops` | Fractional AI operations; AI pilot-to-production | What does it take to own this workflow in production, and what work would a recurring operator take on? |

`/consult` owns the specific sprint purchase intent; `/concierge` owns the specific managed retainer purchase intent. `/assessment` owns qualification and intake. `/trust` and `/evidence` support diligence. `/labs` is a product directory, not a fifth enterprise landing page. The company homepage should link the four topic pages by name. Each topic links the others, the assessment, the appropriate offers, and Trust.

## What goes where

- **AgentHive:** Enterprise service pages, qualification, terms of service scope, customer-approved enterprise cases, trust, and evidence. Keep one public price and contract-terms source per offer. Place examples in Evidence and identify synthetic data explicitly in copy, headings, and any machine-readable description.
- **First Deploy AI:** Prototype/build-led search, including workflow builds, an AI receptionist, and business website chat. Blog posts and technical guides are distinct informational intent; they can remain where they are while pointing buyers to AgentHive. Don't duplicate the commercial topic text or apply one redirect to all guides. For example, specific [spend review](https://firstdeploy.ai/ai-spend-review-for-finance/), [agent governance](https://firstdeploy.ai/ai-agent-governance-for-teams/), and [pilot rollout](https://firstdeploy.ai/ai-pilot-to-production/) guides can each cite the relevant AgentHive topic.
- **Migration:** First Deploy offer duplicates such as `/consult` should 301 directly to the equivalent corporate destination once it’s live. Replace incoming First Deploy links to those duplicates with direct links. Remove redirected URLs from First Deploy’s sitemap and keep unrelated product and guide URLs intact. A URL that still serves useful distinct content should stay self-canonical instead of being canonicalized across domains.

## Publish and verify

1. Reuse `ENTERPRISE_TOPICS` as the route and metadata source. Give each route one self-canonical URL, title, description, H1, and crawlable prerendered body. Generate sitemap and route serving rules with the rest of the corporate site. For `/labs`, use a title and description about the product catalog, independent of enterprise keywords.
2. Check prerendered HTML and the Netlify route rules before publishing. Check that the canonical path returns `200`, any supported slash variant points to or identifies the canonical path, navigation works after hydration, sitemap entries contain no redirects, and unrelated URLs still resolve as expected.
3. Keep the company entity consistent in website markup and `llms.txt`; distinguish the company, founder, and First Deploy AI offering. Use schema only for claims the page states. A skill badge, code sample, or illustrative report is not a testimonial or an enterprise performance result.
4. After release, confirm which URLs search engines index. Compare impressions and queries by canonical route, track assessment starts and completions using existing attribution where available, and review qualified inquiries by topic. If a guide and service page surface for the same query, compare the actual visitor intent before redirecting or rewriting either one.
