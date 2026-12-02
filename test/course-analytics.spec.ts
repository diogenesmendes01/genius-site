import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const script = readFileSync(join(__dirname, '../public/course-analytics.js'), 'utf8');
function browser(href: string, privacy = false, initialScreen?: string, parent?: object) {
  const handlers = new Map<string, (event?: any) => void>();
  const listen = (name: string, handler: (event?: any) => void) => handlers.set(name, handler);
  const prior = [{ existing: 'keep' }] as any[];
  const win = { location: new URL(href), addEventListener: listen, removeEventListener: (name: string) => handlers.delete(name),
    dataLayer: prior, parent: parent as unknown };
  win.parent = parent || win;
  const append = jest.fn();
  const appendFrame = jest.fn();
  const frameLoad = new Map<string, () => void>();
  const frame = { style: {}, contentWindow: { postMessage: jest.fn() }, setAttribute: jest.fn(),
    addEventListener: (name: string, cb: () => void) => frameLoad.set(name, cb) };
  const view = { dataset: { guideScreen: initialScreen, courseMode: undefined as string | undefined } };
  const doc = { referrer: 'https://ref.example/private?email=sensitive', addEventListener: listen,
    querySelector: () => view, createElement: (tag: string) => tag === 'iframe' ? frame : {},
    head: { append }, body: { append: appendFrame } };
  const run = () => runInNewContext(script, { window: win, document: doc,
    navigator: { globalPrivacyControl: privacy }, crypto: { randomUUID: () => 'ephemeral' }, URL });
  const click = (target: string, mode?: string) => {
    const link = { href: target, dataset: {}, closest: () => ({ dataset: { courseMode: mode } }) };
    handlers.get('click')?.({ target: { closest: (selector: string) => selector === 'a[href]' ? link : null } });
  };
  const button = (dataset: Record<string, string>, expanded = false) => {
    const node = { dataset, getAttribute: () => String(expanded) };
    handlers.get('click')?.({ target: { closest: (selector: string) => selector.startsWith('button') ? node : null } });
  };
  const render = (screen: string, mode?: string) => {
    view.dataset.guideScreen = screen;
    view.dataset.courseMode = mode;
    handlers.get('course:screen')?.();
  };
  const events = () => win.dataLayer.filter(args => args[0] === 'event').map(args => [args[1], args[2]]);
  run();
  return { run, win, handlers, click, button, render, events, append, prior, appendFrame, frame, frameLoad };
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

  it('attributes the shared WhatsApp link to the rendered course and clears the mode on general screens', () => {
    const page = browser('http://localhost/detalles-del-curso.html#programa');
    const contact = 'https://wa.me/50671784096';
    page.render('programa', 'regular');
    page.click(contact);
    page.render('grupos-semi-intensiva', 'semi-intensiva');
    page.click(contact);
    page.click(contact, 'particulares');
    page.render('incluye');
    page.click(contact);
    page.render('programa', 'unrecognized-course');
    page.click(contact);
    const clicks = page.events().filter(([name]) => name === 'whatsapp_click');
    expect(clicks.map(([, params]) => params.course_mode))
      .toEqual(['regular', 'semi-intensiva', 'particulares', undefined, undefined]);
    expect(clicks[0][1].guide_screen).toBe('programa');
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

  it.each([
    ['/matricula', '/matricula/'], ['/matricula/', '/matricula/'], ['/matricula/index.html', '/matricula/'],
    ['/matricula/success.html', '/matricula/success.html'], ['/encuesta', '/encuesta/'],
    ['/encuesta/index.html', '/encuesta/'], ['/equipe', '/equipe/'], ['/equipe/index.html', '/equipe/'],
    ['/dashboard', '/dashboard/'], ['/dashboard/index.html', '/dashboard/'],
    ['/dashboard/informe.html', '/dashboard/informe.html'],
  ])('counts only a document visit on %s using the canonical path %s', (alias, path) => {
    const page = browser('http://localhost:4182' + alias + '?student=private#private');
    page.run();
    page.click('https://wa.me/50671784096?text=private');
    expect(page.events()).toHaveLength(1);
    expect(page.events()[0][0]).toBe('page_view');
    expect(page.events()[0][1]).toMatchObject({ page_location: 'https://www.geniusidiomas.com' + path,
      page_referrer: 'https://ref.example', page_title: 'GENIUS' });
    expect(JSON.stringify(page.events())).not.toContain('private');
    expect(page.append).not.toHaveBeenCalled();
    expect(page.appendFrame).not.toHaveBeenCalled();
    expect(page.handlers.has('click')).toBe(false);
  });

  it('loads only the clean document in production and hands it a single allowlisted visit', () => {
    const origin = 'https://www.geniusidiomas.com';
    const page = browser(origin + '/matricula/success.html?ref=private');
    page.run();
    expect(page.events()).toEqual([]);
    expect(page.handlers.has('click')).toBe(false);
    expect(page.append).not.toHaveBeenCalled();
    expect(page.appendFrame).toHaveBeenCalledTimes(1);
    expect(page.frame).toMatchObject({ src: '/operational-metrics.html', referrerPolicy: 'no-referrer' });
    page.frameLoad.get('load')!();
    const payload = page.frame.contentWindow.postMessage.mock.calls[0][0];
    expect(payload).toEqual({ type: 'genius:operational-view', path: '/matricula/success.html', referrer: 'https://ref.example' });

    const bridge = browser(origin + '/operational-metrics.html', false, undefined, page.win);
    const message = (data: object, from = origin) =>
      bridge.handlers.get('message')?.({ source: page.win, origin: from, data });
    message(payload, 'https://unrelated.example');
    message({ ...payload, path: '/dashboard/student/private' });
    expect(bridge.append).not.toHaveBeenCalled();
    message(payload);
    message(payload);
    expect(bridge.append).toHaveBeenCalledTimes(1);
    expect(bridge.append.mock.calls[0][0]).toMatchObject({
      src: 'https://www.googletagmanager.com/gtag/js?id=G-5LJF4YYFZB', referrerPolicy: 'no-referrer',
    });
    expect(bridge.prior.find(command => command[0] === 'consent')[2].analytics_storage).toBe('denied');
    expect(bridge.events().map(([event]) => event)).toEqual(['page_view']);
    expect(bridge.events()[0][1]).toMatchObject({ course_page: 'enrollment_return', page_title: 'GENIUS' });
  });

  it('includes measurement on the six operational documents and preserves the site-verification file', () => {
    for (const file of ['matricula/index.html', 'matricula/success.html', 'encuesta/index.html',
        'equipe/index.html', 'dashboard/index.html', 'dashboard/informe.html']) {
      const html = readFileSync(join(__dirname, '../public', file), 'utf8');
      expect(html.match(/<script src="\/course-analytics\.js"/g)).toHaveLength(1);
      expect(html).not.toContain('googletagmanager.com');
    }
    const verification = 'google9dc567154cf2b232.html';
    expect(readFileSync(join(__dirname, '../public', verification), 'utf8').trim()).toBe('google-site-verification: ' + verification);
  });

  it('stays disabled for privacy preferences, non-pages, direct helper visits and unrelated hosts', () => {
    for (const page of [browser('https://www.geniusidiomas.com/', true),
      browser('https://www.geniusidiomas.com/equipe/', true), browser('https://preview.example.com/'),
      browser('https://www.geniusidiomas.com/operational-metrics.html'), browser('https://www.geniusidiomas.com/api/auth/me'),
      browser('https://www.geniusidiomas.com/dashboard/person/private'), browser('https://www.geniusidiomas.com/assets/font.woff2')]) {
      expect(page.append).not.toHaveBeenCalled();
      expect(page.appendFrame).not.toHaveBeenCalled();
      expect(page.events()).toEqual([]);
    }
  });
});
