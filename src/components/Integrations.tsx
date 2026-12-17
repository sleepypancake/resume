import type { CSSProperties } from 'react';
import { useInView } from '../hooks/useInView';
import { Reveal } from './Reveal';
import styles from './Integrations.module.css';

interface IntegrationsProps {
  items: readonly string[];
  note: string;
}

/** Eight launches, lit up one after another like stops on a line. */
export function Integrations({ items, note }: IntegrationsProps) {
  const [ref, inView] = useInView<HTMLOListElement>(0.3);
  return (
    <>
      <ol ref={ref} className={`${styles.grid} ${inView ? styles.on : ''}`}>
        {items.map((label, i) => (
          <li key={label} className={styles.cell} style={{ '--i': i } as CSSProperties}>
            <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.label}>{label}</span>
          </li>
        ))}
      </ol>
      <Reveal>
        <p className={styles.note}>{note}</p>
      </Reveal>
    </>
  );
}
