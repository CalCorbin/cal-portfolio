import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const PAGES_DIR = join(__dirname, 'pages');
const SITEMAP = join(__dirname, '..', 'public', 'sitemap.xml');
const SITE_URL = 'https://calcorbin.com';

const QUERY_DRIVEN_PAGES = new Set(['/chicago-art/search']);

const pageFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? pageFiles(join(dir, entry.name))
      : [join(dir, entry.name)]
  );

const routeFor = (file: string) => {
  const path = relative(PAGES_DIR, file).replace(/\.tsx?$/, '');
  return `/${path.replace(/(^|\/)index$/, '')}`;
};

const pageRoutes = () =>
  pageFiles(PAGES_DIR)
    .filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file))
    .map(routeFor)
    .filter((route) => !route.includes('/_') && !QUERY_DRIVEN_PAGES.has(route))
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
