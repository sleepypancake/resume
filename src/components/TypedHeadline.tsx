import { useEffect, useState } from 'react';
import { Selection } from './Selection';
import styles from './TypedHeadline.module.css';

interface TypedHeadlineProps {
  /** Typed in order: shown, selected, deleted. The first line returns at the end and stays. */
  lines: readonly string[];
  still: boolean;
}

/**
 * The typewriter line of the first screen. It reads `lines` once, when mounted:
 * give it a new `key` to replay it or to switch the language.
 */
export function TypedHeadline({ lines, still }: TypedHeadlineProps) {
  const first = lines[0] ?? '';
  const [text, setText] = useState(first);
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    if (still) return;
    let timer = 0;
    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    async function play() {
      await wait(1800);
      for (const line of [...lines.slice(1), first]) {
        if (cancelled) return;
        setSelected(true);
        await wait(800);
        setText('');
        setSelected(false);
        await wait(250);
        for (let i = 1; i <= line.length; i++) {
          if (cancelled) return;
          setText(line.slice(0, i));
          await wait(line === first ? 75 : 50);
        }
        await wait(800);
      }
    }
    void play();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lines, first, still]);

  return (
    <h1 className={styles.headline}>
      <span className="visually-hidden">{first.replace('\n', ' — ')}</span>
      {/* Invisible, keeps the width of the full name so nothing jumps while typing. */}
      <span className={styles.ghost} aria-hidden="true">
        {first}
      </span>
      <span className={styles.typed} aria-hidden="true">
        {selected && (
          <span className={styles.selected}>
            <Selection sweep="fast" />
          </span>
        )}
        <span className={styles.text}>{text}</span>
        {!selected && <span className="caret" />}
      </span>
    </h1>
  );
}
