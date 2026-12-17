import { LOCALES, type Content, type Locale } from '../i18n';
import type { Theme } from '../hooks/useTheme';
import styles from './Nav.module.css';

interface NavProps {
  name: string;
  copy: Content['nav'];
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  theme: Theme;
  onThemeToggle: () => void;
}

export function Nav({ name, copy, locale, onLocaleChange, theme, onThemeToggle }: NavProps) {
  const links = [
    { href: '#experience', label: copy.experience },
    { href: '#track-record', label: copy.integrations },
    { href: '#strengths', label: copy.strengths },
    { href: '#contact', label: copy.contact },
  ];

  return (
    <header className={`${styles.nav} no-print`}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.name} href="#top">
          {name}
        </a>

        <nav className={styles.links} aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.controls}>
          <div className={styles.lang} role="group" aria-label={copy.language}>
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                className={styles.langButton}
                aria-pressed={code === locale}
                onClick={() => onLocaleChange(code)}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={styles.theme}
            onClick={onThemeToggle}
            aria-label={theme === 'dark' ? copy.themeToLight : copy.themeToDark}
            title={theme === 'dark' ? copy.themeToLight : copy.themeToDark}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              {theme === 'dark' ? (
                <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <circle cx="12" cy="12" r="4.2" />
                  <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
                </g>
              ) : (
                <path
                  d="M20 14.6A8.5 8.5 0 0 1 9.4 4a8.5 8.5 0 1 0 10.6 10.6Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
