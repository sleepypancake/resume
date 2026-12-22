import { useEffect, useMemo } from 'react';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Facts } from './components/Facts';
import { Hero } from './components/Hero';
import { Integrations } from './components/Integrations';
import { Nav } from './components/Nav';
import { Section } from './components/Section';
import { Strengths } from './components/Strengths';
import { contactLinks, contactName } from './config/contact';
import { useLocale } from './hooks/useLocale';
import { content } from './i18n';

export function App() {
  const [locale, setLocale] = useLocale();
  const t = content[locale];
  const name = contactName(locale);
  const phrases = useMemo(() => t.strengths.items.map((item) => item.title), [t]);

  useEffect(() => {
    document.title = name ? `${name} — ${t.meta.title}` : t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [name, t]);

  return (
    <>
      <Nav name={name || t.footer.role} copy={t.nav} locale={locale} onLocaleChange={setLocale} />

      <main>
        <Hero
          name={name}
          role={t.footer.role}
          copy={t.hero}
          phrases={phrases}
          links={contactLinks}
          labels={t.contact.labels}
        />
        <Facts key={locale} facts={t.facts} />

        <Section id="experience" title={t.experience.title}>
          <Experience jobs={t.experience.jobs} />
        </Section>

        <Section id="track-record" title={t.integrations.title}>
          <Integrations lead={t.integrations.lead} items={t.integrations.items} />
        </Section>

        <Section id="strengths" title={t.strengths.title}>
          <Strengths items={t.strengths.items} />
        </Section>

        <div className="no-print">
          <Section id="contact" title={t.contact.title}>
            <Contact copy={t.contact} footer={t.footer} links={contactLinks} />
          </Section>
        </div>
      </main>
    </>
  );
}
