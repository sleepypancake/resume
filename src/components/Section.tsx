import { useState, type ReactNode } from 'react';
import { useOnEnter } from '../hooks/useOnEnter';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { Selection } from './Selection';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/** A page section whose heading gets "selected" as it scrolls into view, and again on hover. */
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-title`;
  const reduced = useReducedMotion();
  const [sweeping, setSweeping] = useState(false);
  const sweep = () => setSweeping(!reduced);
  const ref = useOnEnter<HTMLHeadingElement>(sweep, 0.6);

  return (
    <section id={id} className={`container ${styles.section}`} aria-labelledby={headingId}>
      <div className={styles.head}>
        <h2 ref={ref} id={headingId} className={styles.title} onMouseEnter={sweep}>
          <Selection sweep={sweeping ? 'slow' : undefined} onSweepEnd={() => setSweeping(false)} />
          <span className={styles.text}>{title}</span>
        </h2>
      </div>
      {children}
    </section>
  );
}
