import NumberFlow, { continuous } from '@number-flow/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useOnEnter } from '../hooks/useOnEnter';
import type { Fact } from '../i18n';
import styles from './Facts.module.css';

const ROLL = { duration: 1700, easing: 'cubic-bezier(.2,.75,.15,1)' };
const PLUGINS = [continuous];

/** Mounts at zero and rolls up to the value, so a new `key` replays it. */
function RollingNumber({ fact }: { fact: Fact }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setValue(fact.value), 80);
    return () => window.clearTimeout(timer);
  }, [fact.value]);

  return (
    <NumberFlow
      value={value}
      locales="en-US"
      plugins={PLUGINS}
      transformTiming={ROLL}
      spinTiming={ROLL}
      {...(fact.prefix ? { prefix: fact.prefix } : {})}
      {...(fact.suffix ? { suffix: fact.suffix } : {})}
    />
  );
}

export function Facts({ facts }: { facts: readonly Fact[] }) {
  const [run, setRun] = useState(0);
  const lastRun = useRef(0);
  const play = () => {
    const now = Date.now();
    if (now - lastRun.current < 2600) return;
    lastRun.current = now;
    setRun((n) => n + 1);
  };
  const ref = useOnEnter<HTMLDListElement>(play, 0.35);

  return (
    <dl ref={ref} className={`container ${styles.facts}`} onMouseEnter={play}>
      {facts.map((fact) => {
        const text = `${fact.prefix ?? ''}${fact.value}${fact.suffix ?? ''}`;
        const { total, from, to } = fact.scale;
        return (
          <div key={fact.label} className={styles.fact}>
            <dt className={styles.label}>{fact.label}</dt>
            <dd className={styles.value}>
              <span className={styles.plain}>{text}</span>
              <span className={styles.number} aria-hidden="true">
                {run > 0 && <RollingNumber key={run} fact={fact} />}
              </span>
              <span className={styles.scale} aria-hidden="true">
                {run > 0 &&
                  Array.from({ length: total }, (_, i) => (
                    <span
                      key={`${run}-${i}`}
                      className={i >= from && i < to ? styles.filled : undefined}
                      style={{ '--delay': `${0.25 + (i * 0.9) / total}s` } as CSSProperties}
                    />
                  ))}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
