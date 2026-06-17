import React, { useEffect, useRef, useState } from "react";
import './Resume.css';
/**
 * ──────────────────────────────────────────────────────────────
 * CONTACT CONFIG
 * All personal contact data lives in one place. Edit here only.
 * ──────────────────────────────────────────────────────────────
 */
const CONTACT = {
  name: process.env.REACT_APP_CONTACT_NAME ?? "",
  email: process.env.REACT_APP_CONTACT_EMAIL ?? "",
  linkedinUrl: process.env.REACT_APP_CONTACT_LINKEDIN_URL ?? "",
  linkedinLabel: process.env.REACT_APP_CONTACT_LINKEDIN_LABEL ?? "",
  phone: process.env.REACT_APP_CONTACT_PHONE ?? "",
  phoneHref: process.env.REACT_APP_CONTACT_PHONE_HREF ?? "",
  telegram: process.env.REACT_APP_CONTACT_TELEGRAM ?? "",
  telegramUrl: process.env.REACT_APP_CONTACT_TELEGRAM_URL ?? "",
};

/**
 * Career path, ordered DESCENDING — current role first, earliest last.
 */
const CAREER = [
  {
    period: "CURRENT — DELIVERY LEAD / STREAM LEAD",
    title: "Owning delivery across assets & wallet",
    desc: "Own delivery and execution for one of the exchange's core domains — assets and wallet functionality. Lead a stream of ~20 specialists across cross-functional teams, with 11 engineers and specialists under direct management. Built Scrum processes from scratch — planning, reviews, retrospectives, DoR and DoD. Participate in hiring, team development and performance management. Successfully delivered 8 financial integrations with banks and banking technology partners",
    tags: ["team leadership", "banking & payments", "regulated environment", "hiring & performance", "release management"],
    current: true,
  },
  {
    period: "FEB 2023 – PRESENT · FOUNDATION",
    title: "Frontend Engineer → Delivery Lead, Leading Crypto Exchange",
    desc: "Joined as a Frontend Engineer and progressed into Delivery Lead and Stream Lead — earning ownership of one of the exchange's core domains by shipping, not by title change alone.",
    tags: ["internal promotion", "assets & wallet domain"],
  },
  {
    period: "AUG 2021 – FEB 2023",
    title: "Frontend Engineer → AIC Robotics",
    desc: "Built SPA and PWA applications with React, TypeScript and Next.js, including a news portal with custom CMS tooling and content workflows. Contributed to architecture improvements and CI/CD setup.",
    tags: ["React / TypeScript", "Next.js", "CI/CD"],
  },
  {
    period: "AUG 2020 – AUG 2021",
    title: "Web Developer → Ekaterininskaya Clinic",
    desc: "Developed and maintained healthcare web platforms and patient-facing services, including appointment scheduling and online payment functionality — first hands-on experience with money moving through code.",
    tags: ["web development", "online payments"],
  },
];

const INTEGRATIONS = [
  "Banking partner integration",
  "Payment rail connection",
  "Asset operations flow",
  "Compliance-gated rollout",
  "Cross-border settlement",
  "Custody / asset partner",
  "Reconciliation pipeline",
  "Production go-live",
];

const CAPABILITIES = [
  { ix: "/team", h: "Engineering team leadership", p: "Manage engineering teams day to day — setting priorities, unblocking work, and keeping delivery predictable even when scope shifts under regulatory or partner pressure." },
  { ix: "/bank", h: "Banking & payment coordination", p: "Coordinate integrations directly with banks and payment partners — the technical handshake and the relationship that keeps it moving." },
  { ix: "/road", h: "Roadmap execution", p: "Turn a roadmap into shipped product. Sequence work so the riskiest, most regulated pieces get solved early, not discovered late." },
  { ix: "/proc", h: "Delivery process from zero", p: "Built Scrum processes from scratch — planning, reviews, retrospectives, Definition of Ready and Definition of Done — the rhythm a fast-growing exchange needs as it scales." },
  { ix: "/ops", h: "Asset & wallet operations", p: "Own delivery for the assets and wallet domain end to end — the workflows that keep balances and transactions correct once a feature is live." },
  { ix: "/comms", h: "Stakeholder & team alignment", p: "Strong communicator across engineering, product, business, and external partners. Also active in hiring, team development and performance management for a stream of ~20 specialists." },
];

function useReveal() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setInView(true)),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ as: Tag = "div", className = "", style, children }) {
  const [ref, inView] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "in" : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  );
}

