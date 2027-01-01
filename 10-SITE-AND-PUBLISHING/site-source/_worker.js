// Advanced-mode Pages worker for ai-writings.pages.dev.
//
// - /api/* is proxied to the ai-writings-api Worker (site/api-worker in this
//   repo), which serves the JSON the root frontend fetches same-origin.
//   A pages.dev hostname cannot take a Workers route, hence this proxy.
// - Everything else is served from the static assets exactly as before.
//
// Deployed 2026-12-28 together with the first ai-writings-api deployment.
// Keep this file in the site/ root when redeploying the Pages project:
// without it, /api/* falls through to the SPA shell and the root page
// fails with "The server responded with HTML instead of JSON".
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      url.hostname = 'ai-writings-api.casey-digennaro.workers.dev';
      url.protocol = 'https:';
      url.port = '';
      return fetch(new Request(url.toString(), request));
    }
    return env.ASSETS.fetch(request);
  },
};
