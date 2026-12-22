import { useEffect, useState } from 'react';
import waving from '../assets/waving.png';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { useOnEnter } from '../hooks/useOnEnter';
import styles from './Farewell.module.css';

/** The page signs off the way it started: a picture and a typed line. */
export function Farewell({ text }: { text: string }) {
  const still = useReducedMotion();
  const [seen, setSeen] = useState(false);
  const [length, setLength] = useState(0);
  const ref = useOnEnter<HTMLParagraphElement>(() => setSeen(true), 0.6);

  useEffect(() => {
    if (!seen || length >= text.length) return;
    const timer = window.setTimeout(() => setLength(length + 1), length === 0 ? 450 : 80);
    return () => window.clearTimeout(timer);
  }, [seen, length, text]);

  return (
    <p ref={ref} className={`${styles.farewell} ${seen ? styles.seen : ''}`}>
      <img className={styles.picture} src={waving} alt="" width="265" height="299" />
      <span className={styles.line}>
        <span className={styles.ghost}>{text}</span>
        <span className={styles.typed} aria-hidden="true">
          {still ? text : text.slice(0, length)}
          <span className="caret" />
        </span>
      </span>
    </p>
  );
}
