// The menu: content/carte.json. The restaurateur edits it in Locabey Editor (repo HadyCloud/locabey-editor): each
// publication there is a commit here, of this file and of public/carte-photos/ only.
// It can also be edited by hand (prices in cents): the editor starts again from what is on GitHub.
// scripts/check-carte.mjs checks it at build time.
// content/carte-pdf.css is the look of the menu the restaurateur prints from there: this website does not use it.
import carte from '../content/carte.json';
import MANIFEST from './manifest.json';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

// Photos sent from Locabey Editor: name → files. The other ones are in the photo library (src/manifest.json).
export const SENT_PHOTOS = {};

const photoName = ({ small, large }) => {
  const library = /^public\/assets\/img\/(.+)-\d+\.webp$/.exec(small)?.[1];
  if (library in MANIFEST) return library;
  const [name, big] = [small, large].map((path) => path.replace(/^public\//, ''));
  SENT_PHOTOS[name] = { small: name, large: big };
  return name;
};

// What the pages show: no sold-out dish, and no section without dishes.
export const MENU = {
  sections: carte.categories
    .map((c) => ({ ...c, items: c.items.filter((i) => !i.hidden) }))
    .filter((c) => c.items.length)
    .map((c, n) => ({
      id: c.id,
      num: ROMAN[n],
      label: c.name,
      plain: c.photos === false, // drinks: no photos
      pre: '', post: '', itemPrefix: '',
      ...c.site,
      items: c.items.map((i) => ({
        id: i.id,
        name: i.name,
        desc: i.description,
        prices: i.prices,
        addons: i.addons ?? [],
        veg: i.tags?.includes('vegetarian'),
        allergens: i.allergens ?? [],
        photo: i.photo && photoName(i.photo),
      })),
    })),
};
