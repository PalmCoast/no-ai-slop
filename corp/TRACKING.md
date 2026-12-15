# Tracking — agenthiveinc.com (PostHog project 598301)

PostHog loads via `/ph.js` (deferred) on every React page. Internal/QA traffic
is skipped before init (`__PH_SKIP`, `ah_noanalytics=1` cookie, webdriver/QA
user agents) and on the server (`isInternalTraffic` in `shared/go-gate.ts`).
Do not remove those guards.

## Attribution captured on every visitor

On first load, `ph.js` reads UTMs from the URL and registers them as super
props (attached to every event) and session props, plus person properties:

- `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`
- `$referrer` (document.referrer), `landing_page` (first pathname)
- First-touch copies persist in `localStorage` (`ah_first_touch`) and ride
  along as `utm_source_first` / `utm_campaign_first`.
- `site` (hostname) and `project` ("598301") are always registered.
- `$pageview` uses `capture_pageview: "history_change"`, so SPA navigations
  and UTM/referrer changes are captured with PostHog's own `$current_url`,
  `$referrer`, and `utm_*` parameters.

Buy links keep the existing plumbing: `/go/<slug>` hops (302 via
`netlify/functions/go.ts`) and `public/assets/buy-link-helper.js` append
`client_reference_id` + UTMs to `buy.stripe.com` Payment Links. Prices below
are the advertised amounts that link charges.

## Events

| Event | Fires when | Source | Key props |
| --- | --- | --- | --- |
| `$pageview` | Every route load/navigation | Client (`ph.js`) | UTMs/referrer as super props above |
| `cta_click` | Any link with `data-ph-cta`, any `/go/*` or `buy.stripe.com` link, `tel:`/`mailto:`/booking links | Client | `kind` (checkout/booking/call/nav/pricing/inquiry/assessment/prototype…), `cta`, `from`, `label`, `href`, `page`, `product`, `price`, `price_currency`, `billing`, `utm_*`, `referrer` |
| `buy_click` | Click on a buy link (helper-decorated Stripe links) | Client (`buy-link-helper.js`) | `product`, `price`, `price_currency`, `billing`, `lead_id`, `utm_*`, `referrer`, `href`, `page` |
| `buy_click` | POST confirm on the `/go/*` interstitial only | Server (`go-gate.ts`) | `slug`, `product`, `price`, `price_currency`, `billing`, `from`, UTMs, `page`, gateway identity props |
| `go_click` | Same-site `/go/*` and `/send-your-bill` link click (pair with server `go_click` via `click_id`) | Client + server | `slug`/`product`, `price`, `from`, `click_id` (client), `utm_*`, `page`, `source` (`client`/`server`) |
| `triage_click` | Free triage booking intent: `/go/triage` hop or on-site `/triage` link (pair with server `triage_click` via `click_id`). Off-site calendar links fire `cta_click` with `kind=booking` instead. | Client + server | `slug="triage"`, `product`, `price` (0), `from`, `click_id`, `utm_*`, `page` |
| `assessment_begin` | First interaction with the `/assessment` form | Client | `from` (attribution slot), `page`, `product="assessment"`, `price` (0), `utm_*`, `referrer` |
| `assessment_submit` | Successful `/assessment` submit (Netlify Forms `ai-spend-assessment`) | Client | Same as `assessment_begin` |
| `bill_form_submit` | Successful `/send-your-bill` upload | Client | `from`, `page`, `product="bill-review"`, `price` (0), `utm_*`, `referrer`, `has_file`, `is_test` (never the file or email) |
| `finops_calculator_engaged` | First input change in the FinOps calculator | Client | `page`, `$current_url` |
| `estimator_engaged` | First interaction with the leak estimator | Client | `page` |
| `estimator_complete` | Estimator has providers + spend chosen (once) | Client | `page`, `providers` (count), `spend_band`, `leak_count` |
| `estimator_cta_click` | Estimator "carry this into the assessment" click | Client | `page`, `providers`, `spend_band`, `leak_count`, `from="estimator"` |

Notes:

- Client and server `go_click`/`triage_click` for one click share `click_id`
  (the browser sends it as `click_id`; the server echoes it as
  `client_click_id`). Dedupe on that pair; do not sum the two sources.
- `price` is `null` when a slug/product has no fixed advertised price.
- No event sends form field values, email addresses, file contents, or
  estimator free text. The estimator summary travels to `/assessment` in
  `sessionStorage` only and is prefilled into the optional billing-summary
  field for the visitor to review before submitting.
