import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader, startProject } from './utils';

const POSTS = [
  {
    id: 1,
    title: 'Making double booking impossible',
    excerpt:
      'Why app-level checks lose races, and how a PostgreSQL exclusion constraint plus a 10-request concurrency test made QueueLess bulletproof.',
    category: 'Backend',
    readTime: '8 min',
    tags: ['PostgreSQL', 'Concurrency', 'Testing']
  },
  {
    id: 2,
    title: 'Stripe webhooks that run exactly once',
    excerpt:
      'Signature checks, idempotency keys and storing event IDs, so a retried webhook never charges, emails or fulfils twice.',
    category: 'Integrations',
    readTime: '7 min',
    tags: ['Stripe', 'Webhooks', '.NET']
  },
  {
    id: 3,
    title: 'Rotating refresh tokens with reuse detection',
    excerpt:
      'A practical JWT setup for SPAs: short-lived access tokens, rotating refresh tokens, and revoking a whole session when a stolen one is replayed.',
    category: 'Security',
    readTime: '9 min',
    tags: ['JWT', 'Auth', 'ASP.NET Core']
  },
  {
    id: 4,
    title: 'The transactional outbox, explained simply',
    excerpt:
      'How to send booking reminders without ever losing one or sending one for a booking that rolled back.',
    category: 'Architecture',
    readTime: '6 min',
    tags: ['Outbox', 'Background Services', 'Reliability']
  },
  {
    id: 5,
    title: 'Workflow runs that survive a restart',
    excerpt:
      'Designing FlowForge’s background queue so interrupted runs resume cleanly, with live progress streamed over SignalR.',
    category: 'Architecture',
    readTime: '10 min',
    tags: ['SignalR', 'Queues', 'Workflows']
  },
  {
    id: 6,
    title: 'Hardening outbound HTTP against SSRF',
    excerpt:
      'When users can configure URLs your server calls, here’s how to stop them reaching localhost, cloud metadata and private networks.',
    category: 'Security',
    readTime: '7 min',
    tags: ['Security', 'HTTP', '.NET']
  }
];

const CATEGORIES = ['All', 'Backend', 'Architecture', 'Security', 'Integrations'];

const Blog = () => {
  const [cat, setCat] = useState('All');
  const list = useMemo(() => (cat === 'All' ? POSTS : POSTS.filter((p) => p.category === cat)), [cat]);

  return (
    <section id="blog" className="section">
      <div className="container">
        <div className="section-head-row">
          <SectionHeader eyebrow="Field notes" title="Things I've" accent="learned the hard way">
            Lessons from building QueueLess, FlowForge and client integrations. Full posts are on the way.
          </SectionHeader>
          <div className="chips" role="group" aria-label="Filter notes">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${cat === c ? 'is-active' : ''}`}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.ul className="notes" layout>
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li
                key={p.id}
                layout
                className="note"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="note__num mono">{String(p.id).padStart(2, '0')}</span>
                <div className="note__body">
                  <div className="note__meta mono">
                    <span className="note__cat">{p.category}</span>
                    <span>{p.readTime} read</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                </div>
                <div className="note__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="notes__cta">
          Want these when they&apos;re published?{' '}
          <button type="button" className="link-btn" onClick={() => startProject('Newsletter: count me in')}>
            Let me know →
          </button>
        </p>
      </div>
    </section>
  );
};

export default Blog;
