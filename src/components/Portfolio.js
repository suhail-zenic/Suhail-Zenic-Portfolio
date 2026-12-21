import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiLock, FiCheck, FiExternalLink, FiCode } from 'react-icons/fi';
import { SectionHeader, reveal, startProject } from './utils';
import { QueueLessMock, FlowForgeMock } from './Mocks';

/** Smaller shots = quicker first paint; mshots first (usually cached well), thum as backup. */
const screenshotSources = (url) => {
  const enc = encodeURIComponent(url);
  return [
    `https://s0.wp.com/mshots/v1/${enc}?w=800`,
    `https://image.thum.io/get/width/800/crop/600/noanimate/${enc}`
  ];
};

export const hostLabel = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

const monogram = (name) => name.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 2).toUpperCase() || '—';

const plate = (hex) => `linear-gradient(160deg, ${hex} 0%, ${hex}cc 55%, #16150f 100%)`;

const StorePreview = ({ url, accent, name, priority }) => {
  const rootRef = useRef(null);
  const imgRef = useRef(null);
  const sources = useMemo(() => screenshotSources(url), [url]);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (priority || shouldLoad) return undefined;
    const node = rootRef.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [priority, shouldLoad]);

  useLayoutEffect(() => {
    const el = imgRef.current;
    if (shouldLoad && el && el.complete && el.naturalWidth > 0) setLoaded(true);
  }, [shouldLoad, sourceIndex]);

  if (sourceIndex >= sources.length) {
    return (
      <div className="shot" ref={rootRef}>
        <div className="shot__plate" style={{ background: plate(accent) }} aria-hidden>
          <FiCode className="shot__fallback-icon" />
          <span className="shot__mono">{monogram(name)}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="shot" ref={rootRef}>
      <div className={`shot__plate ${loaded ? 'shot__plate--hide' : ''}`} style={{ background: plate(accent) }} aria-hidden>
        <span className="shot__mono">{monogram(name)}</span>
      </div>
      {shouldLoad && (
        <img
          ref={imgRef}
          key={`${url}-${sourceIndex}`}
          src={sources[sourceIndex]}
          alt={`Homepage of ${name}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          width={800}
          height={600}
          className={`shot__img ${loaded ? 'shot__img--show' : ''}`}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth === 0) {
              setSourceIndex((i) => i + 1);
              return;
            }
            setLoaded(true);
          }}
          onError={() => {
            setLoaded(false);
            setSourceIndex((i) => i + 1);
          }}
        />
      )}
    </div>
  );
};

const tiltFrames = new WeakMap();

const tilt = (e) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const { clientX, clientY } = e;
  cancelAnimationFrame(tiltFrames.get(el));
  tiltFrames.set(
    el,
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = (clientX - r.left) / r.width - 0.5;
      const y = (clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${x * 8}deg`);
      el.style.setProperty('--rx', `${-y * 8}deg`);
    })
  );
};

const untilt = (e) => {
  cancelAnimationFrame(tiltFrames.get(e.currentTarget));
  e.currentTarget.style.setProperty('--ry', '0deg');
  e.currentTarget.style.setProperty('--rx', '0deg');
};

/* ---------- Featured products (from the CV) ---------- */
const PROJECTS = [
  {
    id: 'queueless',
    index: '01',
    name: 'QueueLess',
    kind: 'Multi-tenant SaaS booking platform',
    url: 'https://queueless-evna.onrender.com/',
    accent: '#d4ff3a',
    Mock: QueueLessMock,
    stack: ['React 19', '.NET 10', 'PostgreSQL', 'Stripe', 'Docker'],
    summary:
      'A booking platform for salons and clinics, built with Clean Architecture + CQRS: a branded booking flow, calendar, analytics and team scheduling.',
    metric: { value: '1 of 10', label: 'concurrent bookings succeed. Double booking is impossible at the database level.' },
    highlights: [
      'PostgreSQL exclusion constraint, proven by a test firing 10 concurrent requests at one slot',
      'Stripe Checkout with idempotent webhooks',
      'Time-zone-aware availability engine (DST, buffers, notice periods)',
      'Email reminders via a transactional outbox',
      'Rotating refresh tokens with reuse detection, tenant isolation and rate limiting',
      '37 tests (xUnit + Testcontainers), Docker and CI/CD'
    ]
  },
  {
    id: 'flowforge',
    index: '02',
    name: 'FlowForge',
    kind: 'Visual workflow automation platform',
    url: 'https://flowforge-cx2t.onrender.com/',
    accent: '#ff5a36',
    Mock: FlowForgeMock,
    stack: ['React 19', 'TypeScript', '.NET 10', 'SignalR', 'Docker'],
    summary:
      'A full-stack workflow automation tool with a drag-and-drop editor and pluggable integration nodes, like a self-built Zapier.',
    metric: { value: 'Live', label: 'run progress streamed to the browser with SignalR, node by node.' },
    highlights: [
      'Workflow engine with branch-aware execution',
      'A safe template language for passing data between nodes',
      'Background queue that recovers interrupted runs after a restart',
      'Outbound HTTP calls hardened against SSRF',
      '40 automated tests, Docker and a CI/CD pipeline'
    ]
  }
];

