import { useMemo, useState } from 'react';
import technologist from '../assets/technologist.png';
import type { ContactLink } from '../config/contact';
import { useIsPhone, useReducedMotion } from '../hooks/useMediaQuery';
import type { Content } from '../i18n';
import { RichText } from './RichText';
import { TypedHeadline } from './TypedHeadline';
import styles from './Hero.module.css';

interface HeroProps {
  name: string;
  role: string;
  copy: Content['hero'];
  /** Phrases typed after the name. */
  phrases: readonly string[];
  links: readonly ContactLink[];
  labels: Content['contact']['labels'];
}

export function Hero({ name, role, copy, phrases, links, labels }: HeroProps) {
  const isPhone = useIsPhone();
  const still = useReducedMotion();
  const [run, setRun] = useState(0);
  const [availability, location] = copy.status;

  // One line on wide screens, two on phones.
  const lines = useMemo(() => {
    const title = name ? [name, role].join(isPhone ? '\n' : ' — ') : role;
    return [title, ...phrases.map((phrase) => (isPhone ? phrase.replace(' ', '\n') : phrase))];
  }, [name, role, phrases, isPhone]);

  return (
    <>
      <section id="top" className={`container no-print ${styles.hero}`}>
        <div className={styles.pair}>
          <button type="button" className={styles.picture} aria-label={copy.replay} onClick={() => setRun(run + 1)}>
            <img src={technologist} alt="" width="345" height="375" />
          </button>
          <TypedHeadline key={`${run}|${lines[0]}`} lines={lines} still={still} />
          <p className={styles.status}>
            <span>
              <span className={styles.nowrap}>{availability} ·</span> <span className={styles.nowrap}>{location}</span>
            </span>
          </p>
        </div>
        <a className={styles.scroll} href="#experience">
          {copy.scroll}
        </a>
      </section>

      {/* On paper the first screen becomes a compact résumé header. */}
      <div className={`print-only ${styles.print}`}>
        <p className={styles.printName}>{name || role}</p>
        <p className={styles.printRole}>
          {name && `${role} · `}
          {availability} · {location}
        </p>
        <p className={styles.printLinks}>
          {links.map((link) => (
            <a key={link.id} href={link.href}>
              {link.external && `${labels[link.id]}: `}
              {link.value}
            </a>
          ))}
        </p>
        <p className={styles.printLead}>
          <RichText value={copy.lead} />
        </p>
      </div>
    </>
  );
}
