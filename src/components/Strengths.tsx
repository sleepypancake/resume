import type { Strength } from '../i18n';
import { Reveal } from './Reveal';
import styles from './Strengths.module.css';

export function Strengths({ items }: { items: readonly Strength[] }) {
  return (
    <ul className={styles.grid}>
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal className={styles.item}>
            <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
