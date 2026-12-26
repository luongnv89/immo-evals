/**
 * Service UI configuration — the contract with meta-app (issue #77/#81,
 * meta-app/dev-docs/report-workflow.md).
 *
 * BEFORE DEPLOYING: set apiBase to the production meta-app origin.
 * For local dev, override ad hoc with ?api=http://127.0.0.1:8000 in the page
 * URL (persisted in localStorage under "immoEvalsApiBase" until ?api=reset).
 */
window.IMMO_EVALS_CONFIG = {
  serviceId: "bien-evaluator",
  // meta-app on LGram, exposed tailnet-only via `tailscale serve` (HTTPS,
  // Let's Encrypt cert, no public port, no funnel) since 2026-12-26. Works
  // from any tailnet device; off-tailnet visitors get the graceful "service
  // unavailable" error path in evaluate.js.
  apiBase: "https://lg-montimage.taildca982.ts.net",
  pagesBaseUrl: "https://luongnv.com/immo-evals",
};
