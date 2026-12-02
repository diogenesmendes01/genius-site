import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const publicDir = join(__dirname, '../public');
const visitorPages = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const path = join(dir, entry.name);
  if (entry.isDirectory()) return visitorPages(path);
  if (!entry.name.endsWith('.html')) return [];
  const html = readFileSync(path, 'utf8');
  return /<(?:main|header)\b/i.test(html) ? [relative(publicDir, path)] : [];
});

describe.each(visitorPages(publicDir))('site identity on %s', page => {
  const html = readFileSync(join(publicDir, page), 'utf8');

  it('loads the shared type and spacing before the page styles', () => {
    const sheets = [...html.matchAll(/<link\b[^>]*href="([^"]+\.css(?:\?[^"]*)?)"[^>]*>/g)];
    expect(sheets[0][1]).toMatch(/^\/genius-type\.css\?v=/);
    expect(html).toContain('family=Cormorant+Garamond');
    expect(html).toContain('family=Manrope');
  });
});