/* ---------- Client work ---------- */
export const STORES = [
  {
    id: 'natara',
    name: 'Natara Ayurveda',
    url: 'https://nataraayurveda.com/',
    category: 'wellness',
    categoryLabel: 'Health & wellness',
    blurb: 'Third-party service integrations, API-driven custom features, performance and SEO improvements.',
    accent: '#15803d'
  },
  {
    id: 'biogreens',
    name: 'BioGreens UK',
    url: 'https://biogreens.co.uk/',
    category: 'wellness',
    categoryLabel: 'Health & wellness',
    blurb: 'App and API integrations, custom features and store optimisation.',
    accent: '#65a30d'
  },
  {
    id: 'gocs',
    name: 'GOCS',
    url: 'https://gocs.shop/',
    category: 'food',
    categoryLabel: 'Food & drink',
    blurb: 'Custom e-commerce front end, mobile-first responsive UI and performance optimisation.',
    accent: '#ca8a04'
  },
  {
    id: 'taruni',
    name: 'Taruni',
    url: 'https://www.taruni.in/',
    category: 'fashion',
    categoryLabel: 'Fashion',
    blurb: 'Ethnic wear. Collections and checkout tuned for phones.',
    accent: '#7c3aed'
  },
  {
    id: 'malika',
    name: 'Malika Clothing',
    url: 'https://www.malikaclothing.qa/',
    category: 'fashion',
    categoryLabel: 'Fashion',
    blurb: 'Qatar store with Arabic/English paths and tidy payments.',
    accent: '#0d9488'
  },
  {
    id: 'naaribya',
    name: 'Naaribya by Dr Rak Nair',
    url: 'https://www.naaribyardraknair.com/',
    category: 'fashion',
    categoryLabel: 'Fashion',
    blurb: 'Fashion brand: homepage story, collections and product page cleanup.',
    accent: '#c2410c'
  },
  {
    id: 'flyhoch',
    name: 'Flyhoch',
    url: 'https://www.flyhoch.com/',
    category: 'fashion',
    categoryLabel: 'Fashion',
    blurb: 'Apparel with flexible sections so the team can swap promos without a developer.',
    accent: '#2563eb'
  },
  {
    id: 'domnom',
    name: 'Domnom',
    url: 'https://www.domnom.in/',
    category: 'food',
    categoryLabel: 'Food & drink',
    blurb: 'A quick path from landing page to checkout on mobile.',
    accent: '#dc2626'
  },
  {
    id: 'sreeyang',
    name: 'Sreeyang',
    url: 'https://www.sreeyang.com/',
    category: 'home',
    categoryLabel: 'Home decor',
    blurb: 'Curtains & decor with room-led browsing and clear size options.',
    accent: '#4f46e5'
  }
];

const FILTERS = [
  { key: 'all', label: 'All clients' },
  { key: 'wellness', label: 'Wellness' },
  { key: 'fashion', label: 'Fashion' },
  { key: 'food', label: 'Food & drink' },
  { key: 'home', label: 'Home decor' }
];

