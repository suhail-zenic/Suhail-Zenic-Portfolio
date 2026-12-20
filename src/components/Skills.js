import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLayout, FiServer, FiDatabase, FiShuffle, FiTool } from 'react-icons/fi';
import { SectionHeader, reveal } from './utils';

const CATEGORIES = [
  {
    key: 'frontend',
    title: 'Frontend',
    icon: FiLayout,
    blurb: 'Interfaces that feel fast on a real phone and stay accessible for everyone.',
    skills: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'React Hooks',
      'React Router',
      'HTML5',
      'CSS3',
      'SCSS / SASS',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive & mobile-first',
      'WCAG accessibility'
    ]
  },
  {
    key: 'backend',
    title: 'Backend & data',
    icon: FiServer,
    blurb: 'APIs and services that stay correct under load, retries and restarts.',
    skills: [
      'C#',
      '.NET',
      'ASP.NET Core Web API',
      'SignalR',
      'Background Services',
      'Dependency Injection',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Entity Framework Core',
      'MongoDB'
    ]
  },
  {
    key: 'architecture',
    title: 'Architecture',
    icon: FiDatabase,
    blurb: 'Structure that keeps a codebase easy to change a year from now.',
    skills: ['Clean Architecture', 'CQRS', 'Multi-tenant SaaS', 'Transactional Outbox', 'Idempotent Webhooks']
  },
  {
    key: 'integrations',
    title: 'APIs & integrations',
    icon: FiShuffle,
    blurb: 'Getting systems to talk to each other cleanly, securely and only once.',
    skills: [
      'RESTful API design',
      'GraphQL',
      'Webhooks',
      'JWT / OAuth',
      'Stripe',
      'Payment gateways',
      'Shipping integrations',
      'Third-party apps',
      'Shopify & Shopify Plus',
      'Shopify Admin REST & GraphQL',
      'Metafields',
      'Shopify Flow'
    ]
  },
  {
    key: 'tools',
    title: 'Tools, quality & AI',
    icon: FiTool,
    blurb: 'Shipping with tests, pipelines and AI tools so quality keeps pace with speed.',
    skills: [
      'Git',
      'GitHub Actions',
      'Docker',
      'CI/CD',
      'xUnit',
      'Testcontainers',
      'Postman',
      'Figma',
      'ngrok',
      'Core Web Vitals',
      'SEO',
      'Claude',
      'GitHub Copilot',
      'Cursor',
      'Antigravity'
    ]
  }
];

const Skills = () => {
  const [active, setActive] = useState(CATEGORIES[0].key);
  const cat = CATEGORIES.find((c) => c.key === active);

  return (
    <section id="skills" className="section section--tint">
      <div className="container">
        <SectionHeader eyebrow="Toolbox" title="My full" accent="stack">
          Everything I reach for, from the first component to the deploy pipeline. Pick a layer.
        </SectionHeader>

        <motion.div className="stack" {...reveal}>
          <div className="stack__tabs" role="tablist" aria-label="Skill categories">
            {CATEGORIES.map((c, i) => (
              <button
                key={c.key}
                type="button"
                role="tab"
                aria-selected={active === c.key}
                className={`stack__tab ${active === c.key ? 'is-active' : ''}`}
                onClick={() => setActive(c.key)}
              >
                <span className="mono">0{i + 1}</span>
                <c.icon />
                <span>{c.title}</span>
              </button>
            ))}
          </div>

          <div className="card stack__panel" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <p className="stack__blurb">{cat.blurb}</p>
                <ul className="skill-cloud">
                  {cat.skills.map((s, i) => (
                    <motion.li
                      key={s}
                      className="skill-pill"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.05 + i * 0.03, duration: 0.3 }}
                    >
                      {s}
                    </motion.li>
                  ))}
                </ul>
                <p className="stack__count mono">
                  {String(cat.skills.length).padStart(2, '0')} tools in this layer
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
