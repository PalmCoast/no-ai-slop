# Rollback

The implementation adds no schema migration, replaces no provider, and changes no Stripe IDs, webhook destinations, or production secrets. The new form registration is additive.

1. Before release, record the published deploy ID and Git SHA on each site. Reviewed baseline revisions were `53273beff565eea296319b9f15a87ce0739faace` for corporate and `ecfe5842ad53a58cdebc3e88ecc96bf61d6fb571` for First Deploy. Use the actual immediately preceding good deploy at release.
2. Roll back the affected site if checkout becomes unreachable, the form fails or loses delivery, canonical sales pages return an error, or evidence/privacy behavior is materially wrong. If First Deploy links to a removed corporate route in a future release, roll it back first or retain a safe corporate landing on that path.
3. With release-owner approval, republish the previous successful deploy from the Netlify deploy dashboard. Then revert only the offending merge/squash commit(s) via a reviewed Git PR; don’t force-push `main`. Verify the next Git deploy does not reintroduce the regression.
4. Recheck homepage CTA, checkout target, `/triage`, existing forms and redirects, main page status and analytics. Preserve any valid submissions and payments from the release window, reconcile them in the provider dashboards, and handle intake records according to the agreed retention policy. A site rollback does not undo external charges, delete submissions or revoke a webhook.
5. Record affected URLs, deploy IDs, event gaps and what was checked, without attaching customer data. Fix and rerun the acceptance checks before requesting another release.
