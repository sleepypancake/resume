import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Delivery Lead',
    description:
      'Delivery Lead with 6+ years in tech and 3+ years in fintech & crypto. Former frontend engineer, led a stream of ~20 specialists and shipped 8 financial integrations.',
  },
  nav: {
    experience: 'Experience',
    integrations: 'Track record',
    strengths: 'Strengths',
    contact: 'Contact',
    language: 'Language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
  },
  hero: {
    status: 'Open to new roles · Based in Armenia · Remote',
    headline: { plain: 'From roadmap', accent: 'to stable production.' },
    lead: [
      'Delivery Lead with ',
      { strong: '6+ years in tech' },
      ' and ',
      { strong: '3+ years in fintech & crypto' },
      '. I started as a frontend engineer and grew into leading a stream of ~20 people: I build the process, align engineering, business and partners, and ship — including ',
      { strong: '8 financial integrations' },
      ' with banks and technology partners.',
    ],
    primaryCta: 'Get in touch',
    printCta: 'Save as PDF',
  },
  facts: [
    { value: '8', label: 'integrations with banks and partners shipped' },
    { value: '~20', label: 'specialists in the stream, 11 direct reports' },
    { value: '6+', label: 'years in tech' },
    { value: '3+', label: 'years in fintech & crypto' },
  ],
  experience: {
    eyebrow: 'Experience',
    title: 'From writing the frontend to owning delivery',
    jobs: [
      {
        period: 'Feb 2023 — Dec 2026',
        company: 'Crypto exchange',
        role: 'Frontend Engineer → Delivery Lead / Stream Lead',
        summary:
          'Joined as a frontend engineer and was promoted to own delivery for one of the core domains — assets and wallet.',
        highlights: [
          'Led a stream of ~20 specialists across cross-functional teams, with 11 people under direct management.',
          'Delivered 8 financial integrations with banks and banking-technology partners in a regulated environment.',
          'Built Scrum from scratch: planning, reviews, retrospectives, Definition of Ready and Definition of Done.',
          'Hired, grew and ran performance reviews for the team; owned release management for the domain.',
        ],
        tags: ['Delivery management', 'Team leadership', 'Banking & payments', 'Regulated environment', 'Hiring'],
      },
      {
        period: 'Aug 2021 — Feb 2023',
        company: 'AIC Robotics',
        role: 'Frontend Engineer',
        summary: 'Built SPA and PWA applications with React, TypeScript and Next.js.',
        highlights: [
          'Developed a news portal with custom CMS tooling and editorial workflows.',
          'Contributed to architecture improvements and set up CI/CD.',
        ],
        tags: ['React', 'TypeScript', 'Next.js', 'CI/CD'],
      },
      {
        period: 'Aug 2020 — Aug 2021',
        company: 'Ekaterininskaya Clinic',
        role: 'Web Developer',
        summary: 'Developed and maintained healthcare web platforms and patient-facing services.',
        highlights: [
          'Built appointment scheduling and online payments — my first experience with money moving through code.',
        ],
        tags: ['Web development', 'Online payments'],
      },
    ],
  },
  integrations: {
    eyebrow: 'Track record',
    title: '8 financial integrations, live in production',
    items: [
      'Banking partner integration',
      'Payment rail connection',
      'Asset operations flow',
      'Compliance-gated rollout',
      'Cross-border settlement',
      'Custody partner',
      'Reconciliation pipeline',
      'Production go-live',
    ],
    note: 'Each one was coordinated end to end with banks and technology partners, within the constraints of a regulated financial environment. Nothing shipped until engineering, product, business and the partner agreed on the same definition of “done”.',
  },
  strengths: {
    eyebrow: 'Strengths',
    title: 'What I bring to a team',
    items: [
      {
        title: 'Team leadership',
        text: 'Set priorities, unblock people and keep delivery predictable — even when scope shifts under partner or regulatory pressure.',
      },
      {
        title: 'Process from zero',
        text: 'Built Scrum from scratch: planning, reviews, retros, DoR and DoD. The rhythm a team needs as it grows, without ceremony for its own sake.',
      },
      {
        title: 'Roadmap execution',
        text: 'Turn a roadmap into shipped product, sequencing work so the riskiest pieces get solved early rather than discovered late.',
      },
      {
        title: 'External integrations',
        text: 'Run integrations directly with banks and partners — both the technical handshake and the relationship that keeps it moving.',
      },
      {
        title: 'Engineering background',
        text: 'Three years of hands-on frontend work. I speak the team’s language and can weigh estimates, architecture and technical risk myself.',
      },
      {
        title: 'Stakeholder alignment',
        text: 'Keep engineering, product, business and external partners on one page. Also hiring, onboarding and performance management.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Looking for my next team',
    text: 'Open to Delivery Lead, Delivery Manager and Engineering Manager roles — in fintech or any product where shipping reliably matters. Telegram or email is the fastest way to reach me.',
    labels: { email: 'Email', linkedin: 'LinkedIn', phone: 'Phone', telegram: 'Telegram' },
  },
  footer: { role: 'Delivery Lead', updated: 'Updated December 2026' },
};
