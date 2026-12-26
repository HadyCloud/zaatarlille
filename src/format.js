const NNBSP = ' ';

// French style: 5 → "5 €", 6.5 → "6,50 €" (narrow no-break space before €).
export function formatPrice(n) {
  const s = Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',');
  return `${s}${NNBSP}€`;
}

// Accent-, case- and apostrophe-insensitive: "epinard" finds "épinards", "manouche" finds "Man'ouche".
export function norm(s = '') {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’‘`´\-–]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export function formatTime(hhmm, lang) {
  const [h, m] = hhmm.split(':').map(Number);
  if (lang === 'en') {
    const suffix = h < 12 ? 'am' : 'pm';
    const h12 = h % 12 || 12;
    return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''}${NNBSP}${suffix}`;
  }
  if (lang === 'es') return `${h}:${String(m).padStart(2, '0')}`;
  return `${h}h${m ? String(m).padStart(2, '0') : ''}`;
}

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// A text of the menu in this language, or undefined while its translation is missing or out of date.
export const translation = (text, lang) => (text.stale?.includes(lang) ? undefined : text[lang]);
export const menuText = (text, lang) => translation(text, lang) ?? text.fr;

export const DEFAULT_FILTERS = Object.freeze({ cat: 'all', veg: false, q: '' });

/**
 * Pure menu filter: category, vegetarian and accent-insensitive search.
 * @returns {{ sections: Array, count: number }}
 */
export function filterMenu(menu, filters, lang = 'fr') {
  const { cat = 'all', veg = false, q = '' } = filters;
  const tokens = norm(q).split(' ').filter(Boolean);
  let count = 0;
  const sections = menu.sections
    .filter((s) => cat === 'all' || s.id === cat)
    .map((s) => {
      const items = s.items.filter((it) => {
        if (veg && !it.veg) return false;
        if (!tokens.length) return true;
        const texts = [it.name, s.label, it.desc].filter(Boolean).flatMap((x) => [menuText(x, lang), x.fr]);
        const hay = norm([s.title, ...texts].join(' '));
        return tokens.every((t) => hay.includes(t));
      });
      count += items.length;
      return { ...s, items };
    })
    .filter((s) => s.items.length);
  return { sections, count };
}
