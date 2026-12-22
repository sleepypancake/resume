import type { ContactLink } from '../config/contact';
import type { Content } from '../i18n';
import { Farewell } from './Farewell';
import styles from './Contact.module.css';

interface ContactProps {
  copy: Content['contact'];
  footer: Content['footer'];
  links: readonly ContactLink[];
}

export function Contact({ copy, footer, links }: ContactProps) {
  // The phone number goes into the PDF only.
  const buttons = links.filter((link) => link.id !== 'phone');

  return (
    <>
      <p className={`lead ${styles.text}`}>{copy.text}</p>
      <div className={styles.buttons}>
        {buttons.map((link) => (
          <a
            key={link.id}
            className={styles.button}
            href={link.href}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {copy.labels[link.id]}
          </a>
        ))}
      </div>
      <button type="button" className={styles.pdf} onClick={() => window.print()}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />
        </svg>
        {footer.printCta}
      </button>
      <Farewell key={footer.farewell} text={footer.farewell} />
      <p className={styles.updated}>{footer.updated}</p>
    </>
  );
}
