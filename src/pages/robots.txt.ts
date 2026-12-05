import type { APIRoute } from 'astro';

// One wildcard rule: search engines, AI search crawlers (OAI-SearchBot, Claude-SearchBot,
// PerplexityBot) and user-triggered agents are all welcome. Add named groups here only for a
// deliberate exception, such as opting out of model training (GPTBot, ClaudeBot, Google-Extended).
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *
Allow: /

Sitemap: ${new URL('sitemap.xml', site)}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
