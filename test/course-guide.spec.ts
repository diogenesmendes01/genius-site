import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const script = readFileSync(join(__dirname, '../public/detalles-del-curso.js'), 'utf8');

it('starts group courses at level selection and opens private lessons directly, alongside WhatsApp', () => {
  const home = readFileSync(join(__dirname, '../public/index.html'), 'utf8');
  const cards = [...home.matchAll(/<div\b[^>]*\bdata-course-mode="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g)];
  expect(cards.map(card => card[1]).sort()).toEqual(['intensiva', 'particulares', 'regular', 'semi-intensiva', 'super-intensiva']);
  for (const [, mode, actions] of cards) {
    const links = [...actions.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => new URL(match[1], 'https://www.geniusidiomas.com/'));
    expect(links.map(link => link.origin + link.pathname + link.hash)).toEqual([
      'https://www.geniusidiomas.com/detalles-del-curso.html' + (mode === 'particulares' ? '#particulares' : ''),
      'https://wa.me/50671784096',
    ]);
  }
});

function openGuide(initialHash: string, saved: Record<string, string> = {}, width = 1024) {
  const focusable = () => ({ focus: jest.fn(), scrollIntoView: jest.fn() });
  const main = focusable();
  const view = { innerHTML: '', dataset: { guideScreen: '', courseMode: '' }, querySelector: jest.fn((_selector: string) => focusable()),
    querySelectorAll: jest.fn((_selector: string): Array<{ open: boolean; dataset: { level: string } }> => []) };
  const elements: Record<string, unknown> = { main, view, hwa: {}, wal: {} };
  const handlers: Record<string, (event: any) => void> = {};
  let hash = initialHash;
  const location = {
    get hash() { return hash; },
    set hash(next: string) {
      if (hash === next) return;
      hash = next;
      handlers.hashchange({});
    },
  };
  function listen(name: string, callback: (event: any) => void) { handlers[name] = callback; }
  const document = { getElementById: (id: string) => elements[id], addEventListener: listen };
  const store = new Map(Object.entries({ 'genius.guide.zone': 'America/Costa_Rica', ...saved }));
  const localStorage = { getItem: (key: string) => store.get(key), setItem: (key: string, value: string) => store.set(key, value) };
  const window = { addEventListener: listen, dispatchEvent: jest.fn(), scrollTo: jest.fn(), scrollY: 0, innerWidth: width,
    matchMedia: (query: string) => ({ matches: query === '(max-width: 820px)' && width <= 820 }) };
  runInNewContext(script, { document, window, Event, location, localStorage });

  function click(data: string, value: string) {
    expect(view.innerHTML).toContain('data-' + data + '="' + value + '"');
    const property = data.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase());
    const button = { dataset: { [property]: value } };
    handlers.click({ target: { closest: (selector: string) => selector === '#view button' ? button : null } });
  }
  function changeZone(value: string) {
    expect(view.innerHTML).toContain('class="ctry-s"');
    handlers.change({ target: { value, matches: (selector: string) => selector === '.ctry-s' } });
  }
  return { click, changeZone, view, main, location, handlers, store };
}

it('shows both regular groups in local time and carries the country across screens', () => {
  const { view, store, changeZone, location } = openGuide('#regular');
  expect(view.innerHTML).toContain('7:00 PM – 9:00 PM');
  changeZone('America/Sao_Paulo');
  expect(view.innerHTML).toContain('10:00 PM – 12:00 AM (día siguiente)');
  expect(store.get('genius.guide.zone')).toBe('America/Sao_Paulo');
  location.hash = '#g-regular';
  expect(view.dataset.guideScreen).toBe('grupos-regular');
  expect(view.innerHTML).toContain('11:00 AM – 1:00 PM');
  expect(view.innerHTML).toContain('10:00 PM – 12:00 AM (día siguiente)');
  expect(view.innerHTML).toContain('value="America/Sao_Paulo" selected');
});

it('asks for a level on a direct study link and keeps it after returning from a mode', () => {
  const { click, view, location, store } = openGuide('#estudiar');
  expect(view.dataset.guideScreen).toBe('inicio');
  click('pick-level', 'B2');
  expect(view.dataset.guideScreen).toBe('estudiar');
  expect(store.get('genius.guide.level')).toBe('B2');
  click('route', 'm-semi');
  expect(view.dataset.courseMode).toBe('semi-intensiva');
  expect(view.innerHTML).toContain('B2 completo:');
  expect(view.innerHTML).not.toContain('A1 completo:');
  location.hash = '#estudiar';
  expect(view.innerHTML).toContain('Tu nivel: <b>B2');
  click('route', 'inicio');
  expect(view.innerHTML).toContain('aria-pressed="true" data-pick-level="B2"');
});

it('retains the curriculum levels the reader opened or closed when changing country', () => {
  const { view, changeZone, location } = openGuide('#programa');
  const levels = (open: string[]) => ['A1', 'B2', 'C1'].map(level => ({ dataset: { level }, open: open.includes(level) }));
  const initial = levels(['B2', 'C1']); // The reader closed the default A1 and opened two other levels.
  const rendered = levels(['A1']);
  view.querySelectorAll.mockReturnValueOnce(initial).mockReturnValueOnce(rendered);
  changeZone('America/Sao_Paulo');
  expect(rendered).toEqual(initial);
  expect(location.hash).toBe('#programa');
  expect(view.innerHTML).toContain('data-level="B2"');
  expect(view.innerHTML).toContain('10:00 PM – 12:00 AM (día siguiente)');
});

it('keeps the same mode and group on original and public deep links', () => {
  const { view, location } = openGuide('#m-super');
  const course = view.innerHTML;
  location.hash = '#super-intensiva';
  expect(view.innerHTML).toBe(course);
  location.hash = '#grupos-super-intensiva';
  const groups = view.innerHTML;
  expect(view.dataset.guideScreen).toBe('grupos-super-intensiva');
  location.hash = '#g-super';
  expect(view.innerHTML).toBe(groups);
});

it('opens, switches, and closes the original book shelf', () => {
  const { click, view } = openGuide('#incluye');
  expect(view.innerHTML).not.toContain('class="bpanel"');
  click('material', 'pl');
  expect(view.innerHTML).toContain('class="bpanel" data-book="pl"');
  expect(view.innerHTML).toContain('/assets/guia/pl4.jpg');
  click('material', 'bio');
  expect(view.innerHTML).not.toContain('/assets/guia/pl4.jpg');
  expect(view.innerHTML).toContain('Livro do Desassossego');
  click('close-material', 'bio');
  expect(view.innerHTML).not.toContain('class="bpanel"');
  expect(view.innerHTML).toContain('class="shelf"');
});

it('moves focus into the stacked material and returns it to the visible cover after reading', () => {
  const { click, view, location } = openGuide('#incluye', {}, 390);
  const heading = { focus: jest.fn(), scrollIntoView: jest.fn() };
  const cover = { focus: jest.fn(), scrollIntoView: jest.fn() };
  view.querySelector.mockImplementation(selector => selector === '#material-title' ? heading : cover);
  click('material', 'bio');
  expect(heading.focus).toHaveBeenCalledWith({ preventScroll: true });
  expect(heading.scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant', block: 'start' });
  expect(view.innerHTML).toContain('Volver a los materiales');
  click('close-material', 'bio');
  expect(view.querySelector).toHaveBeenCalledWith('[data-material="bio"]');
  expect(cover.focus).toHaveBeenCalledWith({ preventScroll: true });
  expect(cover.scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant', block: 'nearest' });
  expect(location.hash).toBe('#incluye');
});

it('focuses main without changing course when the skip link is activated', () => {
  const { main, view, location, handlers } = openGuide('#regular');
  const event = { preventDefault: jest.fn(), target: { closest: (selector: string) => selector === '.skip-link[href="#main"]' } };
  handlers.click(event);
  expect(event.preventDefault).toHaveBeenCalled();
  expect(main.focus).toHaveBeenCalled();
  expect(main.scrollIntoView).toHaveBeenCalled();
  expect(location.hash).toBe('#regular');
  expect(view.dataset.guideScreen).toBe('regular');
});

it('ignores malformed hashes and unrecognized saved selections', () => {
  const { view, location } = openGuide('#%zz', {'genius.guide.zone':'<script>', 'genius.guide.level':'<script>'});
  expect(view.dataset.guideScreen).toBe('inicio');
  location.hash = '#estudiar';
  expect(view.dataset.guideScreen).toBe('inicio');
  location.hash = '#m-regular';
  expect(view.innerHTML).not.toContain('<script>');
  expect(view.dataset.guideScreen).toBe('regular');
});
