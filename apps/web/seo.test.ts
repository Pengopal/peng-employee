// @vitest-environment node
import { readFileSync } from 'node:fs';
import { GUIDES } from '@peng/shared/guides';
import { describe, expect, it } from 'vite-plus/test';
import { pageHtml, seoPages, sitemapXml, SITE } from './seo.ts';

const INDEX = `<!doctype html><html><head>
<meta name="description" content="Old description" />
<title>Old title</title>
</head><body><div id="root"></div></body></html>`;

describe('seoPages', () => {
  const pages = seoPages();
  const paths = pages.map((p) => p.path);

  it('lists the home page, the guides index and every guide', () => {
    expect(paths).toContain('/');
    expect(paths).toContain('/guides');
    for (const g of GUIDES) expect(paths).toContain(`/guides/${g.slug}`);
    expect(pages).toHaveLength(GUIDES.length + 2);
  });

  it('never lists plans, the plan form or the API', () => {
    expect(paths.some((p) => p.startsWith('/plan') || p.startsWith('/api'))).toBe(false);
  });

  it('gives every page its own title and a file the asset server finds without a redirect', () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(pages.find((p) => p.path === '/')?.file).toBe('index.html');
    expect(pages.find((p) => p.path === '/guides')?.file).toBe('guides.html');
    const g = GUIDES[0]!;
    expect(pages.find((p) => p.path === `/guides/${g.slug}`)?.file).toBe(`guides/${g.slug}.html`);
  });
});

describe('pageHtml', () => {
  it('sets the title, description and canonical link, and escapes them', () => {
    const html = pageHtml(INDEX, {
      path: '/guides/x',
      file: 'guides/x.html',
      title: 'Quotes & "estimates" <fast>',
      description: 'Write a quote & send it',
    });
    expect(html).toContain('<title>Quotes &amp; &quot;estimates&quot; &lt;fast&gt;</title>');
    expect(html).toContain('<meta name="description" content="Write a quote &amp; send it" />');
    expect(html).toContain(`<link rel="canonical" href="${SITE}/guides/x" />`);
    expect(html).toContain(`<meta property="og:url" content="${SITE}/guides/x" />`);
    expect(html).not.toContain('Old title');
    expect(html).not.toContain('Old description');
  });

  it('gives the home page a canonical link with a trailing slash', () => {
    const html = pageHtml(INDEX, {
      path: '/',
      file: 'index.html',
      title: 'Home',
      description: 'd',
    });
    expect(html).toContain(`<link rel="canonical" href="${SITE}/" />`);
  });
});

describe('sitemapXml', () => {
  it('lists every page by its full address', () => {
    const xml = sitemapXml(seoPages());
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain(`<loc>${SITE}/</loc>`);
    expect(xml).toContain(`<loc>${SITE}/guides</loc>`);
    expect(xml.match(/<url>/g)).toHaveLength(GUIDES.length + 2);
  });
});

describe('robots.txt', () => {
  const robots = readFileSync(new URL('./public/robots.txt', import.meta.url), 'utf8');

  it('allows the site, keeps crawlers out of the API and points to the sitemap', () => {
    expect(robots).toMatch(/^User-agent: \*$/m);
    expect(robots).toMatch(/^Disallow: \/api\/$/m);
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });
});
