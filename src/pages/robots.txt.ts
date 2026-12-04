import type { APIRoute } from 'astro';
import { withBase } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const isProductionDomain = site?.hostname === 'rawtik.cz';

  if (!isProductionDomain) {
    return new Response('User-agent: *\nDisallow: /\n', {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  }

  const sitemapPath = withBase('/sitemap-index.xml');
  const sitemapUrl = site ? new URL(sitemapPath, site).toString() : sitemapPath;

  const body = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
