import type { APIRoute } from 'astro';
import { site as data } from '../data/site';
import { langs, localePath, defaultLang } from '../data/i18n';

// Each page is listed once per language, with hreflang links to all of its translations.
const pages = ['/'];

export const GET: APIRoute = ({ site }) => {
  const url = (lang: (typeof langs)[number], path: string) => new URL(localePath(lang, path), site);
  const entries = pages.flatMap((p) =>
    langs.map((lang) =>
      [
        `  <url>`,
        `    <loc>${url(lang, p)}</loc>`,
        `    <lastmod>${data.updated}</lastmod>`,
        ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, p)}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(defaultLang, p)}"/>`,
        `  </url>`,
      ].join('\n'),
    ),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
