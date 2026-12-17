import type { CSSProperties } from 'react';
import type { Content, RichText as RichTextValue } from '../i18n';
import { Reveal } from './Reveal';
import styles from './Hero.module.css';

interface HeroProps {
  name: string;
  role: string;
  copy: Content['hero'];
  facts: Content['facts'];
}

function RichText({ value }: { value: RichTextValue }) {
  return value.map((part, i) => (typeof part === 'string' ? part : <strong key={i}>{part.strong}</strong>));
}

export function Hero({ name, role, copy, facts }: HeroProps) {
  return (
    <section id="top" className={styles.hero}>
      <div className="container">
        <p className={styles.printName}>
          {name} — {role}
        </p>

        <p className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {copy.status}
        </p>

        <h1 className={styles.headline}>
          <span className={styles.line}>{copy.headline.plain}</span>
          <span className={`${styles.line} ${styles.accent}`}>{copy.headline.accent}</span>
        </h1>

        <div className={styles.intro}>
          <p className={styles.lead}>
            <RichText value={copy.lead} />
          </p>
          <div className={`${styles.actions} no-print`}>
            <a className={styles.primary} href="#contact">
              {copy.primaryCta}
              <span aria-hidden="true">→</span>
            </a>
            <button type="button" className={styles.secondary} onClick={() => window.print()}>
              {copy.printCta}
            </button>
          </div>
        </div>

        <Reveal>
          <dl className={styles.facts}>
            {facts.map((fact, i) => (
              <div key={fact.label} className={styles.fact} style={{ '--i': i } as CSSProperties}>
                <dt className={styles.factLabel}>{fact.label}</dt>
                <dd className={styles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
