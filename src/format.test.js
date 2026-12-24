import { describe, it, expect } from 'vitest';
import { formatPrice, norm, filterMenu, formatTime, menuText } from './format.js';

// A small menu in the shape of src/menu.js. Not the real one, which changes whenever the restaurateur publishes.
const same = (fr) => ({ fr, en: fr, es: fr });
const dish = (id, name, amount, more) => ({ id, name: same(name), prices: [{ amount }], addons: [], ...more });
const MENU = {
  sections: [
    { id: 'manouche', title: "Man'ouche", label: same("Man'ouche"), items: [
      dish('zaatar', 'Zaatar', 400, { veg: true }),
      dish('zaatar-fromage', 'Zaatar et fromage', 600, { veg: true }),
      dish('jebne', 'Jebné', 550, { veg: true }),
      dish('lahm-jebne', 'Lahm bi ajin et jebné', 600),
    ] },
    { id: 'fatayers', title: 'Fatayers & Beignets', label: { fr: 'Fatayers & Beignets', en: 'Fatayers & Pastries' }, items: [
      dish('mini-epinards', 'Mini épinards', 100, { veg: true, desc: { fr: 'Épinards, tomate', en: 'Spinach, tomato' } }),
    ] },
    { id: 'wraps', title: 'Wraps', label: same('Wraps'), items: [
      dish('kafta', 'Kafta', 900),
      dish('halloumi-pesto', 'Halloumi pesto', 900, { veg: true }),
    ] },
  ],
};

describe('formatPrice', () => {
  it('uses French decimals and a narrow no-break space', () => {
    expect(formatPrice(6.5)).toBe('6,50 €');
    expect(formatPrice(1.5)).toBe('1,50 €');
    expect(formatPrice(5)).toBe('5 €');
  });
});

describe('menu texts', () => {
  it('shows the French while a translation is missing or out of date', () => {
    expect(menuText({ fr: 'Thé', en: 'Tea' }, 'en')).toBe('Tea');
    expect(menuText({ fr: 'Thé', en: 'Tea' }, 'es')).toBe('Thé');
    expect(menuText({ fr: 'Thé glacé', en: 'Tea', stale: ['en'] }, 'en')).toBe('Thé glacé');
  });
});

describe('formatTime', () => {
  it('formats per language', () => {
    expect(formatTime('18:00', 'fr')).toBe('18h');
    expect(formatTime('20:30', 'fr')).toBe('20h30');
    expect(formatTime('20:30', 'en')).toBe('8:30 pm');
    expect(formatTime('10:00', 'en')).toBe('10 am');
    expect(formatTime('10:00', 'es')).toBe('10:00');
  });
});

describe('norm / search', () => {
  it('is accent- and apostrophe-insensitive', () => {
    expect(norm('Mini épinards')).toContain('epinards');
    expect(norm("Man'ouche")).toBe('manouche');
  });
  it('"epinard" finds Mini épinards', () => {
    const r = filterMenu(MENU, { q: 'epinard' });
    expect(r.count).toBe(1);
    expect(r.sections[0].items[0].id).toBe('mini-epinards');
  });
  it('"JEBNE" finds every jebné item', () => {
    expect(filterMenu(MENU, { q: 'JEBNE' }).count).toBe(2);
  });
  it("searches in the visitor's language and in French", () => {
    expect(filterMenu(MENU, { q: 'spinach' }, 'en').count).toBe(1);
    expect(filterMenu(MENU, { q: 'épinards' }, 'en').count).toBe(1);
    expect(filterMenu(MENU, { q: 'spinach' }, 'fr').count).toBe(0);
  });
});

describe('filterMenu', () => {
  it('keeps everything by default', () => {
    expect(filterMenu(MENU, {}).count).toBe(7);
  });
  it('category filter', () => {
    const r = filterMenu(MENU, { cat: 'wraps' });
    expect(r.sections.map((s) => s.id)).toEqual(['wraps']);
    expect(r.count).toBe(2);
  });
  it('category + vegetarian + search combined', () => {
    const r = filterMenu(MENU, { cat: 'manouche', veg: true, q: 'zaatar' });
    expect(r.sections[0].items.map((i) => i.id)).toEqual(['zaatar', 'zaatar-fromage']);
  });
  it('vegetarian only keeps tagged items', () => {
    const r = filterMenu(MENU, { cat: 'wraps', veg: true });
    expect(r.sections[0].items.map((i) => i.id)).toEqual(['halloumi-pesto']);
  });
  it('empty state', () => {
    const r = filterMenu(MENU, { cat: 'desserts', q: 'halloumi' });
    expect(r).toEqual({ sections: [], count: 0 });
  });
});
