import styles from './Selection.module.css';

/**
 * A text-selection highlight with two drag handles, filling its positioned parent.
 * `sweep` replays the drag from left to right.
 */
export function Selection({ sweep, onSweepEnd }: { sweep?: 'slow' | 'fast' | undefined; onSweepEnd?: () => void }) {
  return (
    <span className={`${styles.selection} ${sweep ? styles[sweep] : ''}`} aria-hidden="true">
      <span className={styles.fill} />
      <span className={styles.start} />
      <span className={styles.end} onAnimationEnd={onSweepEnd} />
    </span>
  );
}
