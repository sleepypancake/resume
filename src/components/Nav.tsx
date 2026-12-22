import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { LOCALES, type Content, type Locale } from '../i18n';
import styles from './Nav.module.css';

interface NavProps {
  name: string;
  copy: Content['nav'];
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

const SECTION_IDS = ['experience', 'track-record', 'strengths', 'contact'] as const;
const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', ru: 'Русский' };

export function Nav({ name, copy, locale, onLocaleChange }: NavProps) {
  const [open, setOpen] = useState<'language' | 'sections' | null>(null);
  const active = useActiveSection(SECTION_IDS);
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const globeRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const links = useMemo(
    () => [
      { id: SECTION_IDS[0], label: copy.experience },
      { id: SECTION_IDS[1], label: copy.integrations },
      { id: SECTION_IDS[2], label: copy.strengths },
      { id: SECTION_IDS[3], label: copy.contact },
    ],
    [copy],
  );

  // Slide the highlight under the current link; re-measure when fonts load or labels change.
  useEffect(() => {
    const nav = linksRef.current;
    const mark = markRef.current;
    if (!nav || !mark) return;
    const place = () => {
      const link = active && nav.querySelector<HTMLElement>(`a[href="#${active}"]`);
      mark.style.opacity = link ? '1' : '0';
      if (!link) return;
      mark.style.width = `${link.offsetWidth + 14}px`;
      mark.style.transform = `translateX(${link.offsetLeft - 7}px)`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [active, links]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !open) return;
    (open === 'language' ? globeRef : burgerRef).current?.focus();
    setOpen(null);
  };

  const chooseLocale = (code: Locale) => {
    onLocaleChange(code);
    setOpen(null);
    globeRef.current?.focus({ preventScroll: true });
  };

  return (
    <header ref={headerRef} className={`container no-print ${styles.header}`} onKeyDown={onKeyDown}>
      <a className={styles.link} href="#top">
        {name}
      </a>

      <nav
        ref={linksRef}
        id="sections"
        className={`${styles.links} ${open === 'sections' ? styles.linksOpen : ''}`}
        aria-label={copy.sections}
      >
        <span ref={markRef} className={styles.mark} aria-hidden="true" />
        {links.map((link) => (
          <a
            key={link.id}
            className={styles.link}
            href={`#${link.id}`}
            aria-current={active === link.id ? 'true' : undefined}
            onClick={() => setOpen(null)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className={styles.language}>
        <button
          ref={globeRef}
          type="button"
          className={styles.iconButton}
          aria-expanded={open === 'language'}
          aria-label={`${copy.language}: ${LANGUAGE_NAMES[locale]}`}
          onClick={() => setOpen(open === 'language' ? null : 'language')}
        >
          <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <ellipse cx="12" cy="12" rx="3.9" ry="9" />
            <path d="M3.6 9h16.8M3.6 15h16.8" />
          </svg>
        </button>
        {open === 'language' && (
          <div className={styles.menu} role="group" aria-label={copy.language}>
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                className={styles.option}
                aria-pressed={code === locale}
                onClick={() => chooseLocale(code)}
              >
                {LANGUAGE_NAMES[code]}
                {code === locale && (
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <path d="M3.2 8.4l3.2 3.2 6.4-7" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        ref={burgerRef}
        type="button"
        className={`${styles.iconButton} ${styles.burger}`}
        aria-expanded={open === 'sections'}
        aria-controls="sections"
        aria-label={copy.sections}
        onClick={() => setOpen(open === 'sections' ? null : 'sections')}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M3.5 8.5h17" />
          <path d="M3.5 15.5h17" />
        </svg>
      </button>
    </header>
  );
}
