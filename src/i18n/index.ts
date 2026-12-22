import { en } from './en';
import { ru } from './ru';
import { LOCALES, type Content, type Locale } from './types';

export const content: Record<Locale, Content> = { en, ru };
export { LOCALES, type Content, type Locale };
export type { Fact, Job, RichText, Strength, StrengthIcon } from './types';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}