const FeaturedProject = ({ p, i }) => (
  <motion.article
    className={`feature glow ${i % 2 ? 'feature--flip' : ''}`}
    style={{ '--accent': p.accent }}
    {...reveal}
  >
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className="feature__visual"
      onPointerMove={tilt}
      onPointerLeave={untilt}
      aria-label={`Open the ${p.name} live demo (opens in a new tab)`}
    >
      <div className="browser">
        <div className="browser__bar">
          <span className="browser__dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="browser__url">
            <FiLock aria-hidden /> {hostLabel(p.url)}
          </span>
        </div>
        <div className="browser__view">
          <p.Mock />
        </div>
      </div>
      <div className="feature__metric">
        <strong>{p.metric.value}</strong>
        <span>{p.metric.label}</span>
      </div>
    </a>

    <div className="feature__body">
      <span className="feature__index mono">
        {p.index} <span>/ {p.kind}</span>
      </span>
      <h3 className="feature__title">{p.name}</h3>
      <p className="feature__summary">{p.summary}</p>
      <ul className="feature__list">
        {p.highlights.map((h) => (
          <li key={h}>
            <FiCheck aria-hidden />
            {h}
          </li>
        ))}
      </ul>
      <div className="feature__foot">
        <div className="tags">
          {p.stack.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn--accent btn--sm">
          Live demo <FiExternalLink />
        </a>
      </div>
      <p className="feature__note mono">Hosted on a free tier: if it&apos;s been idle, the first load can take up to a minute.</p>
    </div>
  </motion.article>
);

/**
 * The demos run on Render's free tier, which sleeps after 15 idle minutes and takes
 * about a minute to wake. Pinging them as soon as someone opens the portfolio gives
 * them that minute to start before the visitor scrolls down and clicks.
 * (Keeping both awake 24/7 would exceed Render's 750 free hours a month.)
 */
const useWakeDemos = () => {
  useEffect(() => {
    PROJECTS.forEach((p) => {
      fetch(p.url, { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
    });
  }, []);
};

const Portfolio = () => {
  useWakeDemos();
  const [filter, setFilter] = useState('all');
  const list = useMemo(() => (filter === 'all' ? STORES : STORES.filter((s) => s.category === filter)), [filter]);

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <SectionHeader eyebrow="Selected work" title="Products I've built," accent="end to end">
          Two full-stack products I designed, built, tested and deployed myself. Both are live. Open them and click
          around.
        </SectionHeader>

        <div className="features">
          {PROJECTS.map((p, i) => (
            <FeaturedProject key={p.id} p={p} i={i} />
          ))}
        </div>

        <div className="section-head-row clients-head">
          <SectionHeader eyebrow="Client work" title="Live stores," accent="real customers">
            Integrations, custom features and performance work for brands. Every one is open for business right now.
          </SectionHeader>

          <div className="chips" role="group" aria-label="Filter client work">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`chip ${filter === f.key ? 'is-active' : ''}`}
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
                <span className="chip__count">
                  {f.key === 'all' ? STORES.length : STORES.filter((s) => s.category === f.key).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <motion.div className="work-grid" layout>
          <AnimatePresence mode="popLayout">
            {list.map((store, idx) => (
              <motion.a
                layout
                key={store.id}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="work glow"
                style={{ '--accent': store.accent }}
                onPointerMove={tilt}
                onPointerLeave={untilt}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="browser">
                  <div className="browser__bar">
                    <span className="browser__dots" aria-hidden>
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="browser__url">
                      <FiLock aria-hidden /> {hostLabel(store.url)}
                    </span>
                  </div>
                  <div className="browser__view">
                    <StorePreview url={store.url} accent={store.accent} name={store.name} priority={idx < 3} />
                  </div>
                </div>

                <div className="work__meta">
                  <div>
                    <span className="work__cat">{store.categoryLabel}</span>
                    <h3 className="work__title">{store.name}</h3>
                    <p className="work__blurb">{store.blurb}</p>
                  </div>
                  <span className="work__arrow" aria-hidden>
                    <FiArrowUpRight />
                  </span>
                </div>
                <span className="sr-only">(opens in a new tab)</span>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div className="banner" {...reveal}>
          <div>
            <h3>
              Got something to <em className="serif-accent">build?</em>
            </h3>
            <p>A web app, an API, an integration that keeps breaking. Tell me about it and I&apos;ll reply personally.</p>
          </div>
          <button type="button" className="btn btn--accent btn--lg" onClick={() => startProject()}>
            Start a conversation <FiArrowUpRight />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
