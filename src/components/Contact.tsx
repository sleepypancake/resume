import type { Content } from '../i18n';
import type { ContactLink } from '../config/contact';
import { Reveal } from './Reveal';
import styles from './Contact.module.css';

interface ContactProps {
  copy: Content['contact'];
  links: readonly ContactLink[];
}

export function Contact({ copy, links }: ContactProps) {
  return (
    <>
      <Reveal>
        <p className={styles.text}>{copy.text}</p>
      </Reveal>
      <Reveal>
        <ul className={styles.list}>
          {links.map((link) => (
            <li key={link.id}>
              <a
                className={styles.row}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className={styles.label}>{copy.labels[link.id]}</span>
                <span className={styles.value}>{link.value}</span>
                <span className={styles.arrow} aria-hidden="true">
                  {link.external ? '↗' : '→'}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
