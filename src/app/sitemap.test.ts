import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const APP_DIR = __dirname;
const SITEMAP = join(APP_DIR, '..', '..', 'public', 'sitemap.xml');
const SITE_URL = 'https://calcorbin.com';

const QUERY_DRIVEN_PAGES = new Set(['/chicago-art/search']);

const pageFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return pageFiles(path);
    return entry.name === 'page.tsx' ? [path] : [];
  });

const routeFor = (file: string) => `/${relative(APP_DIR, dirname(file))}`;

const pageRoutes = () =>
  pageFiles(APP_DIR)
    .map(routeFor)
    .filter((route) => !QUERY_DRIVEN_PAGES.has(route))
    .sort();

const sitemapRoutes = () =>
  Array.from(
    readFileSync(SITEMAP, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g),
    ([, loc]) => loc.replace(SITE_URL, '').replace(/(.)\/$/, '$1')
  ).sort();

describe('public/sitemap.xml', () => {
  it('lists every public page route and nothing else', () => {
    expect(sitemapRoutes()).toEqual(pageRoutes());
  });
});
