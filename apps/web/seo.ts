import { GUIDES } from '@peng/shared/guides';
import { en } from './src/copy/en.ts';

/**
 * Search pages. The site is a single-page app, so the build writes one HTML file per public page with its own
 * title, description and canonical link (see the seo-pages plugin in vite.config.ts), plus sitemap.xml.
 * Plans and the plan form are never listed: plans are private links, and /plan/* is noindex in public/_headers.
 */
export const SITE = 'https://employee.pengopal.com';

export interface SeoPage {
  /** The address, without the host. */
  path: string;
  /** The file in dist the asset server sends for that address without a redirect. */
  file: string;
  title: string;
  description: string;
}

export function seoPages(): SeoPage[] {
  return [
    {
      path: '/',
      file: 'index.html',
      title: `${en.app.name}: ${en.app.tagline.toLowerCase()}`,
      description:
        'Find out who to hire first, what each role earns in your town and what a year of it costs you, from government wage data.',
    },
    {
      path: '/guides',
      file: 'guides.html',
      title: `${en.guides.title} | ${en.app.name}`,
      description: en.guides.lead,
    },
    ...GUIDES.map((g) => ({
      path: `/guides/${g.slug}`,
      file: `guides/${g.slug}.html`,
      title: `${g.title} | ${en.app.name}`,
      description: g.summary,
    })),
  ];
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The built index.html with this page's title, description, canonical link and Open Graph tags. */
export function pageHtml(indexHtml: string, page: SeoPage): string {
  const url = `${SITE}${page.path}`;
  const title = escape(page.title);
  const description = escape(page.description);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${en.app.name}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
  ].join('\n    ');
  return indexHtml
    .replace(/\s*<meta\s+name="description"[^>]*>/, '')
    .replace(/<title>[\s\S]*?<\/title>/, head);
}

export function sitemapXml(pages: SeoPage[]): string {
  const urls = pages.map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
