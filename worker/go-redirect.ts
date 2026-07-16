/**
 * CounterSpace /go/ affiliate redirect Worker.
 *
 * Route: counterspace.example.com/go/*  (configure in wrangler.toml)
 * KV namespace GO_LINKS: slug -> destination URL (tagged affiliate URL).
 * Synced from Sanity merchantLink documents by a scheduled GitHub Action.
 *
 * COMPLIANCE:
 * - Amazon links are NEVER routed here — Amazon's Operating Agreement
 *   prohibits cloaked/masked links. Amazon anchors use direct tagged URLs.
 *   The sync script must refuse to insert amazon.* destinations (guarded
 *   below too, defense in depth).
 * - Redirects are 302 (not 301) so link updates propagate immediately and
 *   nothing caches a stale merchant URL.
 * - No PII: the click event records slug + referer path only. No IP storage,
 *   no user agent, no cookies.
 */

export interface Env {
  GO_LINKS: KVNamespace;
  PLAUSIBLE_DOMAIN?: string; // e.g. "counterspace.example.com"
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const slug = url.pathname.replace(/^\/go\//, '').replace(/\/$/, '');

    if (!slug) return Response.redirect(new URL('/', url).toString(), 302);

    const destination = await env.GO_LINKS.get(slug);

    if (!destination) {
      // Unknown slug — send to homepage rather than a dead end.
      return Response.redirect(new URL('/404/', url).toString(), 302);
    }

    // Defense in depth: never cloak Amazon (ToS) and never redirect off-https.
    const dest = new URL(destination);
    if (dest.protocol !== 'https:' || /(^|\.)amazon\./i.test(dest.hostname)) {
      return Response.redirect(new URL('/', url).toString(), 302);
    }

    // Fire-and-forget click event (no PII).
    if (env.PLAUSIBLE_DOMAIN) {
      ctx.waitUntil(
        fetch('https://plausible.io/api/event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'go_redirect',
            url: request.url,
            domain: env.PLAUSIBLE_DOMAIN,
            props: { slug, referer: request.headers.get('referer') ?? 'direct' },
          }),
        }).catch(() => {})
      );
    }

    return Response.redirect(destination, 302);
  },
} satisfies ExportedHandler<Env>;
