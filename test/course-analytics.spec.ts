import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const script = readFileSync(join(__dirname, '../public/course-analytics.js'), 'utf8');
function browser(href: string, privacy = false, initialScreen?: string) {
  const handlers = new Map<string, (event?: any) => void>();
  const listen = (name: string, handler: (event?: any) => void) => handlers.set(name, handler);
  const prior = [{ existing: 'keep' }] as any[];
  const win = { location: new URL(href), addEventListener: listen, dataLayer: prior };
  const append = jest.fn();
  const view = { dataset: { guideScreen: initialScreen } };
  const doc = { referrer: 'https://ref.example/private?email=sensitive', addEventListener: listen,
    querySelector: () => view, createElement: () => ({}), head: { append } };
  const run = () => runInNewContext(script, { window: win, document: doc, navigator: { globalPrivacyControl: privacy }, URL });
  const click = (target: string, mode?: string) => {
    const link = { href: target, dataset: {}, closest: () => ({ dataset: { courseMode: mode } }) };
    handlers.get('click')?.({ target: { closest: (selector: string) => selector === 'a[href]' ? link : null } });
  };
  const button = (dataset: Record<string, string>, expanded = false) => {
    const node = { dataset, getAttribute: () => String(expanded) };
    handlers.get('click')?.({ target: { closest: (selector: string) => selector.startsWith('button') ? node : null } });
  };
  const render = (screen: string) => {
    view.dataset.guideScreen = screen;
    handlers.get('course:screen')?.();
  };
  const events = () => win.dataLayer.filter(args => args[0] === 'event').map(args => [args[1], args[2]]);
  run();
  return { run, win, handlers, click, button, render, events, append, prior };
}

describe('course discovery measurement', () => {
  it('attributes both catalog actions by course without sending preview visits or private URL data', () => {
    const page = browser('http://127.0.0.1:4182/?email=sensitive');
    page.click('http://127.0.0.1:4182/detalles-del-curso.html', 'semi-intensiva');
    page.click('https://wa.me/50671784096?text=sensitive', 'intensiva');
    page.click('https://other.example/course', 'sensitive');
    expect(page.events().map(([name]) => name)).toEqual(['page_view', 'course_details_click', 'whatsapp_click']);
    expect(page.events()[1][1].course_mode).toBe('semi-intensiva');
    expect(page.events()[2][1].course_mode).toBe('intensiva');
    expect(JSON.stringify(page.events())).not.toMatch(/sensitive|ref\.example\/private/);
    expect(page.append).not.toHaveBeenCalled();
  });

  it('counts the screen the router displayed, even when it differs from the requested step', () => {
    const page = browser('http://localhost/detalles-del-curso.html#estudiar');
    page.run();
    page.render('inicio'); // Level missing: the saved URL shows the level staircase.
    page.win.location.hash = 'm-semi';
    page.render('semi-intensiva');
    page.win.location.hash = 'semi-intensiva';
    page.render('semi-intensiva'); // Alternate URL for the same view.
    page.win.location.hash = 'g-super';
    page.render('grupos-super-intensiva');
    page.render('grupos-super-intensiva'); // Time zone changed, no new screen.
    page.render('programa');
    page.render('invalid-value');
    expect(page.events().filter(([name]) => name === 'guide_screen_view').map(([, p]) => p.guide_screen))
      .toEqual(['inicio', 'semi-intensiva', 'grupos-super-intensiva', 'programa']);
  });

  it('observes level and shelf buttons, and counts only an opening of a known material', () => {
    const page = browser('http://localhost/detalles-del-curso.html#inicio', false, 'inicio');
    page.button({ pickLevel: 'B2' });
    page.render('incluye');
    page.button({ material: 'eb' });
    page.button({ material: 'eb' }, true);
    page.button({ material: 'private-input' });
    expect(page.events().filter(([name]) => name === 'guide_level_select').map(([, p]) => p.course_level))
      .toEqual(['B2']);
    expect(page.events().filter(([name]) => name === 'guide_material_open').map(([, p]) => p.material_id))
      .toEqual(['eb']);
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
