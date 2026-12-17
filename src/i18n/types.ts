export const LOCALES = ['en', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

/** A run of text where some fragments are emphasised. */
export type RichText = ReadonlyArray<string | { strong: string }>;

export interface Fact {
  value: string;
  label: string;
}

export interface Job {
  period: string;
  company: string;
  role: string;
  summary: string;
  highlights: readonly string[];
  tags: readonly string[];
}

export interface Strength {
  title: string;
  text: string;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
}

/**
 * Every string on the page, for one language.
 * Both locale files must satisfy this type, so a missing translation
 * is a compile error rather than a blank spot on the page.
 */
export interface Content {
  meta: { title: string; description: string };
  nav: {
    experience: string;
    integrations: string;
    strengths: string;
    contact: string;
    language: string;
    themeToLight: string;
    themeToDark: string;
  };
  hero: {
    status: string;
    headline: { plain: string; accent: string };
    lead: RichText;
    primaryCta: string;
    printCta: string;
  };
  facts: readonly Fact[];
  experience: SectionCopy & { jobs: readonly Job[] };
  integrations: SectionCopy & { items: readonly string[]; note: string };
  strengths: SectionCopy & { items: readonly Strength[] };
  contact: SectionCopy & {
    text: string;
    labels: { email: string; linkedin: string; phone: string; telegram: string };
  };
  footer: { role: string; updated: string };
}
