export const LOCALES = ['en', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

/** A run of text where some fragments are emphasised. */
export type RichText = ReadonlyArray<string | { strong: string }>;

export interface Fact {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** The bar under the number: `total` ticks, with [from, to) filled in. */
  scale: { total: number; from: number; to: number };
}

export interface Job {
  period: string;
  company: string;
  role: string;
  summary: string;
  highlights: ReadonlyArray<string | RichText>;
  /** Shown only in the printed / PDF version. */
  tags: readonly string[];
}

export type StrengthIcon = 'compass' | 'brick' | 'map' | 'plug' | 'engineer' | 'handshake';

export interface Strength {
  icon: StrengthIcon;
  /** Also typed out in the hero; on phones it breaks at the first regular space. */
  title: string;
  text: string;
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
    sections: string;
  };
  hero: {
    status: readonly [availability: string, location: string];
    /** Shown only in the printed / PDF version. */
    lead: RichText;
    scroll: string;
    replay: string;
  };
  facts: readonly Fact[];
  experience: { title: string; jobs: readonly Job[] };
  integrations: { title: string; items: readonly string[]; lead: string };
  strengths: { title: string; items: readonly Strength[] };
  contact: {
    title: string;
    text: string;
    labels: { email: string; linkedin: string; phone: string; telegram: string };
  };
  footer: { role: string; updated: string; farewell: string; printCta: string };
}
