import { z } from 'zod';
import { headerSchema } from './header.schema';
import { heroSchema } from './hero.schema';
import { footerSchema } from './footer.schema';
import { mapSchema } from './map.schema';
import { languageSwitcherSchema } from './language_switcher.schema';

export const homepageSchema = z.object({
  hero: heroSchema,
  map: mapSchema,
});

export const dictionarySchema = z.object({
  header: headerSchema,
  homepage: homepageSchema,
  footer: footerSchema,
  language_switcher: languageSwitcherSchema,
});

export type Dictionary = z.infer<typeof dictionarySchema>;
