# Conversion tracking

The site uses its existing PostHog project. Browser autocapture and session recording remain off. Form values, uploaded bills, and calculator values are not event properties. Do not put personal data in query strings or campaign tags.

| Question | Signal | How to count it |
| --- | --- | --- |
| Which homepage CTA leads to next steps? | `cta_click`, `page=/`, `cta`, `kind`, `from` | Compare first-party slots such as `home-hero`, `home-pricing`, `home-close`. A click is not a lead. |
| Do prospects start and complete the form? | `assessment_begin`, `assessment_submit` | Once per mounted form for first edit, once after a successful HTTP response. Distinguish accepted browser POST from a verified lead in Netlify Forms. No-JavaScript submissions lack browser events. |
| Do visitors use the calculator? | `finops_calculator_engaged` | First input or scenario edit per page render. Analyze CTA clicks separately via `from=calculator`. |
| Which pricing pages do visitors see? | `$pageview` on `/consult` or `/concierge`; `cta_click` with `kind=pricing` for tagged pricing links | Count pageviews separately from navigation clicks. |
| Does evidence support the journey? | `$pageview` on `/evidence`; `cta_click` for tagged evidence links | Do not interpret a pageview as an approved customer reference or a downloaded report. |
| Do visitors request retainer details? | `cta_click` with `cta=retainer-inquiry`; `assessment_submit` from retainer slots | A retainer CTA click or assessment submit is not a signed contract. |
| Do visitors try to book? | `cta_click` for calendar links; legacy `triage_click` for tracked legacy paths | Booking intent only. Enterprise bookings are not verified by a calendar webhook. Reconcile confirmed bookings against the calendar until a verified source is approved. |
| Is Stripe checkout attempted? | `cta_click` for `/go/sprint`, legacy `go_click` | Do not sum `cta_click` and `go_click`. The legacy intent event may appear on both client and server; deduplicate by shared click ID when present. |
| Did payment complete? | Existing Stripe webhook emits `paid` only for accepted paid Checkout Sessions | Use the signed webhook session as source of truth. Do not count client redirect or thank-you views as purchases. Reconcile Stripe on webhook failures. |

Use the existing pageview acquisition data for traffic attribution and the assessment’s allowlisted `from` value for on-site placement. Review first-touch and last-touch definitions before publishing results. Keep Deploy Preview and Stripe sandbox data out of production reports. Provider delivery, retention, access and consent settings remain owner checks.
