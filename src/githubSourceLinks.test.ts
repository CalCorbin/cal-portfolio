import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SRC_DIR = __dirname;
const REPO_ROOT = join(SRC_DIR, '..');
const SOURCE_LINK =
  /github\.com\/CalCorbin\/cal-portfolio\/(?:blob|tree)\/([^/\s"'`]+)\/([^\s"'`#?]+)/g;

interface SourceLink {
  file: string;
  branch: string;
  path: string;
}

const filesUnder = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesUnder(path);
    return [path];
  });

const trimPath = (path: string) => path.replace(/[),.;]+$/, '');

const linksIn = (file: string): SourceLink[] =>
  Array.from(
    readFileSync(file, 'utf8').matchAll(SOURCE_LINK),
    ([, branch, path]) => ({
      file: relative(REPO_ROOT, file),
      branch,
      path: trimPath(path),
    })
  );

const sourceLinks = () => filesUnder(SRC_DIR).flatMap(linksIn);

describe('GitHub source links under src/', () => {
  const links = sourceLinks();

  it('finds at least one cal-portfolio blob or tree URL', () => {
    expect(links.length).toBeGreaterThan(0);
  });

  it('points every link at the main branch', () => {
    expect(
      links
        .filter((link) => link.branch !== 'main')
        .map(
          (link) =>
            `${link.file}: Link uses branch ${link.branch}; point it at main`
        )
    ).toEqual([]);
  });

  it('points every link at a path that exists in the repo', () => {
    expect(
      links
        .filter((link) => !existsSync(join(REPO_ROOT, link.path)))
        .map((link) => `${link.file}: ${link.path} does not exist`)
    ).toEqual([]);
  });
});
