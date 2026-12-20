import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { FiCheck, FiLayout, FiServer, FiShuffle } from 'react-icons/fi';
import { SectionHeader, reveal, startProject } from './utils';

const Counter = ({ to, suffix = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v))
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

const STATS = [
  { to: 3, suffix: '+', label: 'Years building web apps & APIs' },
  { to: 50, suffix: '+', label: 'Client stores integrated' },
  { to: 77, suffix: '', label: 'Automated tests in my SaaS projects' },
  { to: 2, suffix: '', label: 'Full-stack products live in production' }
];

const CARES = [
  'Correctness enforced by the database, not by hope',
  'Clean Architecture & CQRS that stays readable',
  'Idempotent webhooks and a transactional outbox',
  'Secure auth: rotating refresh tokens, tenant isolation',
  'Tests, Docker and CI/CD from day one'
];

const FOCUS = [
  {
    icon: FiLayout,
    title: 'Frontend',
    text: 'Responsive, accessible React & TypeScript apps and dashboards, built from Figma into reusable components.',
    tags: ['React 19', 'TypeScript', 'Tailwind']
  },
  {
    icon: FiServer,
    title: 'Backend',
    text: 'ASP.NET Core Web APIs in C# on PostgreSQL, with JWT / OAuth, background services and real-time SignalR.',
    tags: ['.NET 10', 'EF Core', 'PostgreSQL']
  },
  {
    icon: FiShuffle,
    title: 'Integrations',
    text: 'Payment gateways, shipping providers, Stripe and Shopify Admin APIs wired together with reliable webhooks.',
    tags: ['REST', 'GraphQL', 'Webhooks']
  }
];

const About = () => (
  <section id="about" className="section">
    <div className="container">
      <SectionHeader eyebrow="About me" title="Full stack, front to back." accent="I ship the whole thing." />

      <div className="bento">
        <motion.article className="card bento__intro" {...reveal}>
          <div className="avatar-badge" aria-hidden>
            SM
          </div>
          <h3>Hi, I&apos;m Suhail 👋</h3>
          <p>
            I&apos;m a Full Stack Developer from Kochi, India. I build responsive, component-based front ends with
            React and TypeScript, and secure, scalable back ends with .NET (C#, ASP.NET Core Web API) and PostgreSQL,
            including multi-tenant SaaS with Stripe payments.
          </p>
          <p>
            Day to day I design REST and GraphQL APIs, integrate payment gateways, shipping providers and third-party
            services, and build webhook-driven automation for e-commerce platforms. I work directly with clients from
            requirements to deployment, and use AI coding tools (Claude, Copilot, Cursor) to ship clean, reliable code
            faster.
          </p>
          <button type="button" className="btn btn--ink" onClick={() => startProject()}>
            Let&apos;s work together
          </button>
        </motion.article>

        <motion.div className="bento__stats" {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
          {STATS.map((s) => (
            <div key={s.label} className="card glow stat">
              <span className="stat__num">
                <Counter to={s.to} suffix={s.suffix} />
              </span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.article className="card card--forest bento__cares" {...reveal} transition={{ ...reveal.transition, delay: 0.15 }}>
          <span className="eyebrow eyebrow--light">What I care about</span>
          <ul className="checklist">
            {CARES.map((c) => (
              <li key={c}>
                <span className="checklist__tick">
                  <FiCheck />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </motion.article>

        {FOCUS.map((f, i) => (
          <motion.article
            key={f.title}
            className="card glow focus"
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.1 + i * 0.08 }}
          >
            <span className="focus__icon">
              <f.icon />
            </span>
            <h4>{f.title}</h4>
            <p>{f.text}</p>
            <div className="tags">
              {f.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
