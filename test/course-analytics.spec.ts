import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const script = readFileSync(join(__dirname, '../public/course-analytics.js'), 'utf8');
function browser(href: string, privacy = false) {
  const handlers = new Map<string, (event?: any) => void>();
  const listen = (name: string, handler: (event?: any) => void) => handlers.set(name, handler);
  const prior = [{ existing: 'keep' }] as any[];
  const win = { location: new URL(href), addEventListener: listen, dataLayer: prior };
  const append = jest.fn();
  const doc = { referrer: 'https://ref.example/private?email=sensitive', addEventListener: listen,
    createElement: () => ({}), head: { append } };
  const run = () => runInNewContext(script, { window: win, document: doc, navigator: { globalPrivacyControl: privacy }, URL });
  const click = (target: string, mode?: string) => {
    const link = { href: target, dataset: {}, closest: () => ({ dataset: { courseMode: mode } }) };
    handlers.get('click')?.({ target: { closest: () => link } });
  };
  const events = () => win.dataLayer.filter(args => args[0] === 'event').map(args => [args[1], args[2]]);
  run();
  return { run, win, handlers, click, events, append, prior };
}

describe('course discovery measurement', () => {
  it('attributes both catalog actions by course without sending preview visits or private URL data', () => {
    const page = browser('http://127.0.0.1:4182/?email=sensitive');
    page.click('http://127.0.0.1:4182/detalles-del-curso.html#semi-intensiva');
    page.click('https://wa.me/50671784096?text=sensitive', 'intensiva');
    page.click('https://other.example/course', 'sensitive');
    expect(page.events().map(([name]) => name)).toEqual(['page_view', 'course_details_click', 'whatsapp_click']);
    expect(page.events()[1][1].course_mode).toBe('semi-intensiva');
    expect(page.events()[2][1].course_mode).toBe('intensiva');
    expect(JSON.stringify(page.events())).not.toMatch(/sensitive|ref\.example\/private/);
    expect(page.append).not.toHaveBeenCalled();
  });

  it('counts a guide visit once per document and follows changes between known steps', () => {
    const page = browser('http://localhost/detalles-del-curso.html#grupos-regular');
    page.run();
    page.win.location.hash = 'opiniones';
    page.handlers.get('course:screen')?.();
    page.handlers.get('hashchange')?.();
    expect(page.events().map(([name]) => name)).toEqual(['page_view', 'guide_screen_view', 'guide_screen_view']);
    expect(page.events().filter(([name]) => name === 'guide_screen_view').map(([, p]) => p.guide_screen))
      .toEqual(['grupos-regular', 'opiniones']);
  });

  it.each(['/', '/curso-portugues-online.html', '/sobre-nos.html', '/metodologia.html', '/detalles-del-curso.html'])(
    'starts the school container once and preserves the data layer on %s', path => {
    const page = browser('https://www.geniusidiomas.com' + path + '?private=example');
    page.run();
    page.click('https://wa.me/50671784096?text=sensitive', 'regular');
    expect(page.append).toHaveBeenCalledTimes(1);
    expect(page.append.mock.calls[0][0].src).toBe('https://www.googletagmanager.com/gtm.js?id=GTM-5P7FCWLJ');
    expect(page.win.dataLayer).toBe(page.prior);
    expect(page.win.dataLayer[0]).toEqual({ existing: 'keep' });
    expect(page.win.dataLayer.filter(args => args[0] === 'js')).toHaveLength(1);
    expect(page.win.dataLayer.find(args => args[0] === 'set')[1].send_page_view).toBe(false);
    expect(page.events().filter(([name]) => name === 'page_view')).toHaveLength(1);
    const config = page.win.dataLayer.filter(args => args[0] === 'config');
    expect(config).toHaveLength(1);
    expect(Array.from(config[0])).toEqual(['config', 'G-5LJF4YYFZB', { send_page_view: false }]);
    expect(page.events().every(([, params]) => params.send_to === 'G-5LJF4YYFZB')).toBe(true);
    expect(page.events().slice(-1)[0][0]).toBe('whatsapp_click');
    expect(JSON.stringify(page.events())).not.toMatch(/private=|sensitive/);
  });

  it('stays disabled for privacy preferences, operational pages and unrelated hosts', () => {
    const privateVisit = browser('https://www.geniusidiomas.com/', true);
    const enrollment = browser('https://www.geniusidiomas.com/matricula/?code=sensitive');
    const unrelated = browser('https://preview.example.com/');
    for (const page of [privateVisit, enrollment, unrelated]) {
      expect(page.append).not.toHaveBeenCalled();
      expect(page.events()).toEqual([]);
    }
  });
});
