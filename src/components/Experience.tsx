import type { Job } from '../i18n';
import { RichText } from './RichText';
import styles from './Experience.module.css';

function Role({ value }: { value: string }) {
  const [from, to] = value.split(' → ');
  if (!to) return value;
  return (
    <>
      {from} → <span className={styles.nowrap}>{to}</span>
    </>
  );
}

export function Experience({ jobs }: { jobs: readonly Job[] }) {
  return jobs.map((job) => (
    <article key={job.company} className={styles.job}>
      <div className={styles.meta}>
        <h3 className={styles.company}>{job.company}</h3>
        <p className={styles.role}>
          <Role value={job.role} />
        </p>
        <p className={styles.period}>{job.period}</p>
      </div>
      <div className={styles.body}>
        <p className={styles.summary}>{job.summary}</p>
        <ul className={styles.highlights}>
          {job.highlights.map((line, i) => (
            <li key={i}>
              <RichText value={line} />
            </li>
          ))}
        </ul>
        <p className={`print-only ${styles.tags}`}>{job.tags.join(' · ')}</p>
      </div>
    </article>
  ));
}
