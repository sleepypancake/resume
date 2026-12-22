import brick from '../assets/brick.png';
import compass from '../assets/compass.png';
import engineer from '../assets/engineer.png';
import handshake from '../assets/handshake.png';
import map from '../assets/map.png';
import plug from '../assets/plug.png';
import type { Strength, StrengthIcon } from '../i18n';
import styles from './Strengths.module.css';

const ICONS: Record<StrengthIcon, string> = { compass, brick, map, plug, engineer, handshake };

export function Strengths({ items }: { items: readonly Strength[] }) {
  return (
    <ul className={styles.grid}>
      {items.map((item) => (
        <li key={item.title} className={styles.item}>
          <h3 className={styles.title}>
            <img className={styles.icon} src={ICONS[item.icon]} alt="" width="96" height="96" />
            {item.title}
          </h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
