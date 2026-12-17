import { useEffect } from 'react';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Integrations } from './components/Integrations';
import { Nav } from './components/Nav';
import { Section } from './components/Section';
import { Strengths } from './components/Strengths';
import { contactLinks, contactName } from './config/contact';
import { useLocale } from './hooks/useLocale';
import { useTheme } from './hooks/useTheme';
import { content } from './i18n';

export function App() {
  const [locale, setLocale] = useLocale();
  const [theme, toggleTheme] = useTheme();
  const t = content[locale];
  const name = contactName(locale);

  useEffect(() => {
    document.title = name ? `${name} — ${t.meta.title}` : t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [name, t]);

  return (
    <>
      <Nav
        name={name}
        copy={t.nav}
        locale={locale}
        onLocaleChange={setLocale}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main>
        <Hero name={name} role={t.footer.role} copy={t.hero} facts={t.facts} />

        <Section id="experience" index={1} eyebrow={t.experience.eyebrow} title={t.experience.title}>
          <Experience jobs={t.experience.jobs} />
        </Section>

        <Section id="track-record" index={2} eyebrow={t.integrations.eyebrow} title={t.integrations.title}>
          <Integrations items={t.integrations.items} note={t.integrations.note} />
        </Section>

        <Section id="strengths" index={3} eyebrow={t.strengths.eyebrow} title={t.strengths.title}>
          <Strengths items={t.strengths.items} />
        </Section>

        <Section id="contact" index={4} eyebrow={t.contact.eyebrow} title={t.contact.title}>
          <Contact copy={t.contact} links={contactLinks} />
        </Section>
      </main>

      <Footer name={name} role={t.footer.role} updated={t.footer.updated} />
    </>
  );
}
