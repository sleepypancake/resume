import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  index: number;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

/** A numbered chapter: label column on the left, content on the right. */
export function Section({ id, index, eyebrow, title, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.aside} aria-hidden="true">
          <span className={styles.index}>{String(index).padStart(2, '0')}</span>
          <span>{eyebrow}</span>
        </div>
        <div className={styles.body}>
          <Reveal>
            <h2 id={headingId} className={styles.title}>
              {title}
            </h2>
          </Reveal>
          {children}
        </div>
      </div>
    </section>
  );
}
