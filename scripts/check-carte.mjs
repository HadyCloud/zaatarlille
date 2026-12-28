// Stops the build when content/carte.json is not valid: the site online then stays as it is.
// The restaurateur edits this file in Locabey Editor (repo HadyCloud/locabey-editor, which owns the format).
import { existsSync, readFileSync } from 'node:fs';
import { z } from 'zod';
import { ALLERGEN_KEYS } from '../src/allergens.ts';

const text = z.object({
  fr: z.string().min(1),
  en: z.string().min(1).optional(),
  es: z.string().min(1).optional(),
  // Languages whose translation is the one of a former French text: the French is shown instead.
  stale: z.array(z.string()).optional(),
});

const id = z.string().regex(/^[a-z0-9-]+$/);

const amount = z.number().int().positive(); // in cents

const photo = z.string().startsWith('public/').refine((path) => existsSync(path), 'no such file');

const item = z.object({
  id,
  name: text,
  description: text.optional(),
  prices: z.array(z.object({ label: text.optional(), amount })), // one price, or several ones with a label
  addons: z.array(z.object({ name: text, amount })).optional(),
  tags: z.array(z.enum(['vegetarian'])).optional(), // only for Google: suitableForDiet in vite.config.js
  allergens: z.array(z.enum(ALLERGEN_KEYS)).optional(),
  photo: z.object({ small: photo, large: photo }).optional(),
  hidden: z.boolean().optional(), // sold out: not shown
});

const library = JSON.parse(readFileSync('src/manifest.json', 'utf8'));

const category = z.object({
  id,
  name: text,
  photos: z.boolean().optional(), // false: drinks, without photos and not on the home page
  site: z.object({
    pre: z.string().optional(),
    title: z.string().min(1),
    post: z.string().optional(),
    script: z.string(),
    cover: z.string().refine((name) => name in library, 'not in src/manifest.json').optional(),
    itemPrefix: z.string().optional(), // "Man'ouche " in front of the names, for screen readers and Google
  }),
  items: z.array(item),
});

const menu = z.object({ version: z.literal(1), categories: z.array(category).min(1) })
  .superRefine(({ categories }, ctx) => {
    const ids = categories.flatMap((c) => c.items.map((i) => i.id));
    const twice = ids.find((id, i) => ids.indexOf(id) !== i);
    if (twice) ctx.addIssue({ code: 'custom', message: `two dishes have the id "${twice}"` });
  });

menu.parse(JSON.parse(readFileSync('content/carte.json', 'utf8')));
