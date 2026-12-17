import type { Locale } from '../i18n';

/**
 * Personal contact data is read from .env.production (not committed),
 * so it never lives in the repository. Empty values are simply not shown.
 */
const env = import.meta.env;

export interface ContactLink {
  id: 'email' | 'telegram' | 'linkedin' | 'phone';
  value: string;
  href: string;
  external: boolean;
}

const nameEn = env.REACT_APP_CONTACT_NAME ?? '';
const nameRu = env.REACT_APP_CONTACT_NAME_RU ?? '';

export function contactName(locale: Locale): string {
  return locale === 'ru' && nameRu ? nameRu : nameEn;
}

export const contactLinks: readonly ContactLink[] = (
  [
    { id: 'telegram', value: env.REACT_APP_CONTACT_TELEGRAM, href: env.REACT_APP_CONTACT_TELEGRAM_URL, external: true },
    {
      id: 'email',
      value: env.REACT_APP_CONTACT_EMAIL,
      href: env.REACT_APP_CONTACT_EMAIL && `mailto:${env.REACT_APP_CONTACT_EMAIL}`,
      external: false,
    },
    { id: 'linkedin', value: env.REACT_APP_CONTACT_LINKEDIN_LABEL, href: env.REACT_APP_CONTACT_LINKEDIN_URL, external: true },
    {
      id: 'phone',
      value: env.REACT_APP_CONTACT_PHONE,
      href: env.REACT_APP_CONTACT_PHONE_HREF && `tel:${env.REACT_APP_CONTACT_PHONE_HREF}`,
      external: false,
    },
  ] as const
).flatMap((link) => (link.value && link.href ? [{ ...link, value: link.value, href: link.href }] : []));