export default function Resume() {
  const railRef = useRef(null);
  const [railOn, setRailOn] = useState(false);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setRailOn(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="page">

      <nav>
        <div className="nav-inner">
          <div className="nav-mark"><span className="dot" />{CONTACT.name}</div>
          <div className="nav-links">
            <a href="#path">Path</a>
            <a href="#integrations">Integrations</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="#contact">Get in touch</a>
        </div>
      </nav>

      <header className="hero">
        <div className="wrap hero-inner">
          <div className="eyebrow"><span className="pulse" /><span className="mono">ARMENIA · REMOTE · OPEN TO NEW OPPORTUNITIES</span></div>
          <h1>
            <span className="role">I ship the rails </span>
            <span className="role silver-text"> money actually moves on.</span>
          </h1>
          <p className="hero-sub">
            Delivery Lead with <strong>5+ years in technology</strong> and <strong>3+ years in fintech &amp; crypto</strong>.
            I take products from idea to a stable production - leading the engineering, banking, and partner work behind 8 live financial integrations.
            </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#path">See the path →</a>
            <a className="btn btn-secondary" href="#contact">Contact details</a>
          </div>
        </div>

        <div className="wrap">
          <Reveal className="stat-strip">
            <div className="stat">
              <div className="stat-num">8</div>
              <div className="stat-label mono">bank &amp; partner integrations shipped</div>
            </div>
            <div className="stat stat-indent">
              <div className="stat-num">5+</div>
              <div className="stat-label mono">years in technology</div>
            </div>
            <div className="stat">
              <div className="stat-num">3+</div>
              <div className="stat-label mono">years in fintech &amp; crypto</div>
            </div>
            <div className="stat">
              <div className="stat-num">~20</div>
              <div className="stat-label mono">specialists across the stream</div>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="block" id="path">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <div className="section-tag mono">Career path</div>
              <h2>From writing the frontend to owning the roadmap</h2>
            </div>
          </Reveal>

          <div className="track">
            {CAREER.map((stop, i) => (
              <Reveal
                key={i}
                className={`track-stop ${stop.current ? "current" : ""}`}
              >
                <div className="track-period mono">{stop.period}</div>
                <div className="track-title" dangerouslySetInnerHTML={{ __html: stop.title.replace("→", '<span class="sep">→</span>') }} />
                <div className="track-desc">{stop.desc}</div>
                <div className="track-tags">
                  {stop.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block" id="integrations">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <div className="section-tag mono">Track record</div>
              <h2>8 financial integrations, shipped with banks and tech partners</h2>
            </div>
          </Reveal>

          <Reveal className="rail-card">
            <div className="rail-track" ref={railRef}>
              <div className="rail-line" />
              <div
                className="rail-line-fill"
                style={{ width: railOn ? "100%" : "0%" }}
              />
              {INTEGRATIONS.map((_, i) => (
                <div
                  key={i}
                  className="rail-node"
                  style={{
                    left: `${6 + i * 13}%`,
                    opacity: railOn ? 1 : 0,
                  }}
                  data-n={String(i + 1).padStart(2, "0")}
                />
              ))}
            </div>

            <div className="integration-grid">
              {INTEGRATIONS.map((label, i) => (
                <div className="integration-cell" key={label}>
                  <span className="i-num mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="i-label">{label}</span>
                </div>
              ))}
            </div>

            <p className="rail-caption">
              Each node above is a real launch — coordinated end-to-end with banks and technology partners, inside the compliance constraints of a regulated financial environment. No integration shipped without engineering, product, business, and partner teams agreeing on the same definition of &ldquo;done.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      <section className="block" id="capabilities">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <div className="section-tag mono">What I bring</div>
              <h2>Delivery leadership built for regulated finance</h2>
            </div>
          </Reveal>

          <Reveal className="cap-grid">
            {CAPABILITIES.map((c) => (
              <div className="cap-cell" key={c.ix}>
                <h3><span className="ix mono">{c.ix}</span>{c.h}</h3>
                <p>{c.p}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="contact-block" id="contact">
        <div className="wrap">
          <Reveal>
            <div className="section-tag mono" style={{ marginBottom: 14 }}>Let&rsquo;s talk</div>
            <h2>Ready to bring this to Banco Plata.</h2>
            <p>I&rsquo;d welcome the chance to talk about how my experience in regulated fintech and crypto applies to what Banco Plata is building next.</p>
            <div className="contact-cards">
              <a className="contact-card" href={`mailto:${CONTACT.email}`}>
                <div className="c-label">Email</div>
                <div className="c-value">{CONTACT.email}</div>
              </a>
              <a className="contact-card" href={CONTACT.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <div className="c-label">LinkedIn</div>
                <div className="c-value">{CONTACT.linkedinLabel}</div>
              </a>
              <a className="contact-card" href={`tel:${CONTACT.phoneHref}`}>
                <div className="c-label">Phone</div>
                <div className="c-value">{CONTACT.phone}</div>
              </a>
              <a className="contact-card" href={CONTACT.telegramUrl} target="_blank" rel="noopener noreferrer">
                <div className="c-label">Telegram</div>
                <div className="c-value">{CONTACT.telegram}</div>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer>
        <div className="wrap mono">{CONTACT.name} — Delivery Lead, Fintech Integrations</div>
      </footer>
    </div>
  );
}

