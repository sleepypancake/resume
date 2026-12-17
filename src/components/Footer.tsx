import styles from './Footer.module.css';

interface FooterProps {
  name: string;
  role: string;
  updated: string;
}

export function Footer({ name, role, updated }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>
          {name} — {role}
        </span>
        <span>{updated}</span>
      </div>
    </footer>
  );
}
