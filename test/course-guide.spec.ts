import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const script = readFileSync(join(__dirname, '../public/detalles-del-curso.js'), 'utf8');

function openGuide() {
  const options = [
    { value: 'America/Costa_Rica', textContent: 'Costa Rica' },
    { value: 'America/Sao_Paulo', textContent: 'Brasil' },
  ];
  const select = { options, value: options[0].value };
  const secondSelect = { ...select };
  const row = { dataset: { days: '2', start: '19:00' }, textContent: '' };
  const views = [{ id: 'regular', hidden: false }, { id: 'elige-nivel', hidden: false }];
  const main = { focus: jest.fn(), scrollIntoView: jest.fn() };
  const homeHeading = { focus: jest.fn(), scrollIntoView: jest.fn() };
  const handlers: Record<string, (event: any) => void> = {};
  const windowHandlers: Record<string, () => void> = {};
  const elements: Record<string, unknown[]> = {
    'select[name="zona"]': [select, secondSelect],
    '[data-days][data-start]': [row],
    '[data-guide-view]': views,
  };
  const location = { hash: '#regular' };
  const document = {
    querySelectorAll: (selector: string) => elements[selector] ?? [],
    querySelector: () => null,
    getElementById: (id: string) => {
      if (id === 'main') return main;
      if (id === 'title-elige-nivel') return homeHeading;
      return null;
    },
    addEventListener: (event: string, fn: (event: any) => void) => { handlers[event] = fn; },
    body: { classList: { toggle: jest.fn() } },
  };
  const localStorage = {
    getItem: (key: string) => key.endsWith('.zone') ? 'America/Costa_Rica' : null,
    setItem: jest.fn(),
  };
  const window = {
    addEventListener: (event: string, fn: () => void) => { windowHandlers[event] = fn; },
  };
  runInNewContext(script, { document, location, localStorage, window });
  return { select, secondSelect, row, handlers, localStorage, main, views, location, homeHeading, windowHandlers };
}

it('converts the selected weekly slot to Brazil time and synchronizes the other selector', () => {
  const { select, secondSelect, row, handlers, localStorage } = openGuide();
  expect(row.textContent).toBe('Martes · 19:00 – 21:00');
  select.value = 'America/Sao_Paulo';
  handlers.change({ target: select });
  expect(row.textContent).toBe('Martes · 22:00 – 00:00 (día siguiente)');
  expect(secondSelect.value).toBe(select.value);
  expect(localStorage.setItem).toHaveBeenCalledWith('genius.guide.zone', select.value);
});

it('returns to the guide entry when following the Inicio link', () => {
  const { handlers, windowHandlers, views, location, homeHeading } = openGuide();
  const event = { preventDefault: jest.fn(), target: { closest: () => null } };
  handlers.click(event);
  expect(event.preventDefault).not.toHaveBeenCalled();
  location.hash = '#inicio';
  windowHandlers.hashchange();
  expect(views.map(view => view.hidden)).toEqual([true, false]);
  expect(homeHeading.focus).toHaveBeenCalled();
});

it('skips site navigation without replacing the selected guide screen', () => {
  const { handlers, main, location, views } = openGuide();
  const event = {
    preventDefault: jest.fn(),
    target: { closest: (selector: string) => selector === '.skip-link[href="#main"]' },
  };
  handlers.click(event);
  expect(event.preventDefault).toHaveBeenCalled();
  expect(main.focus).toHaveBeenCalled();
  expect(main.scrollIntoView).toHaveBeenCalled();
  expect(location.hash).toBe('#regular');
  expect(views[0].hidden).toBe(false);
});
