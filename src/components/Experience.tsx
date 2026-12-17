import type { Job } from '../i18n';
import { Reveal } from './Reveal';
import styles from './Experience.module.css';

function Role({ value }: { value: string }) {
  const [from, to] = value.split(' → ');
  if (!to) return value;
  return (
    <>
      <span className={styles.roleFrom}>{from}</span>
      <span className={styles.arrow} aria-label="to">
        →
      </span>
      {to}
    </>
  );
}

export function Experience({ jobs }: { jobs: readonly Job[] }) {
  return (
    <ol className={styles.list}>
      {jobs.map((job) => (
        <li key={job.company} className={styles.item}>
          <Reveal className={styles.job}>
            <div className={styles.meta}>
              <p className={styles.period}>{job.period}</p>
              <p className={styles.company}>{job.company}</p>
            </div>
            <div>
              <h3 className={styles.role}>
                <Role value={job.role} />
              </h3>
              <p className={styles.summary}>{job.summary}</p>
              <ul className={styles.highlights}>
                {job.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <ul className={styles.tags} aria-label="Skills">
                {job.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
