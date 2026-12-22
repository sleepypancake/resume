import styles from './Integrations.module.css';

interface IntegrationsProps {
  lead: string;
  items: readonly string[];
}

/** Glass cards over a few soft circles. */
export function Integrations({ lead, items }: IntegrationsProps) {
  return (
    <>
      <p className={`lead ${styles.lead}`}>{lead}</p>
      <div className={styles.stage}>
        <div className={styles.circles} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <ol className={styles.grid}>
          {items.map((label) => (
            <li key={label} className={styles.card}>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
